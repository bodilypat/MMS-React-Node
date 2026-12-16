/* Handle HTTP request */

const MedicalRecord = require('../models/MedicalRecord');

const ALLOWED_FIELDS = [
  'patient',
  'patientId',
  'doctor',
  'doctorId',
  'medicalHistory',
  'diagnosis',
  'treatment',
  'visitDate',
  'notes'
];

const pickFields = (body = {}, fields = ALLOWED_FIELDS) => {
  return fields.reduce((result, field) => {
    if (Object.prototype.hasOwnProperty.call(body, field)) {
      result[field] = body[field];
    }
    return result;
  }, {});
};

// GET /medical-records
exports.index = async (req, res) => {
  try {
    const records = await MedicalRecord.find().sort({ createdAt: -1 });
    return res.status(200).json(records);
  } catch (error) {
    return res.status(500).json({ message: 'Unable to retrieve medical records', error: error.message });
  }
};

// GET /medical-records/:id
exports.show = async (req, res) => {
  try {
    const record = await MedicalRecord.findById(req.params.id);

    if (!record) {
      return res.status(404).json({ message: 'Medical record not found' });
    }

    return res.status(200).json(record);
  } catch (error) {
    return res.status(500).json({ message: 'Unable to retrieve the medical record', error: error.message });
  }
};

// PUT /medical-records/:id
exports.update = async (req, res) => {
  try {
    const updateData = pickFields(req.body);

    const record = await MedicalRecord.findByIdAndUpdate(
      req.params.id,
      updateData,
      { new: true, runValidators: true }
    );

    if (!record) {
      return res.status(404).json({ message: 'Medical record not found' });
    }

    return res.status(200).json(record);
  } catch (error) {
    return res.status(500).json({ message: 'Unable to update the medical record', error: error.message });
  }
};

// PATCH /medical-records/:id
exports.patch = async (req, res) => {
  try {
    const updates = pickFields(req.body);

    if (Object.keys(updates).length === 0) {
      return res.status(400).json({ message: 'No valid medical record fields provided' });
    }

    const record = await MedicalRecord.findByIdAndUpdate(
      req.params.id,
      { $set: updates },
      { new: true, runValidators: true }
    );

    if (!record) {
      return res.status(404).json({ message: 'Medical record not found' });
    }

    return res.status(200).json(record);
  } catch (error) {
    return res.status(500).json({ message: 'Unable to patch the medical record', error: error.message });
  }
};
