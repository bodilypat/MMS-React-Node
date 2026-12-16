/* 
    * This file contains the routes for the medical records API.
    * All routes require authentication and authorization.
*/

import express from "express";
import MedicalRecordController from "../controllers/MedicalRecordController.js";
import validate from "../middleware/validationMiddleware.js";
import medicalRecordValidator from "../validators/medicalRecordValidator.js";
import authenticate from "../middleware/authenticate.js";
import authorize from "../middleware/authorize.js";

const router = express.Router();

// All routes require authentication
router.use(authenticate);

// GET /api/v1/medical-records
// Retrieve all medical records
router.get(
    "/",
    authorize("medical-records:read"),
    MedicalRecordController.index
);

// GET /api/v1/medical-records/:id
// Retrieve one medical record
router.get(
    "/:id",
    authorize("medical-records:read"),
    MedicalRecordController.show
);

// POST /api/v1/medical-records
// Create medical record
router.post(
    "/",
    authorize("medical-records:create"),
    validate(medicalRecordValidator.create),
    MedicalRecordController.store
);

// PUT /api/v1/medical-records/:id
// Replace medical record information
router.put(
    "/:id",
    authorize("medical-records:update"),
    validate(medicalRecordValidator.update),
    MedicalRecordController.update
);

// PATCH /api/v1/medical-records/:id
// Partially update medical record
router.patch(
    "/:id",
    authorize("medical-records:update"),
    validate(medicalRecordValidator.partialUpdate),
    MedicalRecordController.partialUpdate
);

// DELETE /api/v1/medical-records/:id
// Delete medical record
router.delete(
    "/:id",
    authorize("medical-records:delete"),
    MedicalRecordController.destroy
);

export default router;

