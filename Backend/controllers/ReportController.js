/* Handle HTTP request */
// Generate medical and financial reports
const loadModel = (names) => {
  for (const name of names) {
    try {
      const loaded = require(`../models/${name}`);
      return loaded.default || loaded[name] || loaded;
    } catch (error) {
      if (error.code !== "MODULE_NOT_FOUND") throw error;
    }
  }
  return null;
};

const Patient = loadModel(["Patient", "patient"]);
const Appointment = loadModel(["Appointment", "appointment"]);
const FinancialRecord =
  loadModel(["Billing", "Bill", "Invoice", "Payment", "FinancialRecord"]);

const getRange = (query = {}) => {
  const start = query.startDate ? new Date(query.startDate) : null;
  const end = query.endDate ? new Date(query.endDate) : null;

  if ((!start || Number.isNaN(start.getTime())) && (!end || Number.isNaN(end.getTime()))) {
    return null;
  }

  const range = {};
  if (start && !Number.isNaN(start.getTime())) range.$gte = start;
  if (end && !Number.isNaN(end.getTime())) {
    end.setHours(23, 59, 59, 999);
    range.$lte = end;
  }
  return range;
};

const findRecords = async (model, filter = {}) => {
  if (!model) return [];

  const query = model.find(filter);
  if (query && typeof query.lean === "function") return query.lean();
  return query;
};

// Medical/patient report
exports.patientReports = async (req, res) => {
  try {
    const filter = {};
    const range = getRange(req.query);
    if (range) filter.createdAt = range;

    const patients = await findRecords(Patient, filter);

    const report = patients.map((patient) => {
      const plain = patient.toObject ? patient.toObject() : patient;
      return {
        patientId: plain._id || plain.id,
        name: plain.name || `${plain.firstName || ""} ${plain.lastName || ""}`.trim(),
        gender: plain.gender,
        dateOfBirth: plain.dateOfBirth,
        bloodGroup: plain.bloodGroup,
        phone: plain.phone || plain.phoneNumber,
        email: plain.email,
        medicalHistory: plain.medicalHistory || [],
        diagnoses: plain.diagnoses || [],
        prescriptions: plain.prescriptions || [],
        allergies: plain.allergies || [],
      };
    });

    res.status(200).json({ success: true, count: report.length, data: report });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Financial/revenue report
exports.financialReports = async (req, res) => {
  try {
    const filter = {};
    const range = getRange(req.query);
    if (range) filter.createdAt = range;

    if (req.query.status) filter.status = req.query.status;

    const records = await findRecords(FinancialRecord, filter);
    let totalAmount = 0;
    let paidAmount = 0;
    let outstandingAmount = 0;

    const summary = records.map((record) => {
      const item = record.toObject ? record.toObject() : record;
      const amount = Number(item.amount || item.totalAmount || item.total || 0);
      const paid = Number(item.paidAmount || item.amountPaid || (item.status === "paid" ? amount : 0));
      const outstanding = Number(item.outstandingAmount || item.balance || Math.max(amount - paid, 0));

      totalAmount += amount;
      paidAmount += paid;
      outstandingAmount += outstanding;

      return item;
    });

    res.status(200).json({
      success: true,
      count: summary.length,
      data: summary,
      summary: {
        totalAmount,
        paidAmount,
        outstandingAmount,
      },
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Appointment report
exports.appointmentReports = async (req, res) => {
  try {
    const filter = {};
    const range = getRange(req.query);
    if (range) filter.date = range;
    if (req.query.status) filter.status = req.query.status;

    const appointments = await findRecords(Appointment, filter);
    const summary = {};

    appointments.forEach((appointment) => {
      const item = appointment.toObject ? appointment.toObject() : appointment;
      const status = item.status || "unknown";
      summary[status] = (summary[status] || 0) + 1;
    });

    res.status(200).json({
      success: true,
      count: appointments.length,
      data: appointments,
      summary,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.generatePatientReports = exports.patientReports;
exports.generateFinancialReports = exports.financialReports;
exports.generateAppointmentReports = exports.appointmentReports;
