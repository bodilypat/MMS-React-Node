/* 
    Business Logic(Rules - calculations - transactions - workflows)
    backend/src/services/PaymentService.js     
*/

const crypto = require('crypto');

class PaymentService {
  constructor(models = {}) {
    this.Payment = models.Payment;
    this.Invoice = models.Invoice;
  }

  calculateTotal(amount, tax = 0, discount = 0) {
    const baseAmount = this.toCurrency(amount);
    const taxAmount = this.toCurrency(tax);
    const discountAmount = this.toCurrency(discount);

    if (baseAmount < 0 || taxAmount < 0 || discountAmount < 0) {
      throw new Error('Payment amounts cannot be negative');
    }

    const total = baseAmount + taxAmount - discountAmount;
    if (total < 0) {
      throw new Error('Discount cannot exceed the payment amount including tax');
    }

    return this.toCurrency(total);
  }

  toCurrency(value) {
    const amount = Number(value);
    if (!Number.isFinite(amount)) {
      throw new Error('Invalid payment amount');
    }
    return Math.round((amount + Number.EPSILON) * 100) / 100;
  }

  async createPayment(paymentData, options = {}) {
    if (!this.Payment) throw new Error('Payment model is required');

    const amount = this.toCurrency(paymentData.amount);
    if (amount <= 0) throw new Error('Payment amount must be greater than zero');

    const payment = await this.Payment.create({
      ...paymentData,
      amount,
      status: paymentData.status || 'pending',
      transactionReference:
        paymentData.transactionReference || this.generateTransactionReference(),
    }, options);

    if (options.session && this.Invoice && paymentData.invoice) {
      await this.Invoice.findByIdAndUpdate(
        paymentData.invoice,
        { $inc: { paidAmount: amount } },
        { session: options.session }
      );
    }

    return payment;
  }

  async processPayment(paymentId, transactionDetails = {}) {
    if (!this.Payment) throw new Error('Payment model is required');

    const payment = await this.Payment.findById(paymentId);
    if (!payment) throw new Error('Payment not found');
    if (payment.status === 'completed') return payment;
    if (payment.status === 'cancelled' || payment.status === 'refunded') {
      throw new Error(`Cannot process a ${payment.status} payment`);
    }

    payment.status = 'completed';
    payment.processedAt = new Date();
    Object.assign(payment, transactionDetails);
    await payment.save();

    if (this.Invoice && payment.invoice) {
      await this.Invoice.findByIdAndUpdate(payment.invoice, {
        $inc: { paidAmount: payment.amount },
        status: 'paid',
      });
    }

    return payment;
  }

  async refundPayment(paymentId, refundAmount, reason) {
    if (!this.Payment) throw new Error('Payment model is required');

    const payment = await this.Payment.findById(paymentId);
    if (!payment) throw new Error('Payment not found');
    if (payment.status !== 'completed') {
      throw new Error('Only completed payments can be refunded');
    }

    const amount = this.toCurrency(refundAmount);
    const alreadyRefunded = this.toCurrency(payment.refundedAmount || 0);
    if (amount <= 0) throw new Error('Refund amount must be greater than zero');
    if (alreadyRefunded + amount > this.toCurrency(payment.amount)) {
      throw new Error('Refund amount exceeds the original payment');
    }

    payment.refundedAmount = this.toCurrency(alreadyRefunded + amount);
    payment.status =
      payment.refundedAmount === this.toCurrency(payment.amount)
        ? 'refunded'
        : 'partially_refunded';
    payment.refundReason = reason || payment.refundReason;
    payment.refundedAt = new Date();
    await payment.save();

    if (this.Invoice && payment.invoice) {
      await this.Invoice.findByIdAndUpdate(payment.invoice, {
        $inc: { paidAmount: -amount },
        status: 'partially_paid',
      });
    }

    return payment;
  }

  async cancelPayment(paymentId) {
    if (!this.Payment) throw new Error('Payment model is required');

    const payment = await this.Payment.findById(paymentId);
    if (!payment) throw new Error('Payment not found');
    if (payment.status === 'completed') {
      throw new Error('Completed payments cannot be cancelled');
    }

    payment.status = 'cancelled';
    payment.cancelledAt = new Date();
    await payment.save();
    return payment;
  }

  async getPaymentById(paymentId) {
    if (!this.Payment) throw new Error('Payment model is required');
    const payment = await this.Payment.findById(paymentId);
    if (!payment) throw new Error('Payment not found');
    return payment;
  }

  async listPayments(filters = {}) {
    if (!this.Payment) throw new Error('Payment model is required');

    const query = {};
    if (filters.status) query.status = filters.status;
    if (filters.patient) query.patient = filters.patient;
    if (filters.invoice) query.invoice = filters.invoice;

    return this.Payment.find(query)
      .sort({ createdAt: -1 })
      .skip(Number(filters.skip) || 0)
      .limit(Number(filters.limit) || 50);
  }

  generateTransactionReference(prefix = 'PAY') {
    const random = crypto.randomBytes(6).toString('hex').toUpperUpperCase
      ? crypto.randomBytes(6).toString('hex').toUpperCase()
      : crypto.randomBytes(6).toString('hex').toUpperCase();
    return `${prefix}-${Date.now()}-${random}`;
  }
}

module.exports = new PaymentService();
module.exports.PaymentService = PaymentService;
