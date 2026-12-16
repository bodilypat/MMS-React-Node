/* 
* API Routes
* Medical Management System
* src/routes/index.js
 */

import express from "express";

const router = express.Router();

// Import business module routes
import authRoutes from "./auth.routes";
import patientRoutes from "./patients.routes";
import doctorRoutes from "./doctors.routes";
import appointmentRoutes from "./appointments.routes";
import medicalRecordRoutes from "./medical-records.routes";
import prescriptionRoutes from "./prescriptions.routes";
import pharmacyRoutes from "./pharmacy.routes";
import inventoryRoutes from "./inventory.routes";
import laboratoryRoutes from "./laboratory.routes";
import billingRoutes from "./billing.routes";
import paymentRoutes from "./payments.routes";
import reportRoutes from "./reports.routes";
import userRoutes from "./users.routes";

// Register API endpoints
router.use("/auth", authRoutes);
router.use("/patients", patientRoutes);
router.use("/doctors", doctorRoutes);
router.use("/appointments", appointmentRoutes);
router.use("/medical-records", medicalRecordRoutes);
router.use("/prescriptions", prescriptionRoutes);
router.use("/pharmacy", pharmacyRoutes);
router.use("/inventory", inventoryRoutes);
router.use("/laboratory", laboratoryRoutes);
router.use("/billing", billingRoutes);
router.use("/payments", paymentRoutes);
router.use("/reports", reportRoutes);
router.use("/users", userRoutes);

export default router;
