/* 
    * This file contains the routes for the pharmacy API.
    * All routes require authentication and authorization.
*/

import express from "express";
import PharmacyController from "../controllers/PharmacyController.js";
import validate from "../middleware/validationMiddleware.js";
import pharmacyValidator from "../validators/pharmacyValidator.js";
import authenticate from "../middleware/authenticate.js";
import authorize from "../middleware/authorize.js";

const router = express.Router();

// All routes require authentication
router.use(authenticate);

// GET /api/v1/pharmacy
// Retrieve all pharmacy records
router.get(
    "/",
    authorize("pharmacy:read"),
    PharmacyController.index
);

// GET /api/v1/pharmacy/:id
// Retrieve one pharmacy record
router.get(
    "/:id",
    authorize("pharmacy:read"),
    PharmacyController.show
);

// POST /api/v1/pharmacy
// Create pharmacy record
router.post(
    "/",
    authorize("pharmacy:create"),
    validate(pharmacyValidator.create),
    PharmacyController.store
);

// PUT /api/v1/pharmacy/:id
// Replace pharmacy record information
router.put(
    "/:id",
    authorize("pharmacy:update"),
    validate(pharmacyValidator.update),
    PharmacyController.update
);

// PATCH /api/v1/pharmacy/:id
// Partially update pharmacy record
router.patch(
    "/:id",
    authorize("pharmacy:update"),
    validate(pharmacyValidator.partialUpdate),
    PharmacyController.partialUpdate
);

export default router;



