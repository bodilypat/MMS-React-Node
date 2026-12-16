                         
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
│
└── src/
    │
    ├── config/
    │   └── database.js
    │
    ├── models/
    │   ├── BaseModel.js
    │   │
    │   ├── User.js
    │   ├── Patient.js
    │   ├── Doctor.js
    │   ├── Appointment.js
    │   ├── MedicalRecord.js
    │   ├── Prescription.js
    │   ├── Medicine.js
    │   ├── Invoice.js
    │   ├── Payment.js
    │   └── LaboratoryResult.js
    │
    ├── repositories/
    │   ├── BaseRepository.js
    │   │
    │   ├── UserRepository.js
    │   ├── PatientRepository.js
    │   ├── DoctorRepository.js
    │   ├── AppointmentRepository.js
    │   ├── MedicalRecordRepository.js
    │   ├── PrescriptionRepository.js
    │   ├── MedicineRepository.js
    │   ├── InvoiceRepository.js
    │   ├── PaymentRepository.js
    │   └── LaboratoryRepository.js
    │
    ├── services/
    ├── controllers/
    ├── routes/
    ├── middleware/
    ├── validators/
    └── helpers/

    
backend/
└── src/
    ├── models/
    │   ├── BaseModel.js
    │   │
    │   ├── User.js
    │   ├── Patient.js
    │   ├── Doctor.js
    │   ├── Appointment.js
    │   ├── MedicalRecord.js
    │   ├── Prescription.js
    │   ├── Medicine.js
    │   ├── Pharmacy.js
    │   ├── Inventory.js
    │   ├── LaboratoryTest.js
    │   ├── LaboratoryOrder.js
    │   ├── LaboratoryResult.js
    │   ├── Invoice.js
    │   ├── Payment.js
    │   ├── Role.js
    │   ├── Permission.js
    │   └── AuditLog.js
    │
    ├── config/
    │   └── database.js
    │
    ├── controllers/
    ├── services/
    ├── routes/
    ├── middleware/
    ├── validators/
    └── helpers/

    