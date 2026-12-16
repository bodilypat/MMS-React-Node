/* Handle HTTP request */

const mongoose = require("mongoose");

const Medicine = require("../models/Medicine");
const Transaction = require("../models/Transaction");

// Medicine inventory operations
exports.getMedicines = async (req, res) => {
  try {
    const { search, category, active, page = 1, limit = 20 } = req.query;
    const filter = {};

    if (search) {
      filter.$or = [
        { name: { $regex: search, $options: "i" } },
        { genericName: { $regex: search, $options: "i" } },
        { batchNumber: { $regex: search, $options: "i" } },
      ];
    }
    if (category) filter.category = category;
    if (active !== undefined) filter.active = active === "true";

    const pageNumber = Math.max(parseInt(page, 10) || 1, 1);
    const pageSize = Math.min(Math.max(parseInt(limit, 10) || 20, 1), 100);

    const [medicines, total] = await Promise.all([
      Medicine.find(filter)
        .sort({ name: 1 })
        .skip((pageNumber - 1) * pageSize)
        .limit(pageSize),
      Medicine.countDocuments(filter),
    ]);

    res.json({ medicines, pagination: { page: pageNumber, limit: pageSize, total } });
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch medicines", error: error.message });
  }
};

exports.getMedicineById = async (req, res) => {
  try {
    const medicine = await Medicine.findById(req.params.id);
    if (!medicine) return res.status(404).json({ message: "Medicine not found" });
    res.json(medicine);
  } catch (error) {
    res.status(400).json({ message: "Invalid medicine id", error: error.message });
  }
};

exports.createMedicine = async (req, res) => {
  try {
    const medicine = await Medicine.create(req.body);
    res.status(201).json(medicine);
  } catch (error) {
    res.status(400).json({ message: "Failed to create medicine", error: error.message });
  }
};

exports.updateMedicine = async (req, res) => {
  try {
    const medicine = await Medicine.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );
    if (!medicine) return res.status(404).json({ message: "Medicine not found" });
    res.json(medicine);
  } catch (error) {
    res.status(400).json({ message: "Failed to update medicine", error: error.message });
  }
};

exports.deleteMedicine = async (req, res) => {
  try {
    const medicine = await Medicine.findByIdAndDelete(req.params.id);
    if (!medicine) return res.status(404).json({ message: "Medicine not found" });
    res.json({ message: "Medicine deleted successfully" });
  } catch (error) {
    res.status(400).json({ message: "Failed to delete medicine", error: error.message });
  }
};

// Dispensing and transaction operations
exports.dispenseMedicine = async (req, res) => {
  const session = await mongoose.startSession();
  session.startTransaction();

  try {
    const { medicineId, quantity, patientId, patientName, prescriptionId, dispensedBy, notes } = req.body;
    const quantityToDispense = Number(quantity);

    if (!medicineId || !Number.isInteger(quantityToDispense) || quantityToDispense <= 0) {
      await session.abortTransaction();
      return res.status(400).json({ message: "Medicine id and a positive integer quantity are required" });
    }

    const medicine = await Medicine.findOneAndUpdate(
      { _id: medicineId, stockQuantity: { $gte: quantityToDispense } },
      { $inc: { stockQuantity: -quantityToDispense } },
      { new: true, runValidators: true, session }
    );

    if (!medicine) {
      await session.abortTransaction();
      return res.status(400).json({ message: "Medicine is unavailable or has insufficient stock" });
    }

    const unitPrice = Number(medicine.sellingPrice ?? medicine.price ?? 0);
    const transaction = await Transaction.create([{
      medicine: medicine._id,
      medicineName: medicine.name,
      type: "dispense",
      quantity: quantityToDispense,
      patientId,
      patientName,
      prescriptionId,
      dispensedBy,
      unitPrice,
      totalAmount: unitPrice * quantityToDispense,
      notes,
    }], { session });

    await session.commitTransaction();
    res.status(201).json({
      message: "Medicine dispensed successfully",
      medicine,
      transaction: transaction[0],
    });
  } catch (error) {
    await session.abortTransaction();
    res.status(400).json({ message: "Failed to dispense medicine", error: error.message });
  } finally {
    session.endSession();
  }
};

exports.getTransactions = async (req, res) => {
  try {
    const { medicineId, patientId, type, page = 1, limit = 20 } = req.query;
    const filter = {};

    if (medicineId) filter.medicine = medicineId;
    if (patientId) filter.patientId = patientId;
    if (type) filter.type = type;

    const pageNumber = Math.max(parseInt(page, 10) || 1, 1);
    const pageSize = Math.min(Math.max(parseInt(limit, 10) || 20, 1), 100);

    const [transactions, total] = await Promise.all([
      Transaction.find(filter)
        .populate("medicine", "name batchNumber")
        .sort({ createdAt: -1 })
        .skip((pageNumber - 1) * pageSize)
        .limit(pageSize),
      Transaction.countDocuments(filter),
    ]);

    res.json({ transactions, pagination: { page: pageNumber, limit: pageSize, total } });
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch transactions", error: error.message });
  }
};

exports.getTransactionById = async (req, res) => {
  try {
    const transaction = await Transaction.findById(req.params.id).populate("medicine");
    if (!transaction) return res.status(404).json({ message: "Transaction not found" });
    res.json(transaction);
  } catch (error) {
    res.status(400).json({ message: "Invalid transaction id", error: error.message });
  }
};

// Backward-compatible aliases
exports.dispense = exports.dispenseMedicine;
exports.create = exports.createMedicine;
exports.getAll = exports.getMedicines;
exports.update = exports.updateMedicine;
exports.remove = exports.deleteMedicine;
