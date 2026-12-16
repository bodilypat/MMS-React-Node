/*
 * Prescription business logic. The model and transaction manager are injected
 * so persistence details remain in the application's data layer.
 */

const STATUSES = new Set(['draft', 'active', 'completed', 'discontinued']);
const TRANSITIONS = {
    draft: new Set(['active', 'discontinued']),
    active: new Set(['completed', 'discontinued']),
    completed: new Set(),
    discontinued: new Set(),
};

class PrescriptionServiceError extends Error {
    constructor(message, statusCode = 400) {
        super(message);
        this.name = 'PrescriptionServiceError';
        this.statusCode = statusCode;
    }
}

function validatePrescription(data) {
    if (!data || typeof data !== 'object') {
        throw new PrescriptionServiceError('Prescription data is required.');
    }
    if (!data.patientId || !data.providerId) {
        throw new PrescriptionServiceError('patientId and providerId are required.');
    }
    if (!Array.isArray(data.medications) || data.medications.length === 0) {
        throw new PrescriptionServiceError('At least one medication is required.');
    }
    for (const medication of data.medications) {
        if (!medication || !medication.name || !medication.dosage || !medication.frequency) {
            throw new PrescriptionServiceError(
                'Each medication must include a name, dosage, and frequency.'
            );
        }
        if (medication.quantity !== undefined &&
            (!Number.isFinite(Number(medication.quantity)) || Number(medication.quantity) <= 0)) {
            throw new PrescriptionServiceError('Medication quantity must be greater than zero.');
        }
    }
    if (data.status !== undefined && !STATUSES.has(data.status)) {
        throw new PrescriptionServiceError('Invalid prescription status.');
    }
}

function createPrescriptionService({ Prescription, sequelize } = {}) {
    if (!Prescription) throw new TypeError('A Prescription model is required.');

    const transaction = (callback) => sequelize && typeof sequelize.transaction === 'function'
        ? sequelize.transaction(callback)
        : callback(undefined);

    async function getById(id, options = {}) {
        if (!id) throw new PrescriptionServiceError('Prescription id is required.');
        const prescription = await Prescription.findByPk(id, options);
        if (!prescription) throw new PrescriptionServiceError('Prescription not found.', 404);
        return prescription;
    }

    async function updateStatus(id, status, extraFields = {}) {
        if (!STATUSES.has(status)) throw new PrescriptionServiceError('Invalid prescription status.');
        return transaction(async (tx) => {
            const options = { transaction: tx };
            if (tx && tx.LOCK && tx.LOCK.UPDATE) options.lock = tx.LOCK.UPDATE;
            const prescription = await getById(id, options);
            const currentStatus = prescription.status || 'draft';
            if (!TRANSITIONS[currentStatus] || !TRANSITIONS[currentStatus].has(status)) {
                throw new PrescriptionServiceError(
                    `Prescription cannot transition from ${currentStatus} to ${status}.`
                );
            }
            await prescription.update({ ...extraFields, status }, { transaction: tx });
            return prescription;
        });
    }

    return {
        async create(data) {
            validatePrescription(data);
            return transaction((tx) => Prescription.create({
                patientId: data.patientId,
                providerId: data.providerId,
                medications: data.medications,
                instructions: data.instructions || null,
                startDate: data.startDate || new Date(),
                endDate: data.endDate || null,
                status: data.status || 'active',
            }, { transaction: tx }));
        },

        getById,

        async list({ patientId, providerId, status, limit = 50, offset = 0 } = {}) {
            if (status && !STATUSES.has(status)) {
                throw new PrescriptionServiceError('Invalid prescription status.');
            }
            const where = {};
            if (patientId) where.patientId = patientId;
            if (providerId) where.providerId = providerId;
            if (status) where.status = status;
            return Prescription.findAndCountAll({
                where,
                limit: Math.min(Math.max(Number(limit) || 50, 1), 100),
                offset: Math.max(Number(offset) || 0, 0),
                order: [['createdAt', 'DESC']],
            });
        },

        changeStatus(id, status) {
            return updateStatus(id, status);
        },

        discontinue(id, reason) {
            return updateStatus(id, 'discontinued', { discontinuationReason: reason || null });
        },
    };
}

module.exports = { createPrescriptionService, PrescriptionServiceError };