/* 
    * This file contains the routes for the medical records API.
    * All routes require authentication and authorization.
*/

import express from "express";
import MedicalRecordsController from "../controllers/MedicalRecordsController.js";
import validate from "../middleware/validationMiddleware.js";
import medicalRecordsValidator from "../validators/medicalRecordsValidator.js";
import authenticate from "../middleware/authenticate.js";
import authorize from "../middleware/authorize.js";

const router = express.Router();

// All routes require authentication
router.use(authenticate);

// GET /api/v1/medical-records
// Retrieve all medical records
router.get(
    "/",
    authorize("medicalRecords:read"),
    MedicalRecordsController.index
);

// GET /api/v1/medical-records/:id
// Retrieve one medical record
router.get(
    "/:id",
    authorize("medicalRecords:read"),
    MedicalRecordsController.show
);

// POST /api/v1/medical-records
// Create medical record
router.post(
    "/",
    authorize("medicalRecords:create"),
    validate(medicalRecordsValidator.create),
    MedicalRecordsController.store
);

// PUT /api/v1/medical-records/:id
// Replace medical record information
router.put(
    "/:id",
    authorize("medicalRecords:update"),
    validate(medicalRecordsValidator.update),
    MedicalRecordsController.update
);

// PATCH /api/v1/medical-records/:id
// Partially update medical record
router.patch(
    "/:id",
    authorize("medicalRecords:update"),
    validate(medicalRecordsValidator.partialUpdate),
    MedicalRecordsController.partialUpdate
);

export default router;











