/* Handle HTTP request */

const mongoose = require("mongoose");

const getRegisteredModel = (req, names) => {
  const models = req?.app?.locals?.models || req?.models || {};

  for (const name of names) {
    if (models[name]) return models[name];
    if (mongoose.models[name]) return mongoose.models[name];
  }

  return null;
};

const countDocuments = async (model) => {
  if (!model) return 0;
  return model.countDocuments ? await model.countDocuments({}) : 0;
};

const sendError = (res, error) => {
  return res.status(500).json({
    success: false,
    message: "Unable to load dashboard data",
    error: error.message,
  });
};

exports.summary = exports.getSummary = async (req, res) => {
  try {
    const patientModel = getRegisteredModel(req, ["Patient", "patient"]);
    const doctorModel = getRegisteredModel(req, ["Doctor", "doctor"]);
    const appointmentModel = getRegisteredModel(req, ["Appointment", "appointment"]);
    const medicineModel = getRegisteredModel(req, ["Medicine", "medicine"]);
    const invoiceModel = getRegisteredModel(req, ["Invoice", "Bill", "Billing"]);

    const [patients, doctors, appointments, medicines] = await Promise.all([
      countDocuments(patientModel),
      countDocuments(doctorModel),
      countDocuments(appointmentModel),
      countDocuments(medicineModel),
    ]);

    let revenue = 0;
    if (invoiceModel?.aggregate) {
      const result = await invoiceModel.aggregate([
        {
          $group: {
            _id: null,
            revenue: {
              $sum: {
                $convert: {
                  input: { $ifNull: ["$totalAmount", { $ifNull: ["$amount", "$total"] }] },
                  to: "double",
                  onError: 0,
                  onNull: 0,
                },
              },
            },
          },
        },
      ]);
      revenue = result[0]?.revenue || 0;
    }

    return res.status(200).json({
      success: true,
      data: {
        patients,
        doctors,
        appointments,
        medicines,
        revenue,
        totalPatients: patients,
        totalDoctors: doctors,
        totalAppointments: appointments,
        totalMedicines: medicines,
        totalRevenue: revenue,
      },
    });
  } catch (error) {
    return sendError(res, error);
  }
};

exports.statistic = exports.getStatistic = async (req, res) => {
  try {
    const appointmentModel = getRegisteredModel(req, ["Appointment", "appointment"]);
    const patientModel = getRegisteredModel(req, ["Patient", "patient"]);

    let appointmentsByStatus = [];
    let appointmentsByMonth = [];

    if (appointmentModel?.aggregate) {
      appointmentsByStatus = await appointmentModel.aggregate([
        { $group: { _id: { $ifNull: ["$status", "unknown"] }, count: { $sum: 1 } } },
        { $sort: { count: -1 } },
      ]);

      const from = new Date();
      from.setMonth(from.getMonth() - 11);
      from.setDate(1);
      from.setHours(0, 0, 0, 0);

      appointmentsByMonth = await appointmentModel.aggregate([
        { $match: { createdAt: { $gte: from } } },
        {
          $group: {
            _id: { year: { $year: "$createdAt" }, month: { $month: "$createdAt" } },
            count: { $sum: 1 },
          },
        },
        { $sort: { "_id.year": 1, "_id.month": 1 } },
      ]);
    }

    let patientsByMonth = [];
    if (patientModel?.aggregate) {
      const from = new Date();
      from.setMonth(from.getMonth() - 11);
      from.setDate(1);
      from.setHours(0, 0, 0, 0);

      patientsByMonth = await patientModel.aggregate([
        { $match: { createdAt: { $gte: from } } },
        {
          $group: {
            _id: { year: { $year: "$createdAt" }, month: { $month: "$createdAt" } },
            count: { $sum: 1 },
          },
        },
        { $sort: { "_id.year": 1, "_id.month": 1 } },
      ]);
    }

    return res.status(200).json({
      success: true,
      data: {
        appointmentsByStatus,
        appointmentsByMonth,
        patientsByMonth,
      },
    });
  } catch (error) {
    return sendError(res, error);
  }
};

exports.recentActivities = exports.getRecentActivities = async (req, res) => {
  try {
    const limit = Math.min(Math.max(parseInt(req.query?.limit, 10) || 10, 1), 50);
    const activities = [];

    const appointmentModel = getRegisteredModel(req, ["Appointment", "appointment"]);
    const patientModel = getRegisteredModel(req, ["Patient", "patient"]);
    const doctorModel = getRegisteredModel(req, ["Doctor", "doctor"]);

    if (appointmentModel?.find) {
      const appointments = await appointmentModel
        .find()
        .sort({ createdAt: -1 })
        .limit(limit)
        .lean();

      appointments.forEach((appointment) => {
        activities.push({
          id: appointment._id,
          type: "appointment",
          title: "New appointment",
          description: appointment.reason || appointment.symptoms || "Appointment scheduled",
          status: appointment.status,
          createdAt: appointment.createdAt,
        });
      });
    }

    if (patientModel?.find) {
      const patients = await patientModel
        .find()
        .sort({ createdAt: -1 })
        .limit(limit)
        .lean();

      patients.forEach((patient) => {
        activities.push({
          id: patient._id,
          type: "patient",
          title: "New patient",
          description: patient.name || patient.fullName || patient.email || "Patient registered",
          createdAt: patient.createdAt,
        });
      });
    }

    if (doctorModel?.find) {
      const doctors = await doctorModel
        .find()
        .sort({ createdAt: -1 })
        .limit(limit)
        .lean();

      doctors.forEach((doctor) => {
        activities.push({
          id: doctor._id,
          type: "doctor",
          title: "New doctor",
          description: doctor.name || doctor.fullName || doctor.email || "Doctor registered",
          createdAt: doctor.createdAt,
        });
      });
    }

    activities.sort((a, b) => {
      const aTime = a.createdAt ? new Date(a.createdAt).getTime() : 0;
      const bTime = b.createdAt ? new Date(b.createdAt).getTime() : 0;
      return bTime - aTime;
    });

    return res.status(200).json({
      success: true,
      data: activities.slice(0, limit),
    });
  } catch (error) {
    return sendError(res, error);
  }
};

exports.getDashboardSummary = exports.summary;
exports.getDashboardStatistics = exports.statistic;
exports.getRecentActivity = exports.recentActivities;
