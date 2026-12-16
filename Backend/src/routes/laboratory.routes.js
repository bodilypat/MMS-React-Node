/* 
    * This file contains the routes for the laboratory API.
    * All routes require authentication and authorization.
*/

import express from "express";
import LaboratoryController from "../controllers/LaboratoryController.js";
import validate from "../middleware/validationMiddleware.js";
import laboratoryValidator from "../validators/laboratoryValidator.js";
import authenticate from "../middleware/authenticate.js";
import authorize from "../middleware/authorize.js";

const router = express.Router();

// All routes require authentication
router.use(authenticate);

// GET /api/v1/laboratory
// Retrieve all laboratory records
router.get(
    "/",
    authorize("laboratory:read"),
    LaboratoryController.index
);

// GET /api/v1/laboratory/:id
// Retrieve one laboratory record
router.get(
    "/:id",
    authorize("laboratory:read"),
    LaboratoryController.show
);

// POST /api/v1/laboratory
// Create laboratory record
router.post(
    "/",
    authorize("laboratory:create"),
    validate(laboratoryValidator.create),
    LaboratoryController.store
);

// PUT /api/v1/laboratory/:id
// Replace laboratory record information
router.put(
    "/:id",
    authorize("laboratory:update"),
    validate(laboratoryValidator.update),
    LaboratoryController.update
);

// PATCH /api/v1/laboratory/:id
// Partially update laboratory record
router.patch(   
    "/:id",
    authorize("laboratory:update"),
    validate(laboratoryValidator.partialUpdate),
    LaboratoryController.partialUpdate
);

export default router;

