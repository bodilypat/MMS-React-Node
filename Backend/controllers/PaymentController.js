/* Handle HTTP request */

const Payment = (() => {
  try {
    const models = require("../models");
    return models.Payment || models.PaymentTransaction || models.payment || models.PaymentModel;
  } catch (_error) {
    try {
      return require("../models/Payment");
    } catch (_modelError) {
      return null;
    }
  }
})();

const asyncHandler = (handler) => (req, res, next) =>
  Promise.resolve(handler(req, res, next)).catch(next);

const findPayment = async (id) => {
  if (!Payment) throw Object.assign(new Error("Payment model is not configured"), { status: 500 });

  if (typeof Payment.findByPk === "function") return Payment.findByPk(id);
  if (typeof Payment.findById === "function") return Payment.findById(id);
  if (typeof Payment.findOne === "function") return Payment.findOne({ where: { id } });
  throw Object.assign(new Error("Payment model does not support payment lookup"), { status: 500 });
};

const updatePayment = async (payment, values) => {
  if (typeof payment.update === "function") return payment.update(values);
  if (typeof payment.save === "function") {
    Object.assign(payment, values);
    return payment.save();
  }
  throw Object.assign(new Error("Payment could not be refunded"), { status: 500 });
};

const controller = {
  index: asyncHandler(async (req, res) => {
    if (!Payment) {
      return res.status(500).json({ message: "Payment model is not configured" });
    }

    const page = Math.max(parseInt(req.query.page, 10) || 1, 1);
    const limit = Math.max(parseInt(req.query.limit, 10) || 20, 1);

    if (typeof Payment.findAndCountAll === "function") {
      const { count, rows } = await Payment.findAndCountAll({
        limit,
        offset: (page - 1) * limit,
        order: [["createdAt", "DESC"]],
      });
      return res.json({ data: rows, pagination: { page, limit, total: count, pages: Math.ceil(count / limit) } });
    }

    if (typeof Payment.find === "function") {
      const query = Payment.find({});
      if (typeof query.skip === "function") query.skip((page - 1) * limit).limit(limit).sort({ createdAt: -1 });
      const rows = await query;
      return res.json({ data: rows });
    }

    throw Object.assign(new Error("Payment model does not support listing"), { status: 500 });
  }),

  show: asyncHandler(async (req, res) => {
    const payment = await findPayment(req.params.id);
    if (!payment) return res.status(404).json({ message: "Payment not found" });
    return res.json({ data: payment });
  }),

  store: asyncHandler(async (req, res) => {
    if (!Payment || typeof Payment.create !== "function") {
      return res.status(500).json({ message: "Payment model is not configured" });
    }

    const allowedFields = [
      "invoiceId", "appointmentId", "patientId", "userId",
      "amount", "currency", "method", "status", "transactionId",
      "provider", "metadata", "paidAt",
    ];
    const data = Object.fromEntries(
      allowedFields
        .filter((field) => req.body[field] !== undefined)
        .map((field) => [field, req.body[field]])
    );

    if (data.amount === undefined || data.amount === null || Number(data.amount) < 0) {
      return res.status(422).json({ message: "A valid payment amount is required" });
    }

    data.amount = Number(data.amount);
    data.status = data.status || "pending";

    const payment = await Payment.create(data);
    return res.status(201).json({ message: "Payment created successfully", data: payment });
  }),

  refund: asyncHandler(async (req, res) => {
    const payment = await findPayment(req.params.id);
    if (!payment) return res.status(404).json({ message: "Payment not found" });

    const currentStatus = payment.status || payment.get?.("status") || "pending";
    if (currentStatus === "refunded") {
      return res.status(409).json({ message: "Payment is already refunded" });
    }

    const refundAmount = req.body.refundAmount ?? req.body.amount;
    const refunded = await updatePayment(payment, {
      status: "refunded",
      refundAmount: refundAmount !== undefined ? Number(refundAmount) : payment.amount,
      refundReason: req.body.reason || req.body.refundReason || null,
      refundedAt: new Date(),
    });

    return res.json({ message: "Payment refunded successfully", data: refunded });
  }),
};

module.exports = controller;
