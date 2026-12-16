/* 
* Doctor Routes
* Medical Management System
* src/routes/doctors.routes.js
 */

import express from "express";
import DoctorController from "../controllers/DoctorController.js";
import { authenticate } from "../middleware/authMiddleware.js";
import { authorize } from "../middleware/roleMiddleware.js";
import validate from "../middleware/validationMiddleware.js";
import doctorValidator from "../validators/doctorValidator.js";

const router = express.Router();

// All routes require authentication
router.use(authenticate);

// GET /api/v1/doctors
// Retrieve all doctors
router.get(
    "/",
    authorize("doctors:read"),
    DoctorController.index
);

// GET /api/v1/doctors/:id
// Retrieve one doctor
router.get(
    "/:id",
    authorize("doctors:read"),
    DoctorController.show
);

// POST /api/v1/doctors
// Create doctor
router.post(
    "/",
    authorize("doctors:create"),
    validate(doctorValidator.create),
    DoctorController.store
);

// PUT /api/v1/doctors/:id
// Replace doctor information
router.put(
    "/:id",
    authorize("doctors:update"),
    validate(doctorValidator.update),
    DoctorController.update
);

// PATCH /api/v1/doctors/:id
// Partially update doctor
router.patch(
    "/:id",
    authorize("doctors:update"),
    validate(doctorValidator.update),
    DoctorController.update
);

// DELETE /api/v1/doctors/:id
// Delete doctor
router.delete(
    "/:id",
    authorize("doctors:delete"),
    DoctorController.destroy
);

export default router;

