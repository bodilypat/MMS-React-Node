/* 
    Medical Management System
    Business logic(Rules - calculations - transactions - workflows)
    backend/src/services/AppointmentService.js 
*/

const mongoose = require("mongoose");

let Appointment;
try {
  Appointment = require("../models/Appointment");
} catch (_) {
  Appointment = null;
}

const VALID_STATUSES = ["pending", "confirmed", "checked-in", "completed", "cancelled", "no-show"];
const CANCELLABLE_STATUSES = ["pending", "confirmed", "checked-in"];

class AppointmentService {
  constructor(dependencies = {}) {
    this.Appointment = dependencies.Appointment || Appointment;
  }

  validateDate(startTime, endTime) {
    const start = new Date(startTime);
    const end = endTime ? new Date(endTime) : null;

    if (Number.isNaN(start.getTime())) {
      throw new Error("A valid appointment date is required");
    }

    if (start <= new Date()) {
      throw new Error("Appointments must be scheduled in the future");
    }

    if (end) {
      if (Number.isNaN(end.getTime())) {
        throw new Error("A valid end date is required");
      }
      if (end <= start) {
        throw new Error("The end time must be after the start time");
      }
    }

    return { start, end };
  }

  async hasConflict({ doctorId, startTime, endTime, excludeAppointmentId = null, session = null }) {
    if (!this.Appointment) {
      throw new Error("Appointment model is not configured");
    }

    const start = new Date(startTime);
    const end = endTime ? new Date(endTime) : new Date(start.getTime() + 30 * 60 * 1000);

    const query = {
      doctor: doctorId,
      status: { $nin: ["cancelled", "no-show", "completed"] },
      $and: [
        { startTime: { $lt: end } },
        { $or: [{ endTime: { $gt: start } }, { endTime: { $exists: false } }] }
      ]
    };

    if (excludeAppointmentId) {
      query._id = { $ne: excludeAppointmentId };
    }

    const q = this.Appointment.findOne(query);
    if (session) q.session(session);
    return Boolean(await q.lean().exec());
  }

  async scheduleAppointment(payload, options = {}) {
    if (!payload?.patientId && !payload?.patient) {
      throw new Error("Patient is required");
    }
    if (!payload?.doctorId && !payload?.doctor) {
      throw new Error("Doctor is required");
    }

    const { start, end } = this.validateDate(payload.startTime, payload.endTime);
    const doctorId = payload.doctorId || payload.doctor;

    if (await this.hasConflict({ doctorId, startTime: start, endTime: end, session: options.session })) {
      throw new Error("The selected time conflicts with another appointment");
    }

    const data = {
      patient: payload.patientId || payload.patient,
      doctor: doctorId,
      startTime: start,
      endTime: end || new Date(start.getTime() + 30 * 60 * 1000),
      reason: payload.reason?.trim() || payload.reasonForVisit?.trim() || "",
      notes: payload.notes?.trim() || "",
      status: payload.status || "pending"
    };

    if (!VALID_STATUSES.includes(data.status)) {
      throw new Error("Invalid appointment status");
    }

    const created = this.Appointment ? await this.Appointment.create([data], options.session ? { session: options.session } : {}) : null;
    return Array.isArray(created) ? created[0] : created;
  }

  async rescheduleAppointment(appointmentId, { startTime, endTime }, options = {}) {
    if (!appointmentId) throw new Error("Appointment id is required");

    const appointment = options.session
      ? await this.Appointment.findById(appointmentId).session(options.session)
      : await this.Appointment.findById(appointmentId);

    if (!appointment) throw new Error("Appointment not found");
    if (!CANCELLABLE_STATUSES.includes(appointment.status)) {
      throw new Error("Only pending or confirmed appointments can be rescheduled");
    }

    const { start, end } = this.validateDate(startTime, endTime);
    if (await this.hasConflict({
      doctorId: appointment.doctor,
      startTime: start,
      endTime: end,
      excludeAppointmentId: appointmentId,
      session: options.session
    })) {
      throw new Error("The selected time conflicts with another appointment");
    }

    appointment.startTime = start;
    appointment.endTime = end || new Date(start.getTime() + 30 * 60 * 1000);
    appointment.status = "pending";
    await appointment.save(options.session ? { session: options.session } : {});
    return appointment;
  }

  async cancelAppointment(appointmentId, reason = "", options = {}) {
    if (!appointmentId) throw new Error("Appointment id is required");

    const appointment = options.session
      ? await this.Appointment.findById(appointmentId).session(options.session)
      : await this.Appointment.findById(appointmentId);

    if (!appointment) throw new Error("Appointment not found");
    if (!CANCELLABLE_STATUSES.includes(appointment.status)) {
      throw new Error("This appointment cannot be cancelled");
    }

    appointment.status = "cancelled";
    appointment.cancellationReason = reason?.trim() || "No reason provided";
    appointment.cancelledAt = new Date();
    await appointment.save(options.session ? { session: options.session } : {});
    return appointment;
  }

  async updateStatus(appointmentId, status, options = {}) {
    if (!appointmentId) throw new Error("Appointment id is required");
    if (!VALID_STATUSES.includes(status)) throw new Error("Invalid appointment status");

    const appointment = options.session
      ? await this.Appointment.findById(appointmentId).session(options.session)
      : await this.Appointment.findById(appointmentId);

    if (!appointment) throw new Error("Appointment not found");

    const allowedTransitions = {
      pending: ["confirmed", "cancelled", "no-show"],
      confirmed: ["checked-in", "cancelled", "no-show"],
      "checked-in": ["completed", "cancelled", "no-show"],
      completed: [],
      cancelled: [],
      "no-show": []
    };

    if (status !== appointment.status && !allowedTransitions[appointment.status]?.includes(status)) {
      throw new Error(`Cannot change appointment status from ${appointment.status} to ${status}`);
    }

    appointment.status = status;
    if (status === "cancelled" && !appointment.cancelledAt) {
      appointment.cancelledAt = new Date();
    }
    await appointment.save(options.session ? { session: options.session } : {});
    return appointment;
  }

  async runTransaction(workflow) {
    if (!mongoose.connection.readyState) {
      return workflow(null);
    }

    const session = await mongoose.startSession();
    try {
      let result;
      await session.withTransaction(async () => {
        result = await workflow(session);
      });
      return result;
    } finally {
      await session.endSession();
    }
  }

  async schedule(payload) {
    return this.runTransaction(session => this.scheduleAppointment(payload, { session }));
  }

  async reschedule(appointmentId, schedule) {
    return this.runTransaction(session => this.rescheduleAppointment(appointmentId, schedule, { session }));
  }

  async cancel(appointmentId, reason) {
    return this.runTransaction(session => this.cancelAppointment(appointmentId, reason, { session }));
  }

  async setStatus(appointmentId, status) {
    return this.runTransaction(session => this.updateStatus(appointmentId, status, { session }));
  }
}

const appointmentService = new AppointmentService();

module.exports = appointmentService;
module.exports.AppointmentService = AppointmentService;
module.exports.appointmentService = appointmentService;
module.exports.scheduleAppointment = appointmentService.scheduleAppointment.bind(appointmentService);
module.exports.rescheduleAppointment = appointmentService.rescheduleAppointment.bind(appointmentService);
module.exports.cancelAppointment = appointmentService.cancelAppointment.bind(appointmentService);
module.exports.updateStatus = appointmentService.updateStatus.bind(appointmentService);


