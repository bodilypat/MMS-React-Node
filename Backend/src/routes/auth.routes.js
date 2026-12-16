/* 
* Auth Routes
* Medical Management System
* src/routes/auth.routes.js
 */

import express from "express";
import AuthController from "../controllers/AuthController.js";
import validate from "../middleware/validationMiddleware.js";
import authValidator from "../validators/authValidator.js";

const router = express.Router();

// POST /api/v1/auth/login
router.post("/login", validate(authValidator.login), AuthController.login);

// POST /api/v1/auth/register
router.post("/register", validate(authValidator.register), AuthController.register);

export default router;

