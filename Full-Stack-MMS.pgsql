medical-management-system/
│
├── frontend/
│   │
│   ├── public/
│   │   ├── index.html
│   │   ├── favicon.ico
│   │   ├── manifest.json
│   │   └── images/
│   │
│   ├── src/
│   │   │
│   │   ├── main.jsx
│   │   ├── App.jsx
│   │   ├── routes.jsx
│   │   │
│   │   ├── assets/
│   │   │   ├── images/
│   │   │   ├── icons/
│   │   │   └── fonts/
│   │   │
│   │   ├── styles/
│   │   │   ├── variables.css
│   │   │   ├── reset.css
│   │   │   ├── style.css
│   │   │   ├── layout.css
│   │   │   ├── components.css
│   │   │   ├── dashboard.css
│   │   │   ├── forms.css
│   │   │   ├── tables.css
│   │   │   └── responsive.css
│   │   │
│   │   ├── components/
│   │   │   ├── common/
│   │   │   │   ├── Header.jsx
│   │   │   │   ├── Sidebar.jsx
│   │   │   │   ├── Footer.jsx
│   │   │   │   ├── Modal.jsx
│   │   │   │   ├── Notification.jsx
│   │   │   │   ├── Pagination.jsx
│   │   │   │   ├── SearchBar.jsx
│   │   │   │   ├── Loading.jsx
│   │   │   │   └── ConfirmDialog.jsx
│   │   │   │
│   │   │   ├── forms/
│   │   │   │   ├── InputField.jsx
│   │   │   │   ├── SelectField.jsx
│   │   │   │   └── FormValidation.jsx
│   │   │   │
│   │   │   └── tables/
│   │   │       ├── DataTable.jsx
│   │   │       ├── TableActions.jsx
│   │   │       └── TableFilters.jsx
│   │   │
│   │   ├── layouts/
│   │   │   ├── MainLayout.jsx
│   │   │   ├── AuthLayout.jsx
│   │   │   └── DashboardLayout.jsx
│   │   │
│   │   ├── pages/
│   │   │   ├── auth/
│   │   │   │   ├── Login.jsx
│   │   │   │   ├── Register.jsx
│   │   │   │   └── ForgotPassword.jsx
│   │   │   │
│   │   │   ├── Dashboard.jsx
│   │   │   ├── Patients.jsx
│   │   │   ├── Doctors.jsx
│   │   │   ├── Appointments.jsx
│   │   │   ├── MedicalRecords.jsx
│   │   │   ├── Prescriptions.jsx
│   │   │   ├── Pharmacy.jsx
│   │   │   ├── Inventory.jsx
│   │   │   ├── Laboratory.jsx
│   │   │   ├── Billing.jsx
│   │   │   ├── Payments.jsx
│   │   │   ├── Reports.jsx
│   │   │   ├── Users.jsx
│   │   │   └── Settings.jsx
│   │   │
│   │   ├── modules/
│   │   │   │
│   │   │   ├── patients/
│   │   │   │   ├── components/
│   │   │   │   │   ├── PatientForm.jsx
│   │   │   │   │   ├── PatientTable.jsx
│   │   │   │   │   └── PatientDetails.jsx
│   │   │   │   ├── hooks/
│   │   │   │   │   └── usePatients.js
│   │   │   │   ├── services/
│   │   │   │   │   └── patientService.js
│   │   │   │   └── styles/
│   │   │   │       └── patients.css
│   │   │   │
│   │   │   ├── doctors/
│   │   │   │   ├── components/
│   │   │   │   │   ├── DoctorForm.jsx
│   │   │   │   │   ├── DoctorTable.jsx
│   │   │   │   │   └── DoctorDetails.jsx
│   │   │   │   ├── hooks/
│   │   │   │   │   └── useDoctors.js
│   │   │   │   ├── services/
│   │   │   │   │   └── doctorService.js
│   │   │   │   └── styles/
│   │   │   │       └── doctors.css
│   │   │   │
│   │   │   ├── appointments/
│   │   │   │   ├── components/
│   │   │   │   │   ├── AppointmentForm.jsx
│   │   │   │   │   ├── AppointmentTable.jsx
│   │   │   │   │   └── AppointmentDetails.jsx
│   │   │   │   ├── hooks/
│   │   │   │   │   └── useAppointments.js
│   │   │   │   ├── services/
│   │   │   │   │   └── appointmentService.js
│   │   │   │   └── styles/
│   │   │   │       └── appointments.css
│   │   │   │
│   │   │   ├── medical-records/
│   │   │   │   ├── components/
│   │   │   │   │   ├── MedicalRecordForm.jsx
│   │   │   │   │   ├── MedicalRecordTable.jsx
│   │   │   │   │   └── MedicalRecordDetails.jsx
│   │   │   │   ├── hooks/
│   │   │   │   │   └── useMedicalRecord.js
│   │   │   │   ├── services/
│   │   │   │   │   └── medicalRecordService.js
│   │   │   │   └── styles/
│   │   │   │       └── medicalRecords.css
│   │   │   │
│   │   │   ├── prescriptions/
│   │   │   │   ├── components/
│   │   │   │   │   ├── PrescriptionForm.jsx
│   │   │   │   │   ├── PrescriptionTable.jsx
│   │   │   │   │   └── PrescriptionDetails.jsx
│   │   │   │   ├── hooks/
│   │   │   │   │   └── usePrescription.js
│   │   │   │   ├── services/
│   │   │   │   │   └── prescriptionService.js
│   │   │   │   └── styles/
│   │   │   │       └── prescriptions.css
│   │   │   │
│   │   │   ├── pharmacy/
│   │   │   │   ├── components/
│   │   │   │   │   ├── PharmacyForm.jsx
│   │   │   │   │   ├── PharmacyTable.jsx
│   │   │   │   │   └── PharmacyDetails.jsx
│   │   │   │   ├── hooks/
│   │   │   │   │   └── usePharmacy.js
│   │   │   │   ├── services/
│   │   │   │   │   └── pharmacyService.js
│   │   │   │   └── styles/
│   │   │   │       └── pharmacy.css
│   │   │   │
│   │   │   ├── inventory/
│   │   │   │   ├── components/
│   │   │   │   │   ├── InventoryForm.jsx
│   │   │   │   │   ├── InventoryTable.jsx
│   │   │   │   │   └── InventoryDetails.jsx
│   │   │   │   ├── hooks/
│   │   │   │   │   └── useInventory.js
│   │   │   │   ├── services/
│   │   │   │   │   └── inventoryService.js
│   │   │   │   └── styles/
│   │   │   │       └── inventory.css
│   │   │   │
│   │   │   ├── laboratory/
│   │   │   │   ├── components/
│   │   │   │   │   ├── LaboratoryForm.jsx
│   │   │   │   │   ├── LaboratoryTable.jsx
│   │   │   │   │   └── LaboratoryDetails.jsx
│   │   │   │   ├── hooks/
│   │   │   │   │   └── useLaboratory.js
│   │   │   │   ├── services/
│   │   │   │   │   └── laboratoryService.js
│   │   │   │   └── styles/
│   │   │   │       └── laboratory.css
│   │   │   │
│   │   │   ├── billing/
│   │   │   │   ├── components/
│   │   │   │   │   ├── BillingForm.jsx
│   │   │   │   │   ├── BillingTable.jsx
│   │   │   │   │   └── BillingDetails.jsx
│   │   │   │   ├── hooks/
│   │   │   │   │   └── useBilling.js
│   │   │   │   ├── services/
│   │   │   │   │   └── billingService.js
│   │   │   │   └── styles/
│   │   │   │       └── billing.css
│   │   │   │
│   │   │   └── reports/
│   │   │       ├── components/
│   │   │       │   ├── ReportForm.jsx
│   │   │       │   ├── ReportTable.jsx
│   │   │       │   └── ReportDetails.jsx
│   │   │       ├── hooks/
│   │   │       │   └── useReport.js
│   │   │       ├── services/
│   │   │       │   └── reportService.js
│   │   │       └── styles/
│   │   │           └── reports.css
│   │   │
│   │   ├── services/
│   │   │   ├── api.js
│   │   │   ├── authService.js
│   │   │   └── dashboardService.js
│   │   │
│   │   ├── hooks/
│   │   │   ├── useAuth.js
│   │   │   ├── useDebounce.js
│   │   │   └── usePagination.js
│   │   │
│   │   ├── context/
│   │   │   ├── AuthContext.jsx
│   │   │   └── NotificationContext.jsx
│   │   │
│   │   ├── utils/
│   │   │   ├── constants.js
│   │   │   ├── helpers.js
│   │   │   ├── formatters.js
│   │   │   └── validators.js
│   │   │
│   │   └── config/
│   │       └── config.js
│   │
│   ├── .env
│   ├── .env.example
│   ├── package.json
│   └── vite.config.js
│
├── backend/
│   │
│   ├── src/
│   │   │
│   │   ├── server.js
│   │   ├── app.js
│   │   │
│   │   ├── config/
│   │   │   ├── database.js
│   │   │   ├── config.js
│   │   │   └── cors.js
│   │   │
│   │   ├── routes/
│   │   │   ├── index.js
│   │   │   ├── auth.routes.js
│   │   │   ├── dashboard.routes.js
│   │   │   ├── patients.routes.js
│   │   │   ├── doctors.routes.js
│   │   │   ├── appointments.routes.js
│   │   │   ├── medicalRecords.routes.js
│   │   │   ├── prescriptions.routes.js
│   │   │   ├── pharmacy.routes.js
│   │   │   ├── inventory.routes.js
│   │   │   ├── laboratory.routes.js
│   │   │   ├── billing.routes.js
│   │   │   ├── payments.routes.js
│   │   │   ├── reports.routes.js
│   │   │   ├── users.routes.js
│   │   │   └── settings.routes.js
│   │   │
│   │   ├── controllers/
│   │   │   ├── AuthController.js
│   │   │   ├── DashboardController.js
│   │   │   ├── PatientController.js
│   │   │   ├── DoctorController.js
│   │   │   ├── AppointmentController.js
│   │   │   ├── MedicalRecordController.js
│   │   │   ├── PrescriptionController.js
│   │   │   ├── PharmacyController.js
│   │   │   ├── InventoryController.js
│   │   │   ├── LaboratoryController.js
│   │   │   ├── BillingController.js
│   │   │   ├── PaymentController.js
│   │   │   ├── ReportController.js
│   │   │   ├── UserController.js
│   │   │   └── SettingController.js
│   │   │
│   │   ├── services/
│   │   │   ├── AuthService.js
│   │   │   ├── PatientService.js
│   │   │   ├── DoctorService.js
│   │   │   ├── AppointmentService.js
│   │   │   ├── MedicalRecordService.js
│   │   │   ├── PrescriptionService.js
│   │   │   ├── PharmacyService.js
│   │   │   ├── InventoryService.js
│   │   │   ├── LaboratoryService.js
│   │   │   ├── BillingService.js
│   │   │   ├── PaymentService.js
│   │   │   └── ReportService.js
│   │   │
│   │   ├── models/
│   │   │   ├── index.js
│   │   │   ├── User.js
│   │   │   ├── Patient.js
│   │   │   ├── Doctor.js
│   │   │   ├── Appointment.js
│   │   │   ├── MedicalRecord.js
│   │   │   ├── Prescription.js
│   │   │   ├── Pharmacy.js
│   │   │   ├── Inventory.js
│   │   │   ├── Laboratory.js
│   │   │   ├── Billing.js
│   │   │   ├── Payment.js
│   │   │   └── Setting.js
│   │   │
│   │   ├── middleware/
│   │   │   ├── auth.middleware.js
│   │   │   ├── role.middleware.js
│   │   │   ├── validate.middleware.js
│   │   │   ├── error.middleware.js
│   │   │   ├── rateLimit.middleware.js
│   │   │   └── notFound.middleware.js
│   │   │
│   │   ├── validators/
│   │   │   ├── auth.validator.js
│   │   │   ├── patient.validator.js
│   │   │   ├── doctor.validator.js
│   │   │   ├── appointment.validator.js
│   │   │   └── prescription.validator.js
│   │   │
│   │   ├── helpers/
│   │   │   ├── ApiResponse.js
│   │   │   ├── ApiError.js
│   │   │   ├── asyncHandler.js
│   │   │   ├── pagination.js
│   │   │   └── logger.js
│   │   │
│   │   ├── utils/
│   │   │   ├── password.js
│   │   │   ├── token.js
│   │   │   ├── date.js
│   │   │   └── constants.js
│   │   │
│   │   └── database/
│   │       ├── migrations/
│   │       ├── seeders/
│   │       └── schema.sql
│   │
│   ├── tests/
│   │   ├── unit/
│   │   ├── integration/
│   │   └── api/
│   │
│   ├── logs/
│   ├── .env
│   ├── .env.example
│   ├── .gitignore
│   └── package.json