import { useState } from "react";

const ERD = {
  "Pasien & Registrasi": {
    color:"#0F6E56", icon:"ti-user-plus",
    tables:[
      { name:"patients", note:"Master data pasien",
        fields:[
          {n:"id",t:"UUID",pk:true},{n:"nik",t:"CHAR(16)",uq:true,nn:true},
          {n:"medical_record_no",t:"VARCHAR(20)",uq:true},{n:"name",t:"VARCHAR(100)",nn:true},
          {n:"dob",t:"DATE",nn:true},{n:"gender",t:"ENUM(M,F)",nn:true},
          {n:"address",t:"TEXT"},{n:"phone",t:"VARCHAR(20)"},{n:"blood_type",t:"VARCHAR(5)"},
          {n:"insurance_type",t:"ENUM(bpjs,umum,asuransi)"},{n:"photo_url",t:"TEXT"},
          {n:"created_at",t:"TIMESTAMP"},
        ]},
      { name:"polyclinics", note:"Data poliklinik",
        fields:[
          {n:"id",t:"UUID",pk:true},{n:"code",t:"VARCHAR(10)",uq:true},
          {n:"name",t:"VARCHAR(100)",nn:true},{n:"floor",t:"SMALLINT"},
          {n:"is_active",t:"BOOLEAN"},{n:"created_at",t:"TIMESTAMP"},
        ]},
      { name:"queues", note:"Antrian harian",
        fields:[
          {n:"id",t:"UUID",pk:true},{n:"patient_id",t:"UUID",fk:"patients.id"},
          {n:"poly_id",t:"UUID",fk:"polyclinics.id"},{n:"date",t:"DATE",nn:true},
          {n:"queue_number",t:"SMALLINT"},{n:"type",t:"ENUM(bpjs,umum,asuransi)"},
          {n:"status",t:"ENUM(waiting,called,served,cancelled)"},
          {n:"called_at",t:"TIMESTAMP"},{n:"served_at",t:"TIMESTAMP"},
        ]},
      { name:"appointments", note:"Booking janji temu",
        fields:[
          {n:"id",t:"UUID",pk:true},{n:"patient_id",t:"UUID",fk:"patients.id"},
          {n:"doctor_id",t:"UUID",fk:"users.id"},{n:"poly_id",t:"UUID",fk:"polyclinics.id"},
          {n:"scheduled_at",t:"TIMESTAMP",nn:true},{n:"source",t:"ENUM(online,phone,walkin)"},
          {n:"status",t:"ENUM(scheduled,confirmed,done,cancelled)"},{n:"notes",t:"TEXT"},
        ]},
    ]
  },
  "RME & Klinis": {
    color:"#185FA5", icon:"ti-notes-medical",
    tables:[
      { name:"encounters", note:"Episode kunjungan (inti sistem)",
        fields:[
          {n:"id",t:"UUID",pk:true},{n:"patient_id",t:"UUID",fk:"patients.id",nn:true},
          {n:"doctor_id",t:"UUID",fk:"users.id"},{n:"poly_id",t:"UUID",fk:"polyclinics.id"},
          {n:"type",t:"ENUM(outpatient,inpatient,er)",nn:true},
          {n:"visit_date",t:"DATE",nn:true},{n:"chief_complaint",t:"TEXT"},
          {n:"status",t:"ENUM(open,in_progress,closed,cancelled)"},{n:"created_at",t:"TIMESTAMP"},
        ]},
      { name:"medical_records", note:"SOAP notes per kunjungan",
        fields:[
          {n:"id",t:"UUID",pk:true},{n:"encounter_id",t:"UUID",fk:"encounters.id",uq:true},
          {n:"soap_subjective",t:"TEXT"},{n:"soap_objective",t:"TEXT"},
          {n:"soap_assessment",t:"TEXT"},{n:"soap_plan",t:"TEXT"},
          {n:"created_at",t:"TIMESTAMP"},
        ]},
      { name:"diagnoses", note:"Diagnosis ICD-10 per kunjungan",
        fields:[
          {n:"id",t:"UUID",pk:true},{n:"encounter_id",t:"UUID",fk:"encounters.id"},
          {n:"icd10_code",t:"VARCHAR(10)",nn:true},{n:"description",t:"VARCHAR(200)"},
          {n:"type",t:"ENUM(primary,secondary)"},{n:"is_active",t:"BOOLEAN"},
        ]},
      { name:"vital_signs", note:"Tanda vital pasien",
        fields:[
          {n:"id",t:"UUID",pk:true},{n:"encounter_id",t:"UUID",fk:"encounters.id"},
          {n:"bp_systolic",t:"SMALLINT"},{n:"bp_diastolic",t:"SMALLINT"},
          {n:"heart_rate",t:"SMALLINT"},{n:"temperature",t:"DECIMAL(4,1)"},
          {n:"spo2",t:"SMALLINT"},{n:"weight_kg",t:"DECIMAL(5,2)"},
          {n:"height_cm",t:"DECIMAL(5,2)"},{n:"measured_at",t:"TIMESTAMP"},
        ]},
      { name:"allergies", note:"Riwayat alergi pasien",
        fields:[
          {n:"id",t:"UUID",pk:true},{n:"patient_id",t:"UUID",fk:"patients.id"},
          {n:"allergen",t:"VARCHAR(100)",nn:true},{n:"reaction",t:"TEXT"},
          {n:"severity",t:"ENUM(mild,moderate,severe)"},{n:"is_active",t:"BOOLEAN"},
        ]},
      { name:"cppt_notes", note:"Catatan perkembangan terintegrasi",
        fields:[
          {n:"id",t:"UUID",pk:true},{n:"encounter_id",t:"UUID",fk:"encounters.id"},
          {n:"author_id",t:"UUID",fk:"users.id"},{n:"role",t:"VARCHAR(50)"},
          {n:"note_type",t:"ENUM(S,O,A,P,I,E)"},{n:"content",t:"TEXT"},
          {n:"timestamp",t:"TIMESTAMP"},
        ]},
    ]
  },
  "Rawat Jalan": {
    color:"#534AB7", icon:"ti-stethoscope",
    tables:[
      { name:"doctor_schedules", note:"Jadwal praktik dokter",
        fields:[
          {n:"id",t:"UUID",pk:true},{n:"doctor_id",t:"UUID",fk:"users.id"},
          {n:"poly_id",t:"UUID",fk:"polyclinics.id"},{n:"day_of_week",t:"SMALLINT"},
          {n:"start_time",t:"TIME"},{n:"end_time",t:"TIME"},
          {n:"max_patients",t:"SMALLINT"},{n:"is_active",t:"BOOLEAN"},
        ]},
      { name:"referrals", note:"Surat rujukan",
        fields:[
          {n:"id",t:"UUID",pk:true},{n:"encounter_id",t:"UUID",fk:"encounters.id"},
          {n:"from_poly_id",t:"UUID",fk:"polyclinics.id"},
          {n:"to_poly_id",t:"UUID",fk:"polyclinics.id"},
          {n:"external_facility",t:"VARCHAR(200)"},{n:"reason",t:"TEXT"},
          {n:"urgency",t:"ENUM(routine,urgent,emergency)"},{n:"status",t:"VARCHAR(20)"},
          {n:"created_at",t:"TIMESTAMP"},
        ]},
    ]
  },
  "Rawat Inap": {
    color:"#BA7517", icon:"ti-bed",
    tables:[
      { name:"wards", note:"Data bangsal / ruang rawat",
        fields:[
          {n:"id",t:"UUID",pk:true},{n:"name",t:"VARCHAR(100)",nn:true},
          {n:"type",t:"ENUM(VIP,Kelas1,Kelas2,Kelas3,ICU,NICU)",nn:true},
          {n:"floor",t:"SMALLINT"},{n:"capacity",t:"SMALLINT"},
        ]},
      { name:"beds", note:"Data tempat tidur",
        fields:[
          {n:"id",t:"UUID",pk:true},{n:"ward_id",t:"UUID",fk:"wards.id"},
          {n:"bed_number",t:"VARCHAR(10)",nn:true},
          {n:"status",t:"ENUM(available,occupied,cleaning,maintenance)"},
          {n:"gender_restriction",t:"ENUM(male,female,any)"},
        ]},
      { name:"admissions", note:"Proses admisi rawat inap",
        fields:[
          {n:"id",t:"UUID",pk:true},{n:"patient_id",t:"UUID",fk:"patients.id"},
          {n:"encounter_id",t:"UUID",fk:"encounters.id",uq:true},
          {n:"bed_id",t:"UUID",fk:"beds.id"},{n:"doctor_id",t:"UUID",fk:"users.id"},
          {n:"admission_date",t:"TIMESTAMP",nn:true},{n:"discharge_date",t:"TIMESTAMP"},
          {n:"discharge_type",t:"ENUM(sembuh,rujuk,meninggal,APS)"},
          {n:"status",t:"ENUM(active,discharged)"},{n:"los_days",t:"SMALLINT"},
        ]},
      { name:"nursing_notes", note:"Catatan keperawatan harian",
        fields:[
          {n:"id",t:"UUID",pk:true},{n:"admission_id",t:"UUID",fk:"admissions.id"},
          {n:"nurse_id",t:"UUID",fk:"users.id"},{n:"note_type",t:"VARCHAR(50)"},
          {n:"content",t:"TEXT"},{n:"timestamp",t:"TIMESTAMP"},
        ]},
    ]
  },
  "IGD": {
    color:"#A32D2D", icon:"ti-ambulance",
    tables:[
      { name:"igd_visits", note:"Kunjungan IGD",
        fields:[
          {n:"id",t:"UUID",pk:true},{n:"patient_id",t:"UUID",fk:"patients.id"},
          {n:"arrival_time",t:"TIMESTAMP",nn:true},{n:"chief_complaint",t:"TEXT"},
          {n:"referral_from",t:"VARCHAR(100)"},{n:"transport_type",t:"ENUM(ambulance,private,walk)"},
          {n:"status",t:"ENUM(triage,treatment,observation,admitted,discharged,referred,death)"},
          {n:"encounter_id",t:"UUID",fk:"encounters.id"},{n:"created_at",t:"TIMESTAMP"},
        ]},
      { name:"triage_assessments", note:"Penilaian triase",
        fields:[
          {n:"id",t:"UUID",pk:true},{n:"igd_visit_id",t:"UUID",fk:"igd_visits.id"},
          {n:"nurse_id",t:"UUID",fk:"users.id"},{n:"triage_level",t:"SMALLINT"},
          {n:"triage_category",t:"ENUM(P1_merah,P2_kuning,P3_hijau,P4_hitam)"},
          {n:"bp",t:"VARCHAR(20)"},{n:"pulse",t:"SMALLINT"},
          {n:"spo2",t:"SMALLINT"},{n:"gcs",t:"SMALLINT"},{n:"assessed_at",t:"TIMESTAMP"},
        ]},
    ]
  },
  "Farmasi": {
    color:"#3B6D11", icon:"ti-pill",
    tables:[
      { name:"medications", note:"Master data obat",
        fields:[
          {n:"id",t:"UUID",pk:true},{n:"name",t:"VARCHAR(200)",nn:true},
          {n:"generic_name",t:"VARCHAR(200)"},{n:"category",t:"VARCHAR(100)"},
          {n:"form",t:"ENUM(tablet,capsule,syrup,injection,cream)"},{n:"strength",t:"VARCHAR(50)"},
          {n:"unit",t:"VARCHAR(20)"},{n:"min_stock",t:"INT"},
          {n:"sell_price",t:"DECIMAL(12,2)"},{n:"is_narcotics",t:"BOOLEAN"},{n:"is_active",t:"BOOLEAN"},
        ]},
      { name:"drug_stock", note:"Stok obat per batch",
        fields:[
          {n:"id",t:"UUID",pk:true},{n:"medication_id",t:"UUID",fk:"medications.id"},
          {n:"batch_no",t:"VARCHAR(50)",nn:true},{n:"quantity",t:"INT"},
          {n:"expiry_date",t:"DATE"},{n:"purchase_price",t:"DECIMAL(12,2)"},
          {n:"received_at",t:"TIMESTAMP"},
        ]},
      { name:"prescriptions", note:"Header e-resep",
        fields:[
          {n:"id",t:"UUID",pk:true},{n:"encounter_id",t:"UUID",fk:"encounters.id"},
          {n:"doctor_id",t:"UUID",fk:"users.id"},
          {n:"status",t:"ENUM(pending,dispensing,dispensed,cancelled)"},
          {n:"notes",t:"TEXT"},{n:"created_at",t:"TIMESTAMP"},
        ]},
      { name:"prescription_items", note:"Detail item resep",
        fields:[
          {n:"id",t:"UUID",pk:true},{n:"prescription_id",t:"UUID",fk:"prescriptions.id"},
          {n:"medication_id",t:"UUID",fk:"medications.id"},{n:"dosage",t:"VARCHAR(50)"},
          {n:"frequency",t:"VARCHAR(50)"},{n:"duration_days",t:"SMALLINT"},
          {n:"quantity",t:"INT"},{n:"instructions",t:"TEXT"},
        ]},
      { name:"drug_dispensing", note:"Proses dispensing obat",
        fields:[
          {n:"id",t:"UUID",pk:true},{n:"prescription_id",t:"UUID",fk:"prescriptions.id"},
          {n:"pharmacist_id",t:"UUID",fk:"users.id"},{n:"dispensed_at",t:"TIMESTAMP"},
          {n:"notes",t:"TEXT"},
        ]},
    ]
  },
  "Laboratorium": {
    color:"#0F6E56", icon:"ti-flask",
    tables:[
      { name:"lab_tests", note:"Master pemeriksaan lab",
        fields:[
          {n:"id",t:"UUID",pk:true},{n:"code",t:"VARCHAR(20)",uq:true},
          {n:"name",t:"VARCHAR(200)",nn:true},{n:"category",t:"VARCHAR(100)"},
          {n:"specimen_type",t:"VARCHAR(50)"},{n:"normal_range",t:"VARCHAR(100)"},
          {n:"unit",t:"VARCHAR(20)"},{n:"turnaround_hours",t:"SMALLINT"},
          {n:"price",t:"DECIMAL(12,2)"},
        ]},
      { name:"lab_orders", note:"Order pemeriksaan lab",
        fields:[
          {n:"id",t:"UUID",pk:true},{n:"encounter_id",t:"UUID",fk:"encounters.id"},
          {n:"doctor_id",t:"UUID",fk:"users.id"},{n:"priority",t:"ENUM(routine,urgent,stat)"},
          {n:"status",t:"ENUM(ordered,collected,processing,resulted,verified)"},
          {n:"ordered_at",t:"TIMESTAMP"},
        ]},
      { name:"lab_order_items", note:"Detail item order",
        fields:[
          {n:"id",t:"UUID",pk:true},{n:"lab_order_id",t:"UUID",fk:"lab_orders.id"},
          {n:"lab_test_id",t:"UUID",fk:"lab_tests.id"},
          {n:"status",t:"ENUM(pending,processing,resulted)"},
        ]},
      { name:"specimens", note:"Sampel laboratorium",
        fields:[
          {n:"id",t:"UUID",pk:true},{n:"lab_order_id",t:"UUID",fk:"lab_orders.id"},
          {n:"type",t:"VARCHAR(50)"},{n:"barcode",t:"VARCHAR(50)",uq:true},
          {n:"collected_by",t:"UUID",fk:"users.id"},{n:"collected_at",t:"TIMESTAMP"},
          {n:"received_at",t:"TIMESTAMP"},
        ]},
      { name:"lab_results", note:"Hasil pemeriksaan",
        fields:[
          {n:"id",t:"UUID",pk:true},{n:"lab_order_item_id",t:"UUID",fk:"lab_order_items.id",uq:true},
          {n:"value_numeric",t:"DECIMAL(10,4)"},{n:"value_text",t:"TEXT"},
          {n:"unit",t:"VARCHAR(20)"},{n:"flag",t:"ENUM(normal,high,low,critical_high,critical_low)"},
          {n:"verified_by",t:"UUID",fk:"users.id"},{n:"verified_at",t:"TIMESTAMP"},
        ]},
    ]
  },
  "Radiologi": {
    color:"#185FA5", icon:"ti-xray",
    tables:[
      { name:"radiology_orders", note:"Order pemeriksaan radiologi",
        fields:[
          {n:"id",t:"UUID",pk:true},{n:"encounter_id",t:"UUID",fk:"encounters.id"},
          {n:"doctor_id",t:"UUID",fk:"users.id"},
          {n:"modality",t:"ENUM(xray,ct,mri,usg,mammography)"},
          {n:"body_part",t:"VARCHAR(100)"},{n:"clinical_info",t:"TEXT"},
          {n:"priority",t:"ENUM(routine,urgent,stat)"},
          {n:"status",t:"ENUM(ordered,scheduled,performed,reported,verified)"},
          {n:"ordered_at",t:"TIMESTAMP"},
        ]},
      { name:"radiology_reports", note:"Laporan hasil radiologi",
        fields:[
          {n:"id",t:"UUID",pk:true},{n:"radiology_order_id",t:"UUID",fk:"radiology_orders.id",uq:true},
          {n:"radiologist_id",t:"UUID",fk:"users.id"},{n:"technique",t:"TEXT"},
          {n:"findings",t:"TEXT"},{n:"impression",t:"TEXT"},
          {n:"recommendation",t:"TEXT"},{n:"reported_at",t:"TIMESTAMP"},
        ]},
      { name:"dicom_studies", note:"File DICOM dari modalitas",
        fields:[
          {n:"id",t:"UUID",pk:true},{n:"radiology_order_id",t:"UUID",fk:"radiology_orders.id"},
          {n:"study_uid",t:"VARCHAR(200)",uq:true},{n:"modality_code",t:"VARCHAR(10)"},
          {n:"study_date",t:"DATE"},{n:"num_series",t:"SMALLINT"},
          {n:"num_instances",t:"SMALLINT"},{n:"pacs_url",t:"TEXT"},
        ]},
    ]
  },
  "Billing & Keuangan": {
    color:"#BA7517", icon:"ti-receipt",
    tables:[
      { name:"invoices", note:"Tagihan / billing pasien",
        fields:[
          {n:"id",t:"UUID",pk:true},{n:"patient_id",t:"UUID",fk:"patients.id"},
          {n:"encounter_id",t:"UUID",fk:"encounters.id"},{n:"invoice_no",t:"VARCHAR(30)",uq:true},
          {n:"payer_type",t:"ENUM(umum,bpjs,asuransi)"},{n:"total_amount",t:"DECIMAL(14,2)"},
          {n:"discount_amount",t:"DECIMAL(14,2)"},{n:"net_amount",t:"DECIMAL(14,2)"},
          {n:"paid_amount",t:"DECIMAL(14,2)"},{n:"status",t:"ENUM(draft,issued,partial,paid,cancelled)"},
          {n:"due_date",t:"DATE"},{n:"created_at",t:"TIMESTAMP"},
        ]},
      { name:"invoice_items", note:"Rincian tagihan",
        fields:[
          {n:"id",t:"UUID",pk:true},{n:"invoice_id",t:"UUID",fk:"invoices.id"},
          {n:"item_type",t:"ENUM(tindakan,obat,kamar,lab,radiologi,admin)"},
          {n:"description",t:"VARCHAR(200)"},{n:"quantity",t:"DECIMAL(10,2)"},
          {n:"unit_price",t:"DECIMAL(12,2)"},{n:"discount",t:"DECIMAL(12,2)"},
          {n:"total",t:"DECIMAL(12,2)"},
        ]},
      { name:"payments", note:"Data pembayaran",
        fields:[
          {n:"id",t:"UUID",pk:true},{n:"invoice_id",t:"UUID",fk:"invoices.id"},
          {n:"cashier_id",t:"UUID",fk:"users.id"},{n:"amount",t:"DECIMAL(14,2)"},
          {n:"method",t:"ENUM(cash,qris,transfer,insurance,credit)"},
          {n:"reference_no",t:"VARCHAR(100)"},{n:"paid_at",t:"TIMESTAMP"},{n:"notes",t:"TEXT"},
        ]},
      { name:"price_lists", note:"Tarif layanan per penjamin",
        fields:[
          {n:"id",t:"UUID",pk:true},{n:"item_type",t:"VARCHAR(50)"},
          {n:"item_code",t:"VARCHAR(50)"},{n:"item_name",t:"VARCHAR(200)"},
          {n:"payer_type",t:"ENUM(umum,bpjs,asuransi)"},{n:"price",t:"DECIMAL(12,2)"},
          {n:"effective_date",t:"DATE"},
        ]},
    ]
  },
  "BPJS & Klaim": {
    color:"#534AB7", icon:"ti-building",
    tables:[
      { name:"bpjs_members", note:"Kepesertaan BPJS",
        fields:[
          {n:"id",t:"UUID",pk:true},{n:"patient_id",t:"UUID",fk:"patients.id",uq:true},
          {n:"bpjs_no",t:"CHAR(13)",uq:true,nn:true},{n:"class",t:"ENUM(1,2,3)"},
          {n:"status",t:"ENUM(active,inactive)"},{n:"valid_until",t:"DATE"},
          {n:"last_verified_at",t:"TIMESTAMP"},
        ]},
      { name:"sep_documents", note:"Surat Eligibilitas Peserta",
        fields:[
          {n:"id",t:"UUID",pk:true},{n:"encounter_id",t:"UUID",fk:"encounters.id"},
          {n:"bpjs_member_id",t:"UUID",fk:"bpjs_members.id"},
          {n:"sep_no",t:"VARCHAR(30)",uq:true},{n:"polyclinic_code",t:"VARCHAR(20)"},
          {n:"referral_no",t:"VARCHAR(30)"},{n:"diagnose_code",t:"VARCHAR(10)"},
          {n:"sep_type",t:"ENUM(rawat_jalan,rawat_inap)"},{n:"issued_at",t:"TIMESTAMP"},
        ]},
      { name:"bpjs_claims", note:"Pengajuan klaim BPJS",
        fields:[
          {n:"id",t:"UUID",pk:true},{n:"sep_id",t:"UUID",fk:"sep_documents.id"},
          {n:"cbg_code",t:"VARCHAR(20)"},{n:"cbg_name",t:"VARCHAR(200)"},
          {n:"tariff",t:"DECIMAL(14,2)"},{n:"submitted_amount",t:"DECIMAL(14,2)"},
          {n:"approved_amount",t:"DECIMAL(14,2)"},
          {n:"status",t:"ENUM(draft,submitted,approved,rejected,partial)"},
          {n:"submitted_at",t:"TIMESTAMP"},{n:"approved_at",t:"TIMESTAMP"},
          {n:"rejection_reason",t:"TEXT"},
        ]},
    ]
  },
  "Inventaris": {
    color:"#3B6D11", icon:"ti-package",
    tables:[
      { name:"inventory_items", note:"Master item inventaris",
        fields:[
          {n:"id",t:"UUID",pk:true},{n:"code",t:"VARCHAR(30)",uq:true},
          {n:"name",t:"VARCHAR(200)",nn:true},
          {n:"category",t:"ENUM(medical_consumable,medical_equipment,non_medical)"},
          {n:"unit",t:"VARCHAR(20)"},{n:"min_stock",t:"INT"},{n:"is_active",t:"BOOLEAN"},
        ]},
      { name:"warehouses", note:"Data gudang / depo",
        fields:[
          {n:"id",t:"UUID",pk:true},{n:"name",t:"VARCHAR(100)",nn:true},
          {n:"location",t:"VARCHAR(100)"},{n:"type",t:"ENUM(central,depo,pharmacy)"},
          {n:"manager_id",t:"UUID",fk:"users.id"},
        ]},
      { name:"stock_levels", note:"Stok per gudang (junction)",
        fields:[
          {n:"id",t:"UUID",pk:true},{n:"item_id",t:"UUID",fk:"inventory_items.id"},
          {n:"warehouse_id",t:"UUID",fk:"warehouses.id"},{n:"quantity",t:"DECIMAL(12,3)"},
          {n:"last_updated",t:"TIMESTAMP"},
        ]},
      { name:"suppliers", note:"Data supplier / vendor",
        fields:[
          {n:"id",t:"UUID",pk:true},{n:"name",t:"VARCHAR(200)",nn:true},
          {n:"contact_person",t:"VARCHAR(100)"},{n:"phone",t:"VARCHAR(20)"},
          {n:"email",t:"VARCHAR(100)"},{n:"npwp",t:"VARCHAR(30)"},
        ]},
      { name:"purchase_orders", note:"Purchase order ke supplier",
        fields:[
          {n:"id",t:"UUID",pk:true},{n:"supplier_id",t:"UUID",fk:"suppliers.id"},
          {n:"warehouse_id",t:"UUID",fk:"warehouses.id"},
          {n:"po_no",t:"VARCHAR(30)",uq:true},{n:"total_amount",t:"DECIMAL(14,2)"},
          {n:"status",t:"ENUM(draft,submitted,approved,received,cancelled)"},
          {n:"ordered_by",t:"UUID",fk:"users.id"},{n:"ordered_at",t:"TIMESTAMP"},
        ]},
      { name:"stock_movements", note:"Mutasi stok",
        fields:[
          {n:"id",t:"UUID",pk:true},{n:"item_id",t:"UUID",fk:"inventory_items.id"},
          {n:"warehouse_id",t:"UUID",fk:"warehouses.id"},
          {n:"type",t:"ENUM(in,out,transfer,adjustment)"},{n:"quantity",t:"DECIMAL(12,3)"},
          {n:"reference_type",t:"VARCHAR(50)"},{n:"reference_id",t:"UUID"},
          {n:"moved_by",t:"UUID",fk:"users.id"},{n:"moved_at",t:"TIMESTAMP"},
        ]},
    ]
  },
  "Sistem & Auth": {
    color:"#534AB7", icon:"ti-lock",
    tables:[
      { name:"users", note:"Pengguna sistem",
        fields:[
          {n:"id",t:"UUID",pk:true},{n:"employee_id",t:"VARCHAR(20)",uq:true},
          {n:"name",t:"VARCHAR(100)",nn:true},{n:"email",t:"VARCHAR(100)",uq:true,nn:true},
          {n:"password_hash",t:"TEXT"},{n:"role_id",t:"UUID",fk:"roles.id"},
          {n:"department_id",t:"UUID",fk:"departments.id"},
          {n:"str_no",t:"VARCHAR(50)"},{n:"sip_no",t:"VARCHAR(50)"},
          {n:"is_active",t:"BOOLEAN"},{n:"last_login_at",t:"TIMESTAMP"},
          {n:"created_at",t:"TIMESTAMP"},
        ]},
      { name:"roles", note:"Role / jabatan",
        fields:[
          {n:"id",t:"UUID",pk:true},{n:"name",t:"VARCHAR(50)",uq:true,nn:true},
          {n:"description",t:"TEXT"},
        ]},
      { name:"role_permissions", note:"Hak akses per role",
        fields:[
          {n:"id",t:"UUID",pk:true},{n:"role_id",t:"UUID",fk:"roles.id"},
          {n:"module",t:"VARCHAR(50)",nn:true},{n:"can_create",t:"BOOLEAN"},
          {n:"can_read",t:"BOOLEAN"},{n:"can_update",t:"BOOLEAN"},{n:"can_delete",t:"BOOLEAN"},
        ]},
      { name:"departments", note:"Departemen / unit RS",
        fields:[
          {n:"id",t:"UUID",pk:true},{n:"name",t:"VARCHAR(100)",nn:true},
          {n:"code",t:"VARCHAR(10)",uq:true},{n:"head_user_id",t:"UUID",fk:"users.id"},
        ]},
      { name:"audit_logs", note:"Log seluruh aktivitas sistem",
        fields:[
          {n:"id",t:"BIGSERIAL",pk:true},{n:"user_id",t:"UUID",fk:"users.id"},
          {n:"action",t:"ENUM(CREATE,READ,UPDATE,DELETE)"},{n:"module",t:"VARCHAR(50)"},
          {n:"record_type",t:"VARCHAR(100)"},{n:"record_id",t:"UUID"},
          {n:"old_values",t:"JSONB"},{n:"new_values",t:"JSONB"},
          {n:"ip_address",t:"INET"},{n:"timestamp",t:"TIMESTAMP"},
        ]},
    ]
  },
};

function Bdg({text,bg,c}){return <span style={{fontSize:9,padding:"1px 5px",borderRadius:3,background:bg,color:c,fontWeight:600,flexShrink:0,letterSpacing:"0.02em"}}>{text}</span>;}

function TableCard({table,color}){
  const fks=table.fields.filter(f=>f.fk);
  return(
    <div style={{border:"0.5px solid var(--color-border-tertiary)",borderRadius:"var(--border-radius-lg)",background:"var(--color-background-primary)",overflow:"hidden",breakInside:"avoid"}}>
      <div style={{padding:"7px 12px",background:color+"14",borderBottom:"0.5px solid var(--color-border-tertiary)",display:"flex",alignItems:"center",gap:7}}>
        <i className="ti ti-table" style={{fontSize:13,color,flexShrink:0}} aria-hidden/>
        <span style={{fontSize:12,fontWeight:500,color:"var(--color-text-primary)",fontFamily:"var(--font-mono)"}}>{table.name}</span>
        <span style={{fontSize:10,color:"var(--color-text-tertiary)",marginLeft:"auto",whiteSpace:"nowrap"}}>{table.note}</span>
      </div>
      <div>
        {table.fields.map(f=>(
          <div key={f.n} style={{display:"flex",alignItems:"center",gap:5,padding:"3px 10px",borderBottom:"0.5px solid var(--color-border-tertiary)",background:f.pk?color+"08":"transparent"}}>
            {f.pk?<i className="ti ti-key" style={{fontSize:10,color:"#BA7517",flexShrink:0}} aria-hidden/>
              :f.fk?<i className="ti ti-link" style={{fontSize:10,color:"#185FA5",flexShrink:0}} aria-hidden/>
              :<span style={{width:10,flexShrink:0}}/>}
            <span style={{fontSize:10,color:"var(--color-text-primary)",fontFamily:"var(--font-mono)",flex:1}}>{f.n}</span>
            <span style={{fontSize:9,color:"var(--color-text-tertiary)",fontFamily:"var(--font-mono)"}}>{f.t}</span>
            <div style={{display:"flex",gap:2,flexShrink:0}}>
              {f.pk&&<Bdg text="PK" bg="#BA751720" c="#BA7517"/>}
              {f.fk&&<Bdg text="FK" bg="#185FA520" c="#185FA5"/>}
              {f.uq&&!f.pk&&<Bdg text="UQ" bg="#534AB720" c="#534AB7"/>}
              {f.nn&&!f.pk&&<Bdg text="NN" bg="#0F6E5620" c="#0F6E56"/>}
            </div>
          </div>
        ))}
      </div>
      {fks.length>0&&(
        <div style={{padding:"5px 10px",background:"var(--color-background-secondary)"}}>
          {fks.map(f=>(
            <div key={f.n} style={{display:"flex",alignItems:"center",gap:4,fontSize:9,color:"var(--color-text-tertiary)",lineHeight:1.6}}>
              <i className="ti ti-arrow-right" style={{fontSize:9,color:"#185FA5"}} aria-hidden/>
              <span style={{fontFamily:"var(--font-mono)",color:"#185FA5"}}>{f.n}</span>
              <span>→</span>
              <span style={{fontFamily:"var(--font-mono)"}}>{f.fk}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default function ERDApp(){
  const keys=Object.keys(ERD);
  const [sel,setSel]=useState(keys[0]);
  const mod=ERD[sel];
  const totalTables=keys.reduce((s,k)=>s+ERD[k].tables.length,0);

  return(
    <div style={{display:"flex",height:"100vh",fontFamily:"var(--font-sans)"}}>
      <aside style={{width:185,flexShrink:0,borderRight:"0.5px solid var(--color-border-tertiary)",overflowY:"auto",background:"var(--color-background-secondary)",padding:"0.75rem 0"}}>
        <div style={{padding:"0 0.875rem 0.75rem",borderBottom:"0.5px solid var(--color-border-tertiary)",marginBottom:"0.25rem"}}>
          <p style={{margin:0,fontSize:11,fontWeight:500,color:"var(--color-text-primary)"}}>ERD · SIMRS</p>
          <p style={{margin:0,fontSize:10,color:"var(--color-text-tertiary)"}}>{totalTables} tabel · {keys.length} modul</p>
        </div>
        {keys.map(k=>(
          <button key={k} onClick={()=>setSel(k)} style={{
            display:"flex",alignItems:"center",gap:7,width:"100%",padding:"6px 0.875rem",
            border:"none",cursor:"pointer",fontSize:11,textAlign:"left",
            background:sel===k?"var(--color-background-primary)":"transparent",
            color:sel===k?"var(--color-text-primary)":"var(--color-text-secondary)",
            borderLeft:sel===k?`2px solid ${ERD[k].color}`:"2px solid transparent",
            fontWeight:sel===k?500:400,
          }}>
            <i className={`ti ${ERD[k].icon}`} style={{fontSize:13,color:ERD[k].color,flexShrink:0}} aria-hidden/>
            <span style={{flex:1}}>{k}</span>
            <span style={{fontSize:9,color:"var(--color-text-tertiary)"}}>{ERD[k].tables.length}</span>
          </button>
        ))}
        <div style={{padding:"0.75rem 0.875rem",marginTop:"0.5rem",borderTop:"0.5px solid var(--color-border-tertiary)"}}>
          <div style={{display:"flex",flexWrap:"wrap",gap:4}}>
            {[["PK","#BA7517","#BA751720"],["FK","#185FA5","#185FA520"],["UQ","#534AB7","#534AB720"],["NN","#0F6E56","#0F6E5620"]].map(([l,c,bg])=>(
              <div key={l} style={{display:"flex",alignItems:"center",gap:3}}>
                <Bdg text={l} bg={bg} c={c}/>
              </div>
            ))}
          </div>
          <p style={{margin:"6px 0 0",fontSize:9,color:"var(--color-text-tertiary)"}}>Primary Key · Foreign Key · Unique · Not Null</p>
        </div>
      </aside>
      <main style={{flex:1,overflowY:"auto",padding:"1.25rem"}}>
        <div style={{display:"flex",alignItems:"center",gap:8,marginBottom:"1rem"}}>
          <div style={{width:28,height:28,borderRadius:6,background:mod.color+"18",display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0}}>
            <i className={`ti ${mod.icon}`} style={{fontSize:14,color:mod.color}} aria-hidden/>
          </div>
          <div>
            <h2 style={{margin:0,fontSize:15,fontWeight:500,color:"var(--color-text-primary)"}}>{sel}</h2>
            <p style={{margin:0,fontSize:10,color:"var(--color-text-tertiary)"}}>{mod.tables.length} tabel · {mod.tables.reduce((s,t)=>s+t.fields.length,0)} total kolom</p>
          </div>
        </div>
        <div style={{columns:"2 280px",gap:10}}>
          {mod.tables.map(t=>(
            <div key={t.name} style={{breakInside:"avoid",marginBottom:10}}>
              <TableCard table={t} color={mod.color}/>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}
