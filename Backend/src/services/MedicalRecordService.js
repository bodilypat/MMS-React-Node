/*
 * Medical-record business logic
 * Handles validation, calculations, diagnosis/treatment workflows and
 * coordination of medical-record transactions.
 */

class MedicalRecordService {
    constructor(repository = null) {
        this.repository = repository;
    }

    setRepository(repository) {
        if (!repository) throw new Error("A medical-record repository is required");
        this.repository = repository;
    }

    async requireRepository() {
        if (!this.repository) {
            throw new Error("MedicalRecordService repository is not configured");
        }
    }

    validateRecord(record = {}) {
        const errors = [];

        if (!record.patientId) errors.push("patientId is required");
        if (record.patientId && typeof record.patientId !== "string" && typeof record.patientId !== "number") {
            errors.push("patientId must be a valid identifier");
        }

        if (record.dateOfVisit) {
            const visitDate = new Date(record.dateOfVisit);
            if (Number.isNaN(visitDate.getTime())) errors.push("dateOfVisit must be a valid date");
            if (!Number.isNaN(visitDate.getTime()) && visitDate > new Date()) {
                errors.push("dateOfVisit cannot be in the future");
            }
        }

        if (record.diagnoses != null && !Array.isArray(record.diagnoses)) {
            errors.push("diagnoses must be an array");
        }

        if (record.treatments != null && !Array.isArray(record.treatments)) {
            errors.push("treatments must be an array");
        }

        if (record.medicalHistory != null && !Array.isArray(record.medicalHistory)) {
            errors.push("medicalHistory must be an array");
        }

        if (record.status && !["active", "resolved", "closed"].includes(record.status)) {
            errors.push("status must be active, resolved or closed");
        }

        if (errors.length) {
            const error = new Error("Invalid medical record");
            error.statusCode = 400;
            error.details = errors;
            throw error;
        }

        return true;
    }

    calculateAge(dateOfBirth, atDate = new Date()) {
        if (!dateOfBirth) throw new Error("dateOfBirth is required");

        const birth = new Date(dateOfBirth);
        const reference = new Date(atDate);
        if (Number.isNaN(birth.getTime()) || Number.isNaN(reference.getTime())) {
            throw new Error("dateOfBirth and atDate must be valid dates");
        }
        if (birth > reference) throw new Error("dateOfBirth cannot be in the future");

        let age = reference.getFullYear() - birth.getFullYear();
        const beforeBirthday =
            reference.getMonth() < birth.getMonth() ||
            (reference.getMonth() === birth.getMonth() && reference.getDate() < birth.getDate());

        if (beforeBirthday) age -= 1;
        return age;
    }

    summarizeRecord(record = {}) {
        const diagnoses = Array.isArray(record.diagnoses) ? record.diagnoses : [];
        const treatments = Array.isArray(record.treatments) ? record.treatments : [];

        return {
            recordId: record.id || record._id || null,
            patientId: record.patientId || null,
            status: record.status || "active",
            diagnosisCount: diagnoses.length,
            activeDiagnosisCount: diagnoses.filter((item) => item && item.status !== "resolved").length,
            treatmentCount: treatments.length,
            activeTreatmentCount: treatments.filter((item) => item && item.status !== "completed").length,
            lastVisit: record.dateOfVisit || record.updatedAt || record.createdAt || null
        };
    }

    async create(data) {
        await this.requireRepository();
        this.validateRecord(data);

        const record = {
            ...data,
            diagnoses: Array.isArray(data.diagnoses) ? data.diagnoses : [],
            treatments: Array.isArray(data.treatments) ? data.treatments : [],
            medicalHistory: Array.isArray(data.medicalHistory) ? data.medicalHistory : [],
            status: data.status || "active",
            dateOfVisit: data.dateOfVisit ? new Date(data.dateOfVisit) : new Date()
        };

        return this.repository.create(record);
    }

    async update(id, changes) {
        await this.requireRepository();
        if (!id) throw new Error("Medical-record id is required");

        const existing = await this.repository.findById(id);
        if (!existing) {
            const error = new Error("Medical record not found");
            error.statusCode = 404;
            throw error;
        }

        const updated = { ...existing, ...changes };
        this.validateRecord(updated);
        return this.repository.update(id, updated);
    }

    async findById(id) {
        await this.requireRepository();
        if (!id) throw new Error("Medical-record id is required");
        return this.repository.findById(id);
    }

    async findByPatient(patientId) {
        await this.requireRepository();
        if (!patientId) throw new Error("patientId is required");
        return this.repository.findByPatient(patientId);
    }

    async addDiagnosis(id, diagnosis) {
        if (!diagnosis || typeof diagnosis !== "object") throw new Error("Diagnosis details are required");
        if (!diagnosis.name && !diagnosis.description) throw new Error("Diagnosis name or description is required");

        const record = await this.findById(id);
        if (!record) {
            const error = new Error("Medical record not found");
            error.statusCode = 404;
            throw error;
        }

        return this.update(id, {
            diagnoses: [
                ...(Array.isArray(record.diagnoses) ? record.diagnoses : []),
                { ...diagnosis, status: diagnosis.status || "active", recordedAt: diagnosis.recordedAt || new Date() }
            ]
        });
    }

    async resolveDiagnosis(id, diagnosisIndex) {
        const record = await this.findById(id);
        if (!record) {
            const error = new Error("Medical record not found");
            error.statusCode = 404;
            throw error;
        }

        const diagnoses = Array.isArray(record.diagnoses) ? [...record.diagnoses] : [];
        if (!Number.isInteger(diagnosisIndex) || !diagnoses[diagnosisIndex]) {
            throw new Error("Diagnosis not found");
        }

        diagnoses[diagnosisIndex] = {
            ...diagnoses[diagnosisIndex],
            status: "resolved",
            resolvedAt: new Date()
        };

        return this.update(id, { diagnoses });
    }

    async addTreatment(id, treatment) {
        if (!treatment || typeof treatment !== "object") throw new Error("Treatment details are required");
        if (!treatment.name && !treatment.description) throw new Error("Treatment name or description is required");

        const record = await this.findById(id);
        if (!record) {
            const error = new Error("Medical record not found");
            error.statusCode = 404;
            throw error;
        }

        return this.update(id, {
            treatments: [
                ...(Array.isArray(record.treatments) ? record.treatments : []),
                { ...treatment, status: treatment.status || "active", startedAt: treatment.startedAt || new Date() }
            ]
        });
    }

    async completeTreatment(id, treatmentIndex) {
        const record = await this.findById(id);
        if (!record) {
            const error = new Error("Medical record not found");
            error.statusCode = 404;
            throw error;
        }

        const treatments = Array.isArray(record.treatments) ? [...record.treatments] : [];
        if (!Number.isInteger(treatmentIndex) || !treatments[treatmentIndex]) {
            throw new Error("Treatment not found");
        }

        treatments[treatmentIndex] = {
            ...treatments[treatmentIndex],
            status: "completed",
            completedAt: new Date()
        };

        return this.update(id, { treatments });
    }

    async close(id) {
        const record = await this.findById(id);
        if (!record) {
            const error = new Error("Medical record not found");
            error.statusCode = 404;
            throw error;
        }

        const diagnoses = Array.isArray(record.diagnoses) ? record.diagnoses : [];
        const activeDiagnoses = diagnoses.filter((item) => item && item.status !== "resolved");
        if (activeDiagnoses.length) {
            const error = new Error("Resolve active diagnoses before closing the medical record");
            error.statusCode = 409;
            throw error;
        }

        return this.update(id, { status: "closed", closedAt: new Date() });
    }

    async delete(id) {
        await this.requireRepository();
        if (!id) throw new Error("Medical-record id is required");
        if (typeof this.repository.delete !== "function") {
            throw new Error("Delete operation is not supported by the repository");
        }
        return this.repository.delete(id);
    }
}

const medicalRecordService = new MedicalRecordService();

module.exports = MedicalRecordService;
module.exports.MedicalRecordService = MedicalRecordService;
module.exports.medicalRecordService = medicalRecordService;
module.exports.default = MedicalRecordService;

