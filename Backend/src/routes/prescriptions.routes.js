/* 
    * This file contains the routes for the prescriptions API.
    * All routes require authentication and authorization.
*/

import express from "express";
import PrescriptionController from "../controllers/PrescriptionController.js";
import validate from "../middleware/validationMiddleware.js";
import prescriptionValidator from "../validators/prescriptionValidator.js";
import authenticate from "../middleware/authenticate.js";
import authorize from "../middleware/authorize.js";

const router = express.Router();

// All routes require authentication
router.use(authenticate);

// GET /api/v1/prescriptions
// Retrieve all prescriptions
router.get(
    "/",
    authorize("prescriptions:read"),
    PrescriptionController.index
);

// GET /api/v1/prescriptions/:id
// Retrieve one prescription
router.get(
    "/:id",
    authorize("prescriptions:read"),
    PrescriptionController.show
);

// POST /api/v1/prescriptions
// Create prescription
router.post(
    "/",
    authorize("prescriptions:create"),
    validate(prescriptionValidator.create),
    PrescriptionController.store
);

// PUT /api/v1/prescriptions/:id
// Replace prescription information
router.put(
    "/:id",
    authorize("prescriptions:update"),
    validate(prescriptionValidator.update),
    PrescriptionController.update
);

// PATCH /api/v1/prescriptions/:id
// Partially update prescription
router.patch(
    "/:id",
    authorize("prescriptions:update"),
    validate(prescriptionValidator.partialUpdate),
    PrescriptionController.partialUpdate
);

// DELETE /api/v1/prescriptions/:id
// Delete prescription
router.delete(
    "/:id",
    authorize("prescriptions:delete"),
    PrescriptionController.destroy
);

export default router;


