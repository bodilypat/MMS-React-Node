/*
 * Business logic for laboratory test orders and results.
 * backend/src/services/LaboratoryService.js
 */

class LaboratoryService {
    constructor({ laboratoryRepository, inventoryService, auditService } = {}) {
        if (!laboratoryRepository) {
            throw new Error('Laboratory repository is required');
        }

        this.laboratoryRepository = laboratoryRepository;
        this.inventoryService = inventoryService;
        this.auditService = auditService;
    }

    async createOrder(orderData, performedBy) {
        const tests = Array.isArray(orderData.tests) ? orderData.tests : [];

        if (!orderData.patientId) {
            throw new Error('Patient is required');
        }
        if (!orderData.orderingProviderId) {
            throw new Error('Ordering provider is required');
        }
        if (tests.length === 0) {
            throw new Error('At least one laboratory test is required');
        }

        const order = {
            ...orderData,
            tests: tests.map((test) => ({
                testId: test.testId,
                testCode: test.testCode,
                testName: test.testName,
                specimenType: test.specimenType,
                priority: test.priority || 'ROUTINE',
                status: 'PENDING',
                quantity: test.quantity || 1,
                price: Number(test.price || 0)
            })),
            status: 'PENDING',
            totalAmount: tests.reduce((total, test) => total + Number(test.price || 0), 0),
            createdBy: performedBy,
            createdAt: new Date()
        };

        const savedOrder = await this.laboratoryRepository.createOrder(order);
        await this._audit('LAB_ORDER_CREATED', savedOrder.id, performedBy);
        return savedOrder;
    }

    async collectSpecimen(orderId, specimenData, performedBy) {
        const order = await this._getOrder(orderId);
        this._assertStatus(order, ['PENDING'], 'collect specimen');

        if (!specimenData.specimenType || !specimenData.collectionDate) {
            throw new Error('Specimen type and collection date are required');
        }

        if (this.inventoryService && Array.isArray(specimenData.consumables)) {
            await this.inventoryService.consumeMany(specimenData.consumables, performedBy);
        }

        const updated = await this.laboratoryRepository.updateOrder(orderId, {
            status: 'COLLECTED',
            specimen: {
                ...specimenData,
                collectedBy: performedBy,
                collectedAt: new Date()
            }
        });

        await this._audit('SPECIMEN_COLLECTED', orderId, performedBy);
        return updated;
    }

    async receiveSpecimen(orderId, performedBy) {
        const order = await this._getOrder(orderId);
        this._assertStatus(order, ['COLLECTED'], 'receive specimen');

        const updated = await this.laboratoryRepository.updateOrder(orderId, {
            status: 'RECEIVED',
            specimen: {
                ...order.specimen,
                receivedBy: performedBy,
                receivedAt: new Date()
            }
        });

        await this._audit('SPECIMEN_RECEIVED', orderId, performedBy);
        return updated;
    }

    async startTest(orderId, testId, performedBy) {
        const order = await this._getOrder(orderId);
        this._assertStatus(order, ['RECEIVED', 'IN_PROGRESS'], 'start test');

        const test = this._getTest(order, testId);
        if (test.status !== 'PENDING' && test.status !== 'IN_PROGRESS') {
            throw new Error(`Test cannot be started from status ${test.status}`);
        }

        test.status = 'IN_PROGRESS';
        test.startedBy = performedBy;
        test.startedAt = new Date();

        const updated = await this.laboratoryRepository.updateOrder(orderId, {
            status: 'IN_PROGRESS',
            tests: order.tests
        });

        await this._audit('LAB_TEST_STARTED', orderId, performedBy, { testId });
        return updated;
    }

    async enterResult(orderId, testId, resultData, performedBy) {
        const order = await this._getOrder(orderId);
        this._assertStatus(order, ['IN_PROGRESS', 'PARTIAL'], 'enter result');

        const test = this._getTest(order, testId);
        if (!test) {
            throw new Error('Laboratory test not found');
        }
        if (test.status === 'CANCELLED' || test.status === 'VERIFIED') {
            throw new Error(`Test cannot be updated from status ${test.status}`);
        }

        const numericValue = resultData.value === '' || resultData.value === null
            ? null
            : Number(resultData.value);

        if (numericValue !== null && !Number.isFinite(numericValue)) {
            throw new Error('Numeric laboratory result is invalid');
        }

        test.result = {
            value: numericValue !== null ? numericValue : resultData.value,
            unit: resultData.unit || test.unit,
            textValue: resultData.textValue,
            referenceRange: resultData.referenceRange,
            abnormalFlag: this.calculateAbnormalFlag(numericValue, resultData.referenceRange),
            enteredBy: performedBy,
            enteredAt: new Date(),
            comments: resultData.comments || ''
        };
        test.status = 'COMPLETED';

        const allCompleted = order.tests.every((item) =>
            item.status === 'COMPLETED' || item.status === 'VERIFIED' || item.status === 'CANCELLED'
        );

        const updated = await this.laboratoryRepository.updateOrder(orderId, {
            status: allCompleted ? 'COMPLETED' : 'PARTIAL',
            tests: order.tests
        });

        await this._audit('LAB_RESULT_ENTERED', orderId, performedBy, { testId });
        return updated;
    }

    calculateAbnormalFlag(value, referenceRange) {
        if (value === null || !referenceRange) return 'NONE';

        const minimum = Number(referenceRange.min);
        const maximum = Number(referenceRange.max);

        if (Number.isFinite(minimum) && value < minimum) return 'LOW';
        if (Number.isFinite(maximum) && value > maximum) return 'HIGH';
        return 'NORMAL';
    }

    async verifyAndRelease(orderId, testId, performedBy) {
        const order = await this._getOrder(orderId);
        const test = this._getTest(order, testId);

        if (!test.result) {
            throw new Error('Cannot verify a test without a result');
        }
        if (test.status === 'VERIFIED') {
            return order;
        }

        test.status = 'VERIFIED';
        test.verifiedBy = performedBy;
        test.verifiedAt = new Date();

        const allVerified = order.tests.every((item) =>
            item.status === 'VERIFIED' || item.status === 'CANCELLED'
        );

        const updated = await this.laboratoryRepository.updateOrder(orderId, {
            status: allVerified ? 'RELEASED' : 'PARTIAL',
            tests: order.tests,
            releasedAt: allVerified ? new Date() : order.releasedAt,
            releasedBy: allVerified ? performedBy : order.releasedBy
        });

        await this._audit('LAB_RESULT_VERIFIED', orderId, performedBy, { testId });
        if (allVerified) {
            await this._audit('LAB_ORDER_RELEASED', orderId, performedBy);
        }
        return updated;
    }

    async cancelOrder(orderId, reason, performedBy) {
        if (!reason) {
            throw new Error('Cancellation reason is required');
        }

        const order = await this._getOrder(orderId);
        if (['RELEASED', 'CANCELLED'].includes(order.status)) {
            throw new Error(`Released or cancelled orders cannot be cancelled`);
        }

        const updated = await this.laboratoryRepository.updateOrder(orderId, {
            status: 'CANCELLED',
            cancellationReason: reason,
            cancelledBy: performedBy,
            cancelledAt: new Date()
        });

        await this._audit('LAB_ORDER_CANCELLED', orderId, performedBy, { reason });
        return updated;
    }

    async _getOrder(orderId) {
        if (!orderId) {
            throw new Error('Laboratory order ID is required');
        }

        const order = await this.laboratoryRepository.findOrderById(orderId);
        if (!order) {
            throw new Error('Laboratory order not found');
        }
        return order;
    }

    _getTest(order, testId) {
        const test = order.tests.find((item) =>
            String(item.testId) === String(testId) || item.testCode === testId
        );

        if (!test) {
            throw new Error('Laboratory test not found');
        }
        return test;
    }

    _assertStatus(order, allowedStatuses, operation) {
        if (!allowedStatuses.includes(order.status)) {
            throw new Error(`Cannot ${operation} while order status is ${order.status}`);
        }
    }

    async _audit(action, orderId, performedBy, details = {}) {
        if (this.auditService && typeof this.auditService.record === 'function') {
            await this.auditService.record({
                action,
                entityType: 'LABORATORY_ORDER',
                entityId: orderId,
                performedBy,
                details,
                timestamp: new Date()
            });
        }
    }
}

module.exports = LaboratoryService;
