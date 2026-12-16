/* Handle HTTP request */

const models = require("../models");
const Inventory = models.Inventory;
const StockMovement = models.StockMovement;

const asyncHandler = (handler) => async (req, res) => {
	try {
		await handler(req, res);
	} catch (error) {
		console.error("Inventory controller error:", error);
		res.status(error.status || 500).json({
			message: error.status ? error.message : "Internal server error",
		});
	}
};

const findInventory = (id, options = {}) => Inventory.findByPk(id, options);

const controller = {
	index: asyncHandler(async (req, res) => {
		const page = Math.max(Number.parseInt(req.query.page, 10) || 1, 1);
		const limit = Math.min(Math.max(Number.parseInt(req.query.limit, 10) || 20, 1), 100);
		const options = { order: [["createdAt", "DESC"]] };

		if (req.query.page !== undefined || req.query.limit !== undefined) {
			options.limit = limit;
			options.offset = (page - 1) * limit;
			const result = await Inventory.findAndCountAll(options);
			return res.json({ data: result.rows, total: result.count, page, limit });
		}

		return res.json({ data: await Inventory.findAll(options) });
	}),

	show: asyncHandler(async (req, res) => {
		const record = await findInventory(req.params.id);
		if (!record) return res.status(404).json({ message: "Inventory record not found" });
		return res.json({ data: record });
	}),

	store: asyncHandler(async (req, res) => {
		const values = { ...req.body };
		delete values.id;
		const record = await Inventory.create(values);
		return res.status(201).json({ data: record });
	}),

	update: asyncHandler(async (req, res) => {
		const record = await findInventory(req.params.id);
		if (!record) return res.status(404).json({ message: "Inventory record not found" });

		const values = { ...req.body };
		delete values.id;
		delete values.createdAt;
		delete values.updatedAt;
		await record.update(values);
		return res.json({ data: record });
	}),

	destroy: asyncHandler(async (req, res) => {
		const record = await findInventory(req.params.id);
		if (!record) return res.status(404).json({ message: "Inventory record not found" });
		await record.destroy();
		return res.status(204).send();
	}),

	stockMovements: asyncHandler(async (req, res) => {
		if (!StockMovement) {
			return res.status(501).json({ message: "Stock movement model is not configured" });
		}

		const where = {};
		const inventoryId = req.params.id || req.params.inventoryId || req.query.inventoryId;
		if (inventoryId) where.inventoryId = inventoryId;

		const page = Math.max(Number.parseInt(req.query.page, 10) || 1, 1);
		const limit = Math.min(Math.max(Number.parseInt(req.query.limit, 10) || 20, 1), 100);
		const result = await StockMovement.findAndCountAll({
			where,
			order: [["createdAt", "DESC"]],
			limit,
			offset: (page - 1) * limit,
		});

		return res.json({ data: result.rows, total: result.count, page, limit });
	}),
};

module.exports = controller;
