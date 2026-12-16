/* 
    * This file contains the routes for the billing API.
    * All routes require authentication and authorization.
*/

import express from "express";
import BillingController from "../controllers/BillingController.js";
import validate from "../middleware/validationMiddleware.js";
import billingValidator from "../validators/billingValidator.js";
import authenticate from "../middleware/authenticate.js";
import authorize from "../middleware/authorize.js";

const router = express.Router();

// All routes require authentication
router.use(authenticate);

// GET /api/v1/billing
// Retrieve all billing records
router.get(
    "/",
    authorize("billing:read"),
    BillingController.index
);

// GET /api/v1/billing/:id
// Retrieve one billing record
router.get(
    "/:id",
    authorize("billing:read"),
    BillingController.show
);

// POST /api/v1/billing
// Create billing record
router.post(
    "/",
    authorize("billing:create"),
    validate(billingValidator.create),
    BillingController.store
);

// PUT /api/v1/billing/:id
// Replace billing record information
router.put(
    "/:id",
    authorize("billing:update"),
    validate(billingValidator.update),
    BillingController.update
);

// PATCH /api/v1/billing/:id
// Partially update billing record
router.patch(
    "/:id",
    authorize("billing:update"),
    validate(billingValidator.partialUpdate),
    BillingController.partialUpdate
);

export default router;
