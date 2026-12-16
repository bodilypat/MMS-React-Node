/* 
    Business Logic(Rules - calculations - transactions - workflows)
    backend/src/services/ReportService.js 
*/

const ReportStatus = Object.freeze({
  DRAFT: 'draft',
  PUBLISHED: 'published',
  ARCHIVED: 'archived'
});

class ReportService {
  constructor(dependencies = {}) {
    this.reportRepository = dependencies.reportRepository || dependencies.Report || null;
    this.allowedStatusTransitions = {
      [ReportStatus.DRAFT]: [ReportStatus.PUBLISHED, ReportStatus.ARCHIVED],
      [ReportStatus.PUBLISHED]: [ReportStatus.ARCHIVED],
      [ReportStatus.ARCHIVED]: []
    };
  }

  async createMedicalReport(data = {}) {
    const patientId = data.patientId || data.patient?.id;
    if (!patientId) throw new Error('patientId is required');

    const vitals = this.normalizeVitals(data.vitals || {});
    const report = {
      type: 'medical',
      status: ReportStatus.DRAFT,
      patientId,
      visitId: data.visitId || null,
      doctorId: data.doctorId || null,
      diagnosis: data.diagnosis || [],
      symptoms: data.symptoms || [],
      vitals,
      labResults: data.labResults || [],
      prescriptions: data.prescriptions || [],
      treatmentPlan: data.treatmentPlan || '',
      clinicalNotes: data.clinicalNotes || '',
      generatedBy: data.generatedBy || null,
      generatedAt: data.generatedAt || new Date()
    };

    report.summary = this.buildMedicalSummary(report);
    return this.persist(report);
  }

  normalizeVitals(vitals) {
    const normalized = {};
    ['bloodPressure', 'temperature', 'heartRate', 'respiratoryRate', 'oxygenSaturation', 'weight', 'height'].forEach(key => {
      if (vitals[key] !== undefined && vitals[key] !== null) normalized[key] = vitals[key];
    });
    return normalized;
  }

  buildMedicalSummary(report) {
    const diagnosis = Array.isArray(report.diagnosis)
      ? report.diagnosis.map(item => typeof item === 'string' ? item : item.name).filter(Boolean)
      : [];

    return {
      diagnosisCount: diagnosis.length,
      diagnoses: diagnosis,
      abnormalLabCount: (report.labResults || []).filter(result =>
        result.status === 'abnormal' || result.isAbnormal === true
      ).length,
      prescriptionCount: (report.prescriptions || []).length
    };
  }

  async createFinancialReport(data = {}) {
    const startDate = data.startDate ? new Date(data.startDate) : null;
    const endDate = data.endDate ? new Date(data.endDate) : null;

    if (startDate && Number.isNaN(startDate.getTime())) throw new Error('Invalid startDate');
    if (endDate && Number.isNaN(endDate.getTime())) throw new Error('Invalid endDate');
    if (startDate && endDate && startDate > endDate) throw new Error('startDate cannot be after endDate');

    const invoices = (data.invoices || []).filter(invoice =>
      this.isWithinDateRange(invoice.issueDate || invoice.createdAt, startDate, endDate)
    );
    const payments = (data.payments || []).filter(payment =>
      this.isWithinDateRange(payment.paidAt || payment.createdAt, startDate, endDate)
    );

    const totals = this.calculateFinancialTotals(invoices, payments);
    const report = {
      type: 'financial',
      status: ReportStatus.DRAFT,
      startDate,
      endDate,
      generatedBy: data.generatedBy || null,
      generatedAt: data.generatedAt || new Date(),
      totals,
      invoiceCount: invoices.length,
      paymentCount: payments.length,
      breakdown: {
        byCategory: this.groupTotals(invoices, 'category'),
        byPaymentMethod: this.groupTotals(payments, 'paymentMethod', 'amount')
      }
    };

    return this.persist(report);
  }

  isWithinDateRange(value, startDate, endDate) {
    if (!value) return true;
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) return true;
    if (startDate && date < startDate) return false;
    if (endDate && date > endDate) return false;
    return true;
  }

  calculateFinancialTotals(invoices = [], payments = []) {
    const invoiced = invoices.reduce((sum, invoice) => sum + this.toAmount(invoice.amount), 0);
    const paidFromInvoices = invoices.reduce((sum, invoice) =>
      sum + this.toAmount(invoice.paidAmount), 0
    );
    const received = payments.reduce((sum, payment) => sum + this.toAmount(payment.amount), 0);
    const paid = paidFromInvoices || received;

    return {
      invoiced: this.roundAmount(invoiced),
      paid: this.roundAmount(paid),
      received: this.roundAmount(received),
      outstanding: this.roundAmount(Math.max(0, invoiced - paid))
    };
  }

  toAmount(value) {
    const amount = Number(value);
    return Number.isFinite(amount) ? amount : 0;
  }

  roundAmount(value) {
    return Math.round((value + Number.EPSILON) * 100) / 100;
  }

  groupTotals(records = [], key, amountKey = 'amount') {
    return records.reduce((groups, record) => {
      const group = record[key] || 'Unspecified';
      groups[group] = this.roundAmount((groups[group] || 0) + this.toAmount(record[amountKey]));
      return groups;
    }, {});
  }

  async transitionStatus(reportOrId, nextStatus, actorId = null) {
    if (!Object.values(ReportStatus).includes(nextStatus)) {
      throw new Error(`Invalid report status: ${nextStatus}`);
    }

    let report = typeof reportOrId === 'object'
      ? reportOrId
      : await this.reportRepository?.findById(reportOrId);

    if (!report) throw new Error('Report not found');
    const currentStatus = report.status || ReportStatus.DRAFT;

    if (!this.allowedStatusTransitions[currentStatus]?.includes(nextStatus)) {
      throw new Error(`Cannot transition report from ${currentStatus} to ${nextStatus}`);
    }

    report.status = nextStatus;
    report.statusChangedBy = actorId;
    report.statusChangedAt = new Date();

    if (this.reportRepository?.update) {
      return this.reportRepository.update(report.id, report);
    }
    return report;
  }

  async persist(report) {
    if (this.reportRepository?.create) {
      return this.reportRepository.create(report);
    }
    return report;
  }

  async generate(type, data = {}) {
    if (type === 'medical') return this.createMedicalReport(data);
    if (type === 'financial') return this.createFinancialReport(data);
    throw new Error(`Unsupported report type: ${type}`);
  }
}

module.exports = ReportService;
module.exports.ReportService = ReportService;
module.exports.ReportStatus = ReportStatus;
module.exports.reportService = new ReportService();

