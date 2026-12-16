/* 
    * This file contains the routes for the payments API.
    * All routes require authentication and authorization.
*/

import express from "express";
import PaymentController from "../controllers/PaymentController.js";
import validate from "../middleware/validationMiddleware.js";
import paymentValidator from "../validators/paymentValidator.js";
import authenticate from "../middleware/authenticate.js";
import authorize from "../middleware/authorize.js";

const router = express.Router();

// All routes require authentication
router.use(authenticate);

// GET /api/v1/payments
// Retrieve all payments
router.get(
    "/",
    authorize("payments:read"),
    PaymentController.index
);

// GET /api/v1/payments/:id
// Retrieve one payment
router.get(
    "/:id",
    authorize("payments:read"),
    PaymentController.show
);

// POST /api/v1/payments
// Create payment
router.post(
    "/",
    authorize("payments:create"),
    validate(paymentValidator.create),
    PaymentController.store
);

// PUT /api/v1/payments/:id
// Replace payment information
router.put(
    "/:id",
    authorize("payments:update"),
    validate(paymentValidator.update),
    PaymentController.update
);

// PATCH /api/v1/payments/:id
// Partially update payment
router.patch(
    "/:id",
    authorize("payments:update"),
    validate(paymentValidator.partialUpdate),
    PaymentController.partialUpdate
);

export default router;

