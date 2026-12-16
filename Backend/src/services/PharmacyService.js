/*
 * Business logic for medicine dispensing and pharmacy operations.
 * The repository is responsible for persistence and must provide transaction,
 * getMedicineById, updateStock, and createDispense methods.
 */
'use strict';

function createError(message, code) {
    const error = new Error(message);
    error.code = code;
    return error;
}

function validateItems(items) {
    if (!Array.isArray(items) || items.length === 0) {
        throw createError('At least one medicine is required.', 'INVALID_ITEMS');
    }

    const quantities = new Map();
    for (const item of items) {
        if (!item || item.medicineId == null || !Number.isInteger(item.quantity) || item.quantity <= 0) {
            throw createError('Each item requires a medicineId and a positive integer quantity.', 'INVALID_ITEM');
        }
        quantities.set(item.medicineId, (quantities.get(item.medicineId) || 0) + item.quantity);
    }

    return Array.from(quantities, ([medicineId, quantity]) => ({ medicineId, quantity }));
}

function money(value) {
    return Math.round((value + Number.EPSILON) * 100) / 100;
}

function createPharmacyService({ repository, clock = () => new Date() } = {}) {
    if (!repository || typeof repository.transaction !== 'function') {
        throw new TypeError('A repository with transaction(callback) is required.');
    }

    async function dispense({ items, patientId = null, dispensedBy = null } = {}) {
        const requestedItems = validateItems(items);
        const dispensedAt = clock();

        return repository.transaction(async (transaction) => {
            const prepared = [];

            // Read and validate all medicines before applying any stock changes.
            for (const requested of requestedItems) {
                const medicine = await repository.getMedicineById(requested.medicineId, {
                    transaction,
                    lock: true,
                });
                if (!medicine) {
                    throw createError(`Medicine ${requested.medicineId} was not found.`, 'MEDICINE_NOT_FOUND');
                }
                if (medicine.isActive === false) {
                    throw createError(`Medicine ${requested.medicineId} is inactive.`, 'MEDICINE_INACTIVE');
                }
                if (medicine.expiresAt && new Date(medicine.expiresAt) < dispensedAt) {
                    throw createError(`Medicine ${requested.medicineId} has expired.`, 'MEDICINE_EXPIRED');
                }

                const stock = Number(medicine.stockQuantity);
                const unitPrice = Number(medicine.unitPrice);
                if (!Number.isInteger(stock) || stock < requested.quantity) {
                    throw createError(`Insufficient stock for medicine ${requested.medicineId}.`, 'INSUFFICIENT_STOCK');
                }
                if (!Number.isFinite(unitPrice) || unitPrice < 0) {
                    throw createError(`Medicine ${requested.medicineId} has an invalid price.`, 'INVALID_PRICE');
                }

                prepared.push({
                    medicineId: requested.medicineId,
                    quantity: requested.quantity,
                    unitPrice,
                    lineTotal: money(unitPrice * requested.quantity),
                    newStockQuantity: stock - requested.quantity,
                });
            }

            for (const item of prepared) {
                await repository.updateStock(item.medicineId, item.newStockQuantity, { transaction });
            }

            const total = money(prepared.reduce((sum, item) => sum + item.lineTotal, 0));
            return repository.createDispense({
                patientId,
                dispensedBy,
                dispensedAt,
                items: prepared.map(({ medicineId, quantity, unitPrice, lineTotal }) => ({
                    medicineId,
                    quantity,
                    unitPrice,
                    lineTotal,
                })),
                total,
            }, { transaction });
        });
    }

    return { dispense };
}

module.exports = { createPharmacyService };
