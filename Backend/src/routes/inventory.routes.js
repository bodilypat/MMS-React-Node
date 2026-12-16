/* 
    * This file contains the routes for the inventory API.
    * All routes require authentication and authorization.
*/

import express from "express";
import InventoryController from "../controllers/InventoryController.js";
import validate from "../middleware/validationMiddleware.js";
import inventoryValidator from "../validators/inventoryValidator.js";
import authenticate from "../middleware/authenticate.js";
import authorize from "../middleware/authorize.js";

const router = express.Router();

// All routes require authentication
router.use(authenticate);

// GET /api/v1/inventory
// Retrieve all inventory records
router.get(
    "/",
    authorize("inventory:read"),
    InventoryController.index
);

// GET /api/v1/inventory/:id
// Retrieve one inventory record
router.get(
    "/:id",
    authorize("inventory:read"),
    InventoryController.show
);

// POST /api/v1/inventory
// Create inventory record
router.post(
    "/",
    authorize("inventory:create"),
    validate(inventoryValidator.create),
    InventoryController.store
);

// PUT /api/v1/inventory/:id
// Replace inventory record information
router.put(
    "/:id",
    authorize("inventory:update"),
    validate(inventoryValidator.update),
    InventoryController.update
);

// PATCH /api/v1/inventory/:id
// Partially update inventory record
router.patch(
    "/:id",
    authorize("inventory:update"),
    validate(inventoryValidator.partialUpdate),
    InventoryController.partialUpdate
);

// DELETE /api/v1/inventory/:id
// Delete inventory record
router.delete(
    "/:id",
    authorize("inventory:delete"),
    InventoryController.destroy
);

export default router;


