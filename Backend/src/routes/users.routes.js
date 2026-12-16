/* 
    * This file contains the routes for the users API.
    * All routes require authentication and authorization.
*/

import express from "express";
import UserController from "../controllers/UserController.js";
import validate from "../middleware/validationMiddleware.js";
import userValidator from "../validators/userValidator.js";
import authenticate from "../middleware/authenticate.js";
import authorize from "../middleware/authorize.js";

const router = express.Router();

// All routes require authentication
router.use(authenticate);

// GET /api/v1/users
// Retrieve all users
router.get(
    "/",
    authorize("users:read"),
    UserController.index
);

// GET /api/v1/users/:id
// Retrieve one user
router.get(
    "/:id",
    authorize("users:read"),
    UserController.show
);

// POST /api/v1/users
// Create user
router.post(
    "/",
    authorize("users:create"),
    validate(userValidator.create),
    UserController.store
);

// PUT /api/v1/users/:id
// Replace user information
router.put(
    "/:id",
    authorize("users:update"),
    validate(userValidator.update),
    UserController.update
);

// PATCH /api/v1/users/:id
// Partially update user
router.patch(
    "/:id",
    authorize("users:update"),
    validate(userValidator.partialUpdate),
    UserController.partialUpdate
);

// DELETE /api/v1/users/:id
// Delete user
router.delete(
    "/:id",
    authorize("users:delete"),
    UserController.destroy
);

export default router;







