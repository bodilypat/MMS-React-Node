                         
                         React Frontend 
                   HTML- CSS - JavaScript - Fetch API / Axios
                              │
                              ▼
                        Express Routes 
                    API endpoint - middleware - validation
                              │
                              ▼
                         Controllers
            Receive request - return HTTP response
                              │
                              ▼
                         Service Layer
                           Business Logic 
            Rules - calculations - transactions - workflows
                              │
                              ▼
                    SQL queries - prepared statements - MySQL
                              │
                              ▼
                        MySQL  Database 
         Patient - Doctors - Appointments - Medical Records


backend/
└── src/
    ├── services/
    │   ├── BaseService.js
    │   │
    │   ├── AuthService.js
    │   ├── UserService.js
    │   ├── PatientService.js
    │   ├── DoctorService.js
    │   ├── AppointmentService.js
    │   ├── MedicalRecordService.js
    │   ├── PrescriptionService.js
    │   ├── PharmacyService.js
    │   ├── InventoryService.js
    │   ├── LaboratoryService.js
    │   ├── BillingService.js
    │   ├── PaymentService.js
    │   ├── ReportService.js
    │   └── DashboardService.js
    │
    ├── controllers/
    ├── models/
    ├── routes/
    ├── middleware/
    ├── validators/
    ├── helpers/
    └── config/