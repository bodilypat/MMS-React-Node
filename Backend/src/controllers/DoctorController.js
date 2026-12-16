/* Handle HTTP request */

const Doctor = require('../models/Doctor');

// Get all doctors
exports.index = async (req, res) => {
	try {
		const doctors = await Doctor.find();
		res.json(doctors);
	} catch (err) {
		res.status(500).json({ error: err.message });
	}
};

// Get a single doctor by ID
exports.show = async (req, res) => {
	try {
		const doctor = await Doctor.findById(req.params.id);
		if (!doctor) return res.status(404).json({ error: 'Doctor not found' });
		res.json(doctor);
	} catch (err) {
		res.status(500).json({ error: err.message });
	}
};

// Create a new doctor
exports.store = async (req, res) => {
	try {
		const doctor = new Doctor(req.body);
		await doctor.save();
		res.status(201).json(doctor);
	} catch (err) {
		res.status(400).json({ error: err.message });
	}
};

// Update a doctor by ID
exports.update = async (req, res) => {
	try {
		const doctor = await Doctor.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
		if (!doctor) return res.status(404).json({ error: 'Doctor not found' });
		res.json(doctor);
	} catch (err) {
		res.status(400).json({ error: err.message });
	}
};

// Update doctor status by ID
exports.updateStatus = async (req, res) => {
	try {
		const { status } = req.body;
		const doctor = await Doctor.findByIdAndUpdate(
			req.params.id,
			{ status },
			{ new: true, runValidators: true }
		);
		if (!doctor) return res.status(404).json({ error: 'Doctor not found' });
		res.json(doctor);
	} catch (err) {
		res.status(400).json({ error: err.message });
	}
};

// Delete a doctor by ID
exports.destroy = async (req, res) => {
	try {
		const doctor = await Doctor.findByIdAndDelete(req.params.id);
		if (!doctor) return res.status(404).json({ error: 'Doctor not found' });
		res.json({ message: 'Doctor deleted successfully' });
	} catch (err) {
		res.status(500).json({ error: err.message });
	}
};


