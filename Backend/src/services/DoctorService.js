/*
 * Doctor profile business logic.
 * Repository methods are injected so this service stays independent of the
 * database implementation.
 */

class DoctorService {
  constructor(repository) {
    if (!repository) {
      throw new Error("Doctor repository is required");
    }

    this.repository = repository;
  }

  validateProfile(profile = {}) {
    const requiredFields = ["name", "specialization", "email", "phone"];
    const missingFields = requiredFields.filter(
      (field) => !profile[field] || String(profile[field]).trim() === ""
    );

    if (missingFields.length) {
      const error = new Error(
        `Missing required doctor fields: ${missingFields.join(", ")}`
      );
      error.statusCode = 400;
      throw error;
    }

    const email = String(profile.email).trim().toLowerCase();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      const error = new Error("Invalid doctor email address");
      error.statusCode = 400;
      throw error;
    }

    return {
      ...profile,
      name: String(profile.name).trim(),
      specialization: String(profile.specialization).trim(),
      email,
      phone: String(profile.phone).trim(),
      status: profile.status || "active",
    };
  }

  async create(profile) {
    const normalized = this.validateProfile(profile);

    const existing = await this.repository.findByEmail(normalized.email);
    if (existing) {
      const error = new Error("A doctor with this email already exists");
      error.statusCode = 409;
      throw error;
    }

    return this.repository.create(normalized);
  }

  async update(doctorId, changes) {
    if (!doctorId) {
      const error = new Error("Doctor ID is required");
      error.statusCode = 400;
      throw error;
    }

    const doctor = await this.repository.findById(doctorId);
    if (!doctor) {
      const error = new Error("Doctor not found");
      error.statusCode = 404;
      throw error;
    }

    const updatedProfile = this.validateProfile({
      name: changes.name ?? doctor.name,
      specialization: changes.specialization ?? doctor.specialization,
      email: changes.email ?? doctor.email,
      phone: changes.phone ?? doctor.phone,
      status: changes.status ?? doctor.status,
      experience: changes.experience ?? doctor.experience,
      qualification: changes.qualification ?? doctor.qualification,
      consultationFee:
        changes.consultationFee ?? doctor.consultationFee,
    });

    if (updatedProfile.email !== String(doctor.email).toLowerCase()) {
      const existing = await this.repository.findByEmail(updatedProfile.email);
      if (existing) {
        const error = new Error("A doctor with this email already exists");
        error.statusCode = 409;
        throw error;
      }
    }

    return this.repository.update(doctorId, updatedProfile);
  }

  async getById(doctorId) {
    if (!doctorId) {
      const error = new Error("Doctor ID is required");
      error.statusCode = 400;
      throw error;
    }

    const doctor = await this.repository.findById(doctorId);
    if (!doctor) {
      const error = new Error("Doctor not found");
      error.statusCode = 404;
      throw error;
    }

    return doctor;
  }

  async list(filters = {}) {
    const allowedFilters = {
      specialization: filters.specialization,
      status: filters.status,
      search: filters.search,
    };

    return this.repository.findAll(
      Object.fromEntries(
        Object.entries(allowedFilters).filter(([, value]) => value !== undefined)
      )
    );
  }

  async deactivate(doctorId) {
    await this.getById(doctorId);

    return this.repository.update(doctorId, { status: "inactive" });
  }

  async activate(doctorId) {
    await this.getById(doctorId);

    return this.repository.update(doctorId, { status: "active" });
  }

  async remove(doctorId) {
    await this.getById(doctorId);

    if (typeof this.repository.remove === "function") {
      return this.repository.remove(doctorId);
    }

    return this.repository.update(doctorId, {
      status: "deleted",
      deletedAt: new Date(),
    });
  }
}

module.exports = DoctorService;
module.exports.DoctorService = DoctorService;

