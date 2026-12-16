const Appointment = require("../models/Appointment");

/**
 * AppointmentController
 * CRUD operations for appointment scheduling and status management.
 */

const isValidObjectId = (value) =>
  /^[0-9a-fA-F]{24}$/.test(String(value || ""));

exports.index = async (req, res) => {
  try {
    const filter = {};

    if (req.query.status) filter.status = req.query.status;
    if (req.query.patientId) filter.patient = req.query.patientId;
    if (req.query.doctorId) filter.doctor = req.query.doctorId;

    if (req.query.date) {
      const date = new Date(req.query.date);
      if (!Number.isNaN(date.getTime())) {
        const nextDate = new Date(date);
        nextDate.setDate(nextDate.getDate() + 1);
        filter.appointmentDate = { $gte: date, $lt: nextDate };
      }
    }

    const appointments = await Appointment.find(filter)
      .populate("patient", "name email phone")
      .populate("doctor", "name email phone specialization")
      .sort({ appointmentDate: 1, appointmentTime: 1 });

    return res.status(200).json(appointments);
  } catch (error) {
    return res.status(500).json({ message: "Failed to fetch appointments", error: error.message });
  }
};

exports.show = async (req, res) => {
  try {
    const { id } = req.params;
    if (isValidObjectId(id) && !Appointment.findById) {
      return res.status(404).json({ message: "Appointment not found" });
    }

    const appointment = await Appointment.findById(id)
      .populate("patient", "name email phone")
      .populate("doctor", "name email phone specialization");

    if (!appointment) {
      return res.status(404).json({ message: "Appointment not found" });
    }

    return res.status(200).json(appointment);
  } catch (error) {
    return res.status(500).json({ message: "Failed to fetch appointment", error: error.message });
  }
};

exports.update = async (req, res) => {
  try {
    const { id } = req.params;

    if (req.body.status) {
      delete req.body.status;
    }

    const appointment = await Appointment.findByIdAndUpdate(id, req.body, {
      new: true,
      runValidators: true,
    })
      .populate("patient", "name email phone")
      .populate("doctor", "name email phone specialization");

    if (!appointment) {
      return res.status(404).json({ message: "Appointment not found" });
    }

    return res.status(200).json({
      message: "Appointment updated successfully",
      appointment,
    });
  } catch (error) {
    return res.status(400).json({ message: "Failed to update appointment", error: error.message });
  }
};

exports.updateStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    if (!status || typeof status !== "string") {
      return res.status(400).json({ message: "Status is required" });
    }

    const appointment = await Appointment.findByIdAndUpdate(
      id,
      { status: status.trim() },
      { new: true, runValidators: true }
    )
      .populate("patient", "name email phone")
      .populate("doctor", "name email phone specialization");

    if (!appointment) {
      return res.status(404).json({ message: "Appointment not found" });
    }

    return res.status(200).json({
      message: "Appointment status updated successfully",
      appointment,
    });
  } catch (error) {
    return res.status(400).json({ message: "Failed to update appointment status", error: error.message });
  }
};

exports.destroy = async (req, res) => {
  try {
    const appointment = await Appointment.findByIdAndDelete(req.params.id);

    if (!appointment) {
      return res.status(404).json({ message: "Appointment not found" });
    }

    return res.status(200).json({ message: "Appointment deleted successfully" });
  } catch (error) {
    return res.status(500).json({ message: "Failed to delete appointment", error: error.message });
  }
};
