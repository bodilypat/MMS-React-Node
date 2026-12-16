/*
    Business Logic(Rules - calculations - transactions - workflows)
    Patient registration and management
    backend/src/services/PatientService.js
*/

const Patient = require('../models/Patient');

class PatientService {
  constructor(patientModel = Patient) {
    this.Patient = patientModel;
  }

  normalizePatient(patient) {
    if (!patient || typeof patient !== 'object') return {};

    const normalized = { ...patient };
    if (normalized.email) normalized.email = normalized.email.trim().toLowerCase();
}

  async registerPatient(patientData) {
    const patient = this.normalizePatient(patientData);

    if (!patient.firstName || !patient.lastName) {
      throw new Error('Patient first name and last name are required');
    }

    if (patient.email) {
      const existingEmail = await this.Patient.findOne({ email: patient.email });
      if (existingEmail) throw new Error('A patient with this email already exists');
    }

    if (patient.phone) {
      const existingPhone = await this.Patient.findOne({ phone: patient.phone });
      if (existingPhone) throw new Error('A patient with this phone number already exists');
    }

    return this.Patient.create(patient);
  }

  async getPatientById(patientId) {
    if (!patientId) throw new Error('Patient ID is required');
    const patient = await this.Patient.findById(patientId);
    if (!patient) throw new Error('Patient not found');
    return patient;
  }

  async getPatientByEmail(email) {
    if (!email) throw new Error('Patient email is required');
    return this.Patient.findOne({ email: email.trim().toLowerCase() });
  }

  async updatePatient(patientId, updateData) {
    if (!patientId) throw new Error('Patient ID is required');

    const updates = this.normalizePatient(updateData);
    delete updates._id;
    delete updates.createdAt;

    if (updates.email) {
      const existing = await this.Patient.findOne({
        email: updates.email,
        _id: { $ne: patientId },
      });
      if (existing) throw new Error('A patient with this email already exists');
    }

    const patient = await this.Patient.findByIdAndUpdate(patientId, updates, {
      new: true,
      runValidators: true,
    });

    if (!patient) throw new Error('Patient not found');
    return patient;
  }

  async deletePatient(patientId) {
    if (!patientId) throw new Error('Patient ID is required');

    if (typeof this.Patient.findByIdAndDelete === 'function') {
      const patient = await this.Patient.findByIdAndDelete(patientId);
      if (!patient) throw new Error('Patient not found');
      return patient;
    }

    const patient = await this.Patient.findByIdAndUpdate(
      patientId,
      { deletedAt: new Date() },
      { new: true }
    );
    if (!patient) throw new Error('Patient not found');
    return patient;
  }

  async listPatients({ page = 1, limit = 20, search } = {}) {
    const currentPage = Math.max(Number(page) || 1, 1);
    const pageSize = Math.max(Number(limit) || 20, 1);
    const filter = {};

    if (search) {
      const term = String(search).trim();
      filter.$or = [
        { firstName: { $regex: term, $options: 'i' } },
        { lastName: { $regex: term, $options: 'i' } },
        { email: { $regex: term, $options: 'i' } },
        { phone: { $regex: term, $options: 'i' } },
      ];
    }

    const [patients, total] = await Promise.all([
      this.Patient.find(filter)
        .sort({ createdAt: -1 })
        .skip((currentPage - 1) * pageSize)
        .limit(pageSize),
      this.Patient.countDocuments(filter),
    ]);

    return {
      patients,
      pagination: {
        page: currentPage,
        limit: pageSize,
        total,
        pages: Math.ceil(total / pageSize),
      },
    };
  }
}

const patientService = new PatientService();

module.exports = patientService;
module.exports.PatientService = PatientService;

