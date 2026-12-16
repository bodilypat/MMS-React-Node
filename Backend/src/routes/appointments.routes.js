/* 
 * Appointment Routes
 * Medical Management System
 * src/routes/appointments.routes.js
 */

import express from "express";
import AppointmentController from "../controllers/AppointmentController.js";
import { authenticate } from "../middleware/authMiddleware.js";
import { authorize } from "../middleware/roleMiddleware.js";
import validate from "../middleware/validationMiddleware.js";
import appointmentValidator from "../validators/appointmentValidator.js";

const router = express.Router();

// All routes require authentication
router.use(authenticate);

// GET /api/v1/appointments
// Retrieve all appointments
router.get(
    "/",
    authorize("appointments:read"),
    AppointmentController.index
);

// GET /api/v1/appointments/:id
// Retrieve one appointment
router.get(
    "/:id",
    authorize("appointments:read"),
    AppointmentController.show
);

// POST /api/v1/appointments
// Create appointment
router.post(
    "/",
    authorize("appointments:create"),
    validate(appointmentValidator.create),
    AppointmentController.store
);

// PUT /api/v1/appointments/:id
// Replace appointment information
router.put(
    "/:id",
    authorize("appointments:update"),
    validate(appointmentValidator.update),
    AppointmentController.update
);

// PATCH /api/v1/appointments/:id
// Partially update appointment
router.patch(
    "/:id",
    authorize("appointments:update"),
    validate(appointmentValidator.update),
    AppointmentController.update
);

// DELETE /api/v1/appointments/:id
// Delete appointment
router.delete(
    "/:id",
    authorize("appointments:delete"),
    AppointmentController.destroy
);

export default router;

