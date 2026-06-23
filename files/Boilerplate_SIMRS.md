# Boilerplate Setup — SIMRS (Sistem Informasi Manajemen Rumah Sakit)

> Stack: NestJS (Backend) · React + Vite (Frontend) · Flutter (Mobile) · PostgreSQL · Redis · Docker

---

## 📁 Struktur Folder Keseluruhan

```
simrs/
├── apps/
│   ├── backend/          # NestJS API
│   ├── web/              # React + Vite (staff portal)
│   ├── mobile/           # Flutter (dokter & perawat)
│   └── patient-portal/   # React PWA (portal pasien)
├── packages/
│   ├── shared-types/     # TypeScript interfaces & DTOs bersama
│   ├── fhir-client/      # FHIR R4 client untuk SatuSehat
│   └── ui-components/    # Shared UI components (shadcn-based)
├── infrastructure/
│   ├── docker/
│   ├── nginx/
│   └── k8s/              # Kubernetes manifests
├── docs/
│   ├── PRD_SIMRS.md
│   ├── ERD_SIMRS.md
│   └── api-spec/         # OpenAPI YAML files
├── docker-compose.yml
├── docker-compose.prod.yml
└── README.md
```

---

## 🔧 Backend: NestJS

### Struktur Folder

```
apps/backend/
├── src/
│   ├── main.ts
│   ├── app.module.ts
│   │
│   ├── modules/
│   │   ├── auth/                 # Auth & JWT
│   │   │   ├── auth.module.ts
│   │   │   ├── auth.service.ts
│   │   │   ├── auth.controller.ts
│   │   │   ├── strategies/
│   │   │   │   ├── jwt.strategy.ts
│   │   │   │   └── local.strategy.ts
│   │   │   └── guards/
│   │   │       ├── jwt-auth.guard.ts
│   │   │       └── roles.guard.ts
│   │   │
│   │   ├── patients/             # M-01: Registrasi & Pasien
│   │   │   ├── patients.module.ts
│   │   │   ├── patients.controller.ts
│   │   │   ├── patients.service.ts
│   │   │   ├── entities/patient.entity.ts
│   │   │   └── dto/
│   │   │       ├── create-patient.dto.ts
│   │   │       └── update-patient.dto.ts
│   │   │
│   │   ├── queues/               # M-01: Antrian
│   │   │   └── ...
│   │   │
│   │   ├── encounters/           # M-02: RME (inti)
│   │   │   ├── encounters.module.ts
│   │   │   ├── encounters.controller.ts
│   │   │   ├── encounters.service.ts
│   │   │   ├── entities/
│   │   │   │   ├── encounter.entity.ts
│   │   │   │   ├── medical-record.entity.ts
│   │   │   │   ├── diagnosis.entity.ts
│   │   │   │   ├── vital-sign.entity.ts
│   │   │   │   └── allergy.entity.ts
│   │   │   └── dto/
│   │   │
│   │   ├── appointments/         # M-03: Jadwal & Rawat Jalan
│   │   │   └── ...
│   │   │
│   │   ├── inpatient/            # M-04: Rawat Inap
│   │   │   ├── entities/
│   │   │   │   ├── ward.entity.ts
│   │   │   │   ├── bed.entity.ts
│   │   │   │   └── admission.entity.ts
│   │   │   └── ...
│   │   │
│   │   ├── emergency/            # M-05: IGD
│   │   │   └── ...
│   │   │
│   │   ├── pharmacy/             # M-06: Farmasi
│   │   │   ├── entities/
│   │   │   │   ├── medication.entity.ts
│   │   │   │   ├── drug-stock.entity.ts
│   │   │   │   ├── prescription.entity.ts
│   │   │   │   └── prescription-item.entity.ts
│   │   │   └── ...
│   │   │
│   │   ├── laboratory/           # M-07: Laboratorium
│   │   │   └── ...
│   │   │
│   │   ├── radiology/            # M-08: Radiologi
│   │   │   └── ...
│   │   │
│   │   ├── billing/              # M-09: Billing & Keuangan
│   │   │   ├── entities/
│   │   │   │   ├── invoice.entity.ts
│   │   │   │   ├── invoice-item.entity.ts
│   │   │   │   └── payment.entity.ts
│   │   │   └── ...
│   │   │
│   │   ├── bpjs/                 # M-10: BPJS Integration
│   │   │   ├── bpjs.module.ts
│   │   │   ├── bpjs.service.ts
│   │   │   ├── vclaim.client.ts  # SOAP client untuk Vclaim
│   │   │   └── entities/
│   │   │       ├── bpjs-member.entity.ts
│   │   │       ├── sep-document.entity.ts
│   │   │       └── bpjs-claim.entity.ts
│   │   │
│   │   ├── inventory/            # M-11: Inventaris
│   │   │   └── ...
│   │   │
│   │   └── reports/              # M-12: Laporan
│   │       └── ...
│   │
│   ├── integrations/
│   │   ├── satusehat/            # SatuSehat FHIR R4
│   │   │   ├── satusehat.module.ts
│   │   │   ├── satusehat.client.ts
│   │   │   ├── fhir-mapper.service.ts
│   │   │   └── resources/
│   │   │       ├── patient.fhir.ts
│   │   │       ├── encounter.fhir.ts
│   │   │       ├── observation.fhir.ts
│   │   │       └── condition.fhir.ts
│   │   │
│   │   ├── dukcapil/             # Verifikasi NIK
│   │   │   └── dukcapil.client.ts
│   │   │
│   │   └── notification/         # WA / SMS / Email
│   │       ├── notification.module.ts
│   │       └── providers/
│   │           ├── whatsapp.provider.ts
│   │           └── sms.provider.ts
│   │
│   ├── common/
│   │   ├── decorators/
│   │   │   ├── roles.decorator.ts
│   │   │   └── current-user.decorator.ts
│   │   ├── interceptors/
│   │   │   ├── audit-log.interceptor.ts
│   │   │   └── transform.interceptor.ts
│   │   ├── filters/
│   │   │   └── http-exception.filter.ts
│   │   ├── pipes/
│   │   │   └── validation.pipe.ts
│   │   └── enums/
│   │       ├── role.enum.ts
│   │       └── status.enum.ts
│   │
│   └── database/
│       ├── database.module.ts
│       ├── migrations/
│       └── seeds/
│
├── test/
├── .env.example
├── nest-cli.json
├── package.json
└── tsconfig.json
```

### `package.json` (backend)

```json
{
  "name": "simrs-backend",
  "version": "1.0.0",
  "scripts": {
    "start": "nest start",
    "start:dev": "nest start --watch",
    "start:prod": "node dist/main",
    "build": "nest build",
    "test": "jest",
    "migration:run": "typeorm migration:run -d src/database/data-source.ts",
    "migration:generate": "typeorm migration:generate -d src/database/data-source.ts",
    "seed": "ts-node src/database/seeds/index.ts"
  },
  "dependencies": {
    "@nestjs/common": "^10.0.0",
    "@nestjs/core": "^10.0.0",
    "@nestjs/platform-express": "^10.0.0",
    "@nestjs/jwt": "^10.0.0",
    "@nestjs/passport": "^10.0.0",
    "@nestjs/typeorm": "^10.0.0",
    "@nestjs/cache-manager": "^2.0.0",
    "@nestjs/websockets": "^10.0.0",
    "@nestjs/platform-socket.io": "^10.0.0",
    "@nestjs/bull": "^10.0.0",
    "typeorm": "^0.3.0",
    "pg": "^8.11.0",
    "redis": "^4.6.0",
    "cache-manager-redis-store": "^3.0.0",
    "passport": "^0.7.0",
    "passport-jwt": "^4.0.0",
    "passport-local": "^1.0.0",
    "bcryptjs": "^2.4.3",
    "class-validator": "^0.14.0",
    "class-transformer": "^0.5.1",
    "uuid": "^9.0.0",
    "dayjs": "^1.11.0",
    "axios": "^1.6.0",
    "bull": "^4.12.0",
    "nodemailer": "^6.9.0",
    "pdfmake": "^0.2.9",
    "exceljs": "^4.4.0",
    "soap": "^1.0.0"
  },
  "devDependencies": {
    "@nestjs/cli": "^10.0.0",
    "@types/node": "^20.0.0",
    "typescript": "^5.0.0",
    "jest": "^29.0.0"
  }
}
```

### `.env.example` (backend)

```env
# App
NODE_ENV=development
PORT=3001
APP_SECRET=your-super-secret-key-min-32-chars

# Database
DB_HOST=localhost
DB_PORT=5432
DB_NAME=simrs_db
DB_USER=simrs_user
DB_PASSWORD=simrs_pass
DB_SSL=false

# Redis
REDIS_HOST=localhost
REDIS_PORT=6379
REDIS_PASSWORD=

# JWT
JWT_SECRET=your-jwt-secret
JWT_EXPIRES_IN=8h
JWT_REFRESH_EXPIRES_IN=7d

# SatuSehat
SATUSEHAT_AUTH_URL=https://api-satusehat.kemkes.go.id/oauth2/v1
SATUSEHAT_BASE_URL=https://api-satusehat.kemkes.go.id/fhir-r4/v1
SATUSEHAT_CLIENT_ID=your_client_id
SATUSEHAT_CLIENT_SECRET=your_client_secret
SATUSEHAT_ORGANIZATION_ID=your_org_id

# BPJS Vclaim
BPJS_VCLAIM_URL=https://apijkn.bpjs-kesehatan.go.id/vclaim-rest
BPJS_CONS_ID=your_cons_id
BPJS_SECRET_KEY=your_secret_key
BPJS_USER_KEY=your_user_key

# Dukcapil
DUKCAPIL_API_URL=https://api.dukcapil.kemendagri.go.id
DUKCAPIL_API_KEY=your_dukcapil_key

# WhatsApp Gateway (e.g. Fonnte / WA Cloud API)
WA_API_URL=https://api.fonnte.com
WA_TOKEN=your_wa_token

# Object Storage (MinIO or S3)
STORAGE_ENDPOINT=http://localhost:9000
STORAGE_ACCESS_KEY=minioadmin
STORAGE_SECRET_KEY=minioadmin
STORAGE_BUCKET=simrs-files

# PACS / DICOM
ORTHANC_URL=http://localhost:8042
ORTHANC_USER=orthanc
ORTHANC_PASS=orthanc

# Notification
MAIL_HOST=smtp.gmail.com
MAIL_PORT=587
MAIL_USER=noreply@rs-anda.co.id
MAIL_PASS=your-mail-pass
```

---

## ⚛️ Frontend: React + Vite

### Struktur Folder

```
apps/web/
├── public/
├── src/
│   ├── main.tsx
│   ├── App.tsx
│   ├── vite-env.d.ts
│   │
│   ├── pages/                    # Route-level pages
│   │   ├── auth/
│   │   │   ├── LoginPage.tsx
│   │   │   └── ForgotPasswordPage.tsx
│   │   ├── registration/
│   │   │   ├── RegistrationPage.tsx
│   │   │   └── QueueDisplayPage.tsx
│   │   ├── outpatient/
│   │   │   ├── OutpatientPage.tsx
│   │   │   ├── EMRPage.tsx
│   │   │   └── SOAPNotesPage.tsx
│   │   ├── inpatient/
│   │   │   ├── BedManagementPage.tsx
│   │   │   └── AdmissionPage.tsx
│   │   ├── emergency/
│   │   │   └── IGDPage.tsx
│   │   ├── pharmacy/
│   │   │   ├── PrescriptionQueuePage.tsx
│   │   │   └── StockManagementPage.tsx
│   │   ├── laboratory/
│   │   │   └── LabOrderPage.tsx
│   │   ├── radiology/
│   │   │   └── RadiologyPage.tsx
│   │   ├── billing/
│   │   │   ├── InvoicePage.tsx
│   │   │   └── CashierPage.tsx
│   │   ├── bpjs/
│   │   │   ├── SEPPage.tsx
│   │   │   └── ClaimPage.tsx
│   │   ├── inventory/
│   │   │   └── StockPage.tsx
│   │   └── reports/
│   │       └── DashboardPage.tsx
│   │
│   ├── components/
│   │   ├── ui/                   # Base components (shadcn/ui)
│   │   ├── layout/
│   │   │   ├── AppShell.tsx
│   │   │   ├── Sidebar.tsx
│   │   │   └── TopBar.tsx
│   │   ├── forms/
│   │   │   ├── PatientForm.tsx
│   │   │   ├── SOAPForm.tsx
│   │   │   ├── PrescriptionForm.tsx
│   │   │   └── VitalSignForm.tsx
│   │   ├── tables/
│   │   │   ├── PatientTable.tsx
│   │   │   └── QueueTable.tsx
│   │   └── shared/
│   │       ├── QueueCard.tsx
│   │       ├── BedMap.tsx
│   │       └── LabResultCard.tsx
│   │
│   ├── hooks/
│   │   ├── useAuth.ts
│   │   ├── useQueue.ts           # WebSocket queue hook
│   │   ├── usePatient.ts
│   │   └── useBPJS.ts
│   │
│   ├── stores/                   # Zustand stores
│   │   ├── auth.store.ts
│   │   ├── queue.store.ts
│   │   └── patient.store.ts
│   │
│   ├── services/                 # API calls
│   │   ├── api.client.ts         # Axios instance
│   │   ├── patient.service.ts
│   │   ├── encounter.service.ts
│   │   ├── bpjs.service.ts
│   │   └── billing.service.ts
│   │
│   ├── types/
│   │   ├── patient.types.ts
│   │   ├── encounter.types.ts
│   │   └── billing.types.ts
│   │
│   ├── utils/
│   │   ├── icd10.utils.ts
│   │   ├── date.utils.ts
│   │   └── currency.utils.ts
│   │
│   └── router/
│       ├── index.tsx             # TanStack Router
│       └── guards.tsx            # Route guards per role
│
├── .env.example
├── index.html
├── vite.config.ts
├── tailwind.config.ts
└── package.json
```

### `package.json` (frontend)

```json
{
  "name": "simrs-web",
  "dependencies": {
    "react": "^18.3.0",
    "react-dom": "^18.3.0",
    "@tanstack/react-router": "^1.0.0",
    "@tanstack/react-query": "^5.0.0",
    "zustand": "^4.5.0",
    "axios": "^1.6.0",
    "tailwindcss": "^3.4.0",
    "lucide-react": "^0.400.0",
    "recharts": "^2.12.0",
    "socket.io-client": "^4.7.0",
    "date-fns": "^3.6.0",
    "react-hook-form": "^7.52.0",
    "zod": "^3.23.0",
    "@hookform/resolvers": "^3.4.0",
    "react-to-print": "^2.15.0",
    "@react-pdf/renderer": "^3.4.0",
    "react-hot-toast": "^2.4.0"
  },
  "devDependencies": {
    "@vitejs/plugin-react": "^4.3.0",
    "vite": "^5.3.0",
    "typescript": "^5.5.0",
    "autoprefixer": "^10.4.0"
  }
}
```

---

## 🐳 Docker Compose

```yaml
# docker-compose.yml (development)
version: '3.9'

services:
  postgres:
    image: postgres:16-alpine
    restart: unless-stopped
    environment:
      POSTGRES_DB: simrs_db
      POSTGRES_USER: simrs_user
      POSTGRES_PASSWORD: simrs_pass
    ports:
      - "5432:5432"
    volumes:
      - postgres_data:/var/lib/postgresql/data
      - ./infrastructure/docker/postgres/init.sql:/docker-entrypoint-initdb.d/init.sql

  redis:
    image: redis:7-alpine
    restart: unless-stopped
    command: redis-server --appendonly yes
    ports:
      - "6379:6379"
    volumes:
      - redis_data:/data

  minio:
    image: minio/minio
    restart: unless-stopped
    command: server /data --console-address ":9001"
    environment:
      MINIO_ROOT_USER: minioadmin
      MINIO_ROOT_PASSWORD: minioadmin
    ports:
      - "9000:9000"
      - "9001:9001"
    volumes:
      - minio_data:/data

  orthanc:
    image: orthancteam/orthanc:latest
    restart: unless-stopped
    ports:
      - "8042:8042"
      - "4242:4242"
    volumes:
      - orthanc_data:/var/lib/orthanc/db

  backend:
    build:
      context: ./apps/backend
      dockerfile: Dockerfile.dev
    restart: unless-stopped
    ports:
      - "3001:3001"
    environment:
      - NODE_ENV=development
    env_file: ./apps/backend/.env
    depends_on:
      - postgres
      - redis
    volumes:
      - ./apps/backend/src:/app/src

  web:
    build:
      context: ./apps/web
      dockerfile: Dockerfile.dev
    restart: unless-stopped
    ports:
      - "5173:5173"
    depends_on:
      - backend
    volumes:
      - ./apps/web/src:/app/src

volumes:
  postgres_data:
  redis_data:
  minio_data:
  orthanc_data:
```

---

## 🗄️ Database Init Script

```sql
-- infrastructure/docker/postgres/init.sql

-- Extensions
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
CREATE EXTENSION IF NOT EXISTS "pg_trgm";   -- full-text search
CREATE EXTENSION IF NOT EXISTS "unaccent";  -- accent-insensitive search

-- Enum types
CREATE TYPE gender_type AS ENUM ('M', 'F');
CREATE TYPE encounter_type AS ENUM ('outpatient', 'inpatient', 'er');
CREATE TYPE encounter_status AS ENUM ('open', 'in_progress', 'closed', 'cancelled');
CREATE TYPE queue_status AS ENUM ('waiting', 'called', 'served', 'cancelled');
CREATE TYPE payer_type AS ENUM ('umum', 'bpjs', 'asuransi');
CREATE TYPE invoice_status AS ENUM ('draft', 'issued', 'partial', 'paid', 'cancelled');
CREATE TYPE payment_method AS ENUM ('cash', 'qris', 'transfer', 'insurance', 'credit');
CREATE TYPE bed_status AS ENUM ('available', 'occupied', 'cleaning', 'maintenance');
CREATE TYPE claim_status AS ENUM ('draft', 'submitted', 'approved', 'rejected', 'partial');
CREATE TYPE audit_action AS ENUM ('CREATE', 'READ', 'UPDATE', 'DELETE');

-- Trigger function for updated_at
CREATE OR REPLACE FUNCTION update_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ language 'plpgsql';

-- Core: users, roles, departments (dibuat dulu karena di-FK oleh tabel lain)
CREATE TABLE roles (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name VARCHAR(50) UNIQUE NOT NULL,
  description TEXT,
  created_at TIMESTAMP DEFAULT NOW()
);

CREATE TABLE departments (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name VARCHAR(100) NOT NULL,
  code VARCHAR(10) UNIQUE NOT NULL,
  created_at TIMESTAMP DEFAULT NOW()
);

CREATE TABLE users (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  employee_id VARCHAR(20) UNIQUE,
  name VARCHAR(100) NOT NULL,
  email VARCHAR(100) UNIQUE NOT NULL,
  password_hash TEXT NOT NULL,
  role_id UUID REFERENCES roles(id),
  department_id UUID REFERENCES departments(id),
  str_no VARCHAR(50),   -- Surat Tanda Registrasi dokter/perawat
  sip_no VARCHAR(50),   -- Surat Izin Praktek
  is_active BOOLEAN DEFAULT true,
  last_login_at TIMESTAMP,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);
CREATE TRIGGER users_updated_at BEFORE UPDATE ON users FOR EACH ROW EXECUTE FUNCTION update_updated_at();

-- Seed roles
INSERT INTO roles (name, description) VALUES
  ('superadmin', 'Super Administrator'),
  ('admin', 'Admin & Front Office'),
  ('doctor', 'Dokter'),
  ('nurse', 'Perawat / Bidan'),
  ('pharmacist', 'Apoteker'),
  ('lab_technician', 'Analis Laboratorium'),
  ('radiographer', 'Radiografer'),
  ('cashier', 'Kasir'),
  ('manager', 'Manajemen RS');

-- Seed departments
INSERT INTO departments (name, code) VALUES
  ('Instalasi Gawat Darurat', 'IGD'),
  ('Poli Umum', 'POLI-UM'),
  ('Poli Interna', 'POLI-IN'),
  ('Poli Jantung', 'POLI-JP'),
  ('Farmasi / Apotek', 'FARM'),
  ('Laboratorium', 'LAB'),
  ('Radiologi', 'RAD'),
  ('Rawat Inap', 'RI'),
  ('Keuangan', 'KEU'),
  ('IT & SIMRS', 'IT');
```

---

## 🔐 Key Interfaces (TypeScript Shared Types)

```typescript
// packages/shared-types/src/patient.types.ts
export interface Patient {
  id: string;
  nik: string;
  medicalRecordNo: string;
  name: string;
  dob: string; // ISO date
  gender: 'M' | 'F';
  address: string;
  phone: string;
  bloodType?: string;
  insuranceType?: 'bpjs' | 'umum' | 'asuransi';
  createdAt: string;
}

export interface Encounter {
  id: string;
  patientId: string;
  doctorId: string;
  polyId: string;
  type: 'outpatient' | 'inpatient' | 'er';
  visitDate: string;
  chiefComplaint: string;
  status: 'open' | 'in_progress' | 'closed' | 'cancelled';
  createdAt: string;
}

export interface MedicalRecord {
  id: string;
  encounterId: string;
  soapSubjective: string;
  soapObjective: string;
  soapAssessment: string;
  soapPlan: string;
  createdAt: string;
}

export interface Diagnosis {
  id: string;
  encounterId: string;
  icd10Code: string;
  description: string;
  type: 'primary' | 'secondary';
  isActive: boolean;
}

export interface Invoice {
  id: string;
  patientId: string;
  encounterId: string;
  invoiceNo: string;
  payerType: 'umum' | 'bpjs' | 'asuransi';
  totalAmount: number;
  discountAmount: number;
  netAmount: number;
  paidAmount: number;
  status: 'draft' | 'issued' | 'partial' | 'paid' | 'cancelled';
  items: InvoiceItem[];
  createdAt: string;
}

export interface InvoiceItem {
  id: string;
  invoiceId: string;
  itemType: 'tindakan' | 'obat' | 'kamar' | 'lab' | 'radiologi' | 'admin';
  description: string;
  quantity: number;
  unitPrice: number;
  discount: number;
  total: number;
}

// SatuSehat FHIR types
export interface FHIRPatientBundle {
  resourceType: 'Bundle';
  type: 'transaction';
  entry: FHIREntry[];
}

export interface FHIREntry {
  fullUrl: string;
  resource: FHIRPatient | FHIREncounter | FHIRObservation | FHIRCondition;
  request: { method: 'PUT' | 'POST'; url: string };
}
```

---

## 🚀 Quick Start

```bash
# 1. Clone & install
git clone https://github.com/your-org/simrs.git
cd simrs
npm install -g pnpm
pnpm install

# 2. Start infrastructure
docker-compose up -d postgres redis minio orthanc

# 3. Setup database
cd apps/backend
cp .env.example .env          # isi nilai sesuai environment
pnpm run migration:run        # jalankan semua migrations
pnpm run seed                 # isi data awal (roles, departments, admin user)

# 4. Start backend
pnpm run start:dev            # http://localhost:3001
# Swagger docs: http://localhost:3001/api

# 5. Start frontend (terminal baru)
cd apps/web
cp .env.example .env
pnpm run dev                  # http://localhost:5173

# Default admin credentials (development only):
# Email: admin@simrs.local
# Password: Admin@123!
```

---

## 🔗 API Endpoints Utama

```
POST   /auth/login                      # Login
POST   /auth/refresh                    # Refresh token

GET    /patients                        # List pasien
POST   /patients                        # Daftar pasien baru
GET    /patients/:id                    # Detail pasien + riwayat
PUT    /patients/:id                    # Update data pasien
GET    /patients/search?q=NIK|nama      # Cari pasien

POST   /queues                          # Ambil nomor antrian
GET    /queues/today/:polyId            # Daftar antrian hari ini
PUT    /queues/:id/call                 # Panggil nomor antrian

POST   /encounters                      # Buat encounter baru
GET    /encounters/:id                  # Detail encounter + RME
PUT    /encounters/:id/emr              # Update SOAP notes
POST   /encounters/:id/diagnoses        # Tambah diagnosis ICD-10
GET    /encounters/:id/lab-results      # Hasil lab per encounter

POST   /prescriptions                   # Buat e-resep
PUT    /prescriptions/:id/dispense      # Dispensing apotek

POST   /invoices/generate/:encounterId  # Generate invoice otomatis
POST   /invoices/:id/pay               # Proses pembayaran

POST   /bpjs/sep                        # Generate SEP
GET    /bpjs/eligibility/:bpjsNo       # Cek eligibilitas
POST   /bpjs/claims                     # Submit klaim

GET    /reports/dashboard              # KPI dashboard data
GET    /reports/daily-census           # Sensus harian rawat inap
GET    /reports/sirs                   # Data laporan SIRS Kemenkes

WS     /queue-gateway                  # WebSocket antrian real-time
WS     /bed-gateway                    # WebSocket bed management
```

---

## 📋 Checklist Pre-Go-Live

```
□ SSL/TLS certificate terpasang
□ Database backup harian aktif & tested restore
□ SatuSehat staging environment tested (send + receive FHIR)
□ BPJS Vclaim bridging tested (SEP, eligibilitas, klaim)
□ Load testing (min 200 concurrent users tanpa degradasi)
□ Penetration testing dilakukan
□ Training staf semua role selesai
□ Laporan SIRS pertama berhasil dikirim
□ Audit log aktif & dapat diakses oleh manajemen
□ Rollback plan terdokumentasi
□ SLA monitoring (uptime, response time) aktif
□ Data pasien lama telah dimigasi & divalidasi
```

---

*Dokumen ini merupakan living guide. Update seiring perkembangan proyek.*
*Versi: 1.0 | Juni 2026 | SIMRS Portfolio Project*
