/* 
* Patient Routes
* Medical Management System
* src/routes/patients.routes.js
 */

import express from "express";
import PatientController from "../controllers/PatientController.js";
import { authenticate } from "../middleware/authMiddleware.js";
import { authorize } from "../middleware/roleMiddleware.js";
import validate from "../middleware/validationMiddleware.js";
import patientValidator from "../validators/patientValidator.js";

const router = express.Router();

// All routes require authentication
router.use(authenticate);

// GET /api/v1/patients
// Retrieve all patients
router.get(
    "/",
    authorize("patients:read"),
    PatientController.index
);

// GET /api/v1/patients/:id
// Retrieve one patient
router.get(
    "/:id",
    authorize("patients:read"),
    PatientController.show
);

// POST /api/v1/patients
// Create patient
router.post(
    "/",
    authorize("patients:create"),
    validate(patientValidator.create),
    PatientController.store
);

// PUT /api/v1/patients/:id
// Replace patient information
router.put(
    "/:id",
    authorize("patients:update"),
    validate(patientValidator.update),
    PatientController.update
);

// PATCH /api/v1/patients/:id
// Partially update patient
router.patch(
    "/:id",
    authorize("patients:update"),
    validate(patientValidator.patch),
    PatientController.patch
);

// DELETE /api/v1/patients/:id
// Delete patient
router.delete(
    "/:id",
    authorize("patients:delete"),
    PatientController.destroy
);

module.exports = router;
