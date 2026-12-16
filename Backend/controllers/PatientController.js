/* Handle HTTP request */

const Patient = require('../models/Patient');

const getPatients = async (_req, res, next) => {
    try {
        const patients = await Patient.find();
        return res.status(200).json(patients);
    } catch (error) {
        return next(error);
    }
};

const getPatientById = async (req, res, next) => {
    try {
        const patient = await Patient.findById(req.params.id);

        if (!patient) {
            return res.status(404).json({ message: 'Patient not found' });
        }

        return res.status(200).json(patient);
    } catch (error) {
        return next(error);
    }
};

const createPatient = async (req, res, next) => {
    try {
        const patient = await Patient.create(req.body);
        return res.status(201).json(patient);
    } catch (error) {
        return next(error);
    }
};

const updatePatient = async (req, res, next) => {
    try {
        const patient = await Patient.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }
        );

        if (!patient) {
            return res.status(404).json({ message: 'Patient not found' });
        }

        return res.status(200).json(patient);
    } catch (error) {
        return next(error);
    }
};

const deletePatient = async (req, res, next) => {
    try {
        const patient = await Patient.findByIdAndDelete(req.params.id);

        if (!patient) {
            return res.status(404).json({ message: 'Patient not found' });
        }

        return res.status(200).json({ message: 'Patient deleted successfully' });
    } catch (error) {
        return next(error);
    }
};

module.exports = {
    getPatients,
    getPatientById,
    createPatient,
    updatePatient,
    deletePatient
};











