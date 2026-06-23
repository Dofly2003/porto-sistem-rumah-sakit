import { useState } from "react";

const SECTIONS = [
  { id: "overview", label: "Ringkasan Eksekutif", icon: "ti-file-description" },
  { id: "background", label: "Latar Belakang", icon: "ti-info-circle" },
  { id: "goals", label: "Tujuan Produk", icon: "ti-target" },
  { id: "users", label: "Target Pengguna", icon: "ti-users" },
  { id: "modules", label: "Modul & Fitur", icon: "ti-layout-grid" },
  { id: "integration", label: "Integrasi Eksternal", icon: "ti-plug-connected" },
  { id: "nonfunc", label: "Kebutuhan Non-Fungsional", icon: "ti-shield-check" },
  { id: "regulation", label: "Regulasi & Compliance", icon: "ti-gavel" },
  { id: "techstack", label: "Tech Stack", icon: "ti-code" },
  { id: "roadmap", label: "Roadmap", icon: "ti-road" },
  { id: "risks", label: "Risiko & Mitigasi", icon: "ti-alert-triangle" },
];

const MODULES = [
  {
    color: "bg-teal",
    icon: "ti-user-plus",
    title: "Registrasi & Antrian",
    code: "M-01",
    features: [
      "Pendaftaran pasien baru & lama (walk-in, online, telepon)",
      "Generate nomor rekam medis otomatis",
      "Manajemen antrian digital (display antrian, notifikasi SMS/WhatsApp)",
      "Verifikasi identitas via NIK (integrasi Dukcapil)",
      "Cetak kartu pasien dengan barcode/QR",
      "Triage score untuk pasien IGD",
    ],
  },
  {
    color: "bg-blue",
    icon: "ti-notes-medical",
    title: "Rekam Medis Elektronik (RME)",
    code: "M-02",
    features: [
      "Rekam medis terstruktur & berbasis template per spesialisasi",
      "SOAP notes (Subjective, Objective, Assessment, Plan)",
      "Riwayat alergi, riwayat penyakit, riwayat operasi",
      "Upload & simpan dokumen medis (foto, scan)",
      "Diagnosis ICD-10, tindakan ICD-9-CM",
      "E-resep terintegrasi ke modul farmasi",
      "Tanda tangan dokter digital (e-signature)",
    ],
  },
  {
    color: "bg-purple",
    icon: "ti-stethoscope",
    title: "Rawat Jalan (Poliklinik)",
    code: "M-03",
    features: [
      "Jadwal dokter & manajemen slot janji temu",
      "Booking online mandiri oleh pasien",
      "CPPT (Catatan Perkembangan Pasien Terintegrasi)",
      "Rujukan internal antar poli & rujukan eksternal",
      "Telemedicine / konsultasi online",
      "Catatan tindakan medis & keperawatan",
    ],
  },
  {
    color: "bg-amber",
    icon: "ti-bed",
    title: "Rawat Inap (Inpatient)",
    code: "M-04",
    features: [
      "Manajemen tempat tidur real-time (bed management)",
      "Proses admisi, mutasi ruang, & discharge",
      "Jadwal visite dokter & nursing assignment",
      "Diet management & catatan nutrisi",
      "Monitoring vital sign terpadu",
      "Ringkasan pulang (discharge summary) otomatis",
    ],
  },
  {
    color: "bg-red",
    icon: "ti-ambulance",
    title: "IGD (Instalasi Gawat Darurat)",
    code: "M-05",
    features: [
      "Triase & skoring kegawatan (ESI / Manchester)",
      "Fast track workflow untuk kondisi kritis",
      "Alert sistem & notifikasi tim medis",
      "Integrasi dengan dispatch ambulans",
      "Status bed IGD real-time",
      "Log waktu respons & penanganan",
    ],
  },
  {
    color: "bg-green",
    icon: "ti-pill",
    title: "Farmasi & Apotek",
    code: "M-06",
    features: [
      "E-resep dari dokter langsung ke apotek",
      "Manajemen stok obat & FIFO/FEFO",
      "Alert expired & stok minimum",
      "Drug interaction checking otomatis",
      "Dispensing & label obat",
      "Integrasi e-katalog LKPP untuk RS pemerintah",
    ],
  },
  {
    color: "bg-teal",
    icon: "ti-flask",
    title: "Laboratorium",
    code: "M-07",
    features: [
      "Order pemeriksaan lab dari dokter",
      "Tracking sampel & barcode label",
      "Antarmuka alat laboratorium (LIS interface)",
      "Input hasil manual & validasi dokter SpPK",
      "Pengiriman hasil ke RME & notifikasi dokter",
      "Nilai kritis (critical value) alert",
    ],
  },
  {
    color: "bg-blue",
    icon: "ti-xray",
    title: "Radiologi",
    code: "M-08",
    features: [
      "Order pemeriksaan radiologi",
      "Penjadwalan penggunaan alat (CT, MRI, USG, X-Ray)",
      "Integrasi PACS & DICOM viewer",
      "Pelaporan radiologi terstruktur",
      "Pengiriman hasil ke RME",
      "Ekspor gambar diagnostik",
    ],
  },
  {
    color: "bg-amber",
    icon: "ti-receipt",
    title: "Billing & Keuangan",
    code: "M-09",
    features: [
      "Tagihan otomatis berdasarkan tindakan & obat",
      "Multi-penjamin: umum, BPJS, asuransi swasta",
      "Kasir & pembayaran multi-channel (tunai, QRIS, transfer)",
      "Invoice & kuitansi digital",
      "Rincian biaya per komponen (jasa dokter, obat, kamar)",
      "Laporan keuangan & revenue cycle management",
    ],
  },
  {
    color: "bg-purple",
    icon: "ti-building-hospital",
    title: "BPJS & Klaim",
    code: "M-10",
    features: [
      "Verifikasi kepesertaan BPJS real-time",
      "SEP (Surat Eligibilitas Peserta) generator",
      "Bridging BPJS Vclaim",
      "INA-CBGs coding & grouping",
      "Klaim elektronik & monitoring status",
      "Rekonsiliasi klaim & laporan piutang BPJS",
    ],
  },
  {
    color: "bg-green",
    icon: "ti-package",
    title: "Inventaris & Logistik",
    code: "M-11",
    features: [
      "Manajemen stok alat medis & non-medis",
      "Purchase order & penerimaan barang",
      "Stock opname digital",
      "Manajemen aset & maintenance schedule",
      "Pelaporan SIMAK-BMN (untuk RS pemerintah)",
      "QR/barcode tracking aset",
    ],
  },
  {
    color: "bg-coral",
    icon: "ti-chart-line",
    title: "Laporan & Analitik",
    code: "M-12",
    features: [
      "Dashboard eksekutif real-time (BOR, ALOS, GDR, NDR)",
      "Laporan wajib Kemenkes & SIRS",
      "Laporan sensus harian rawat inap",
      "Analitik kunjungan, penyakit, & dokter",
      "Export ke Excel, PDF, & API",
      "Prediksi kapasitas berbasis AI (fase lanjutan)",
    ],
  },
];

const REGULASI = [
  { kode: "Permenkes No. 82/2013", perihal: "Kewajiban SIMRS bagi setiap RS di Indonesia", wajib: true },
  { kode: "Permenkes No. 24/2022", perihal: "Rekam Medis Elektronik (RME) — standar & format", wajib: true },
  { kode: "Kepmenkes No. 1596/2024", perihal: "Standar Akreditasi Rumah Sakit terbaru", wajib: true },
  { kode: "UU No. 27/2022", perihal: "Perlindungan Data Pribadi (PDP) — keamanan data pasien", wajib: true },
  { kode: "SE Menkes HK.02.01/2023", perihal: "Kewajiban integrasi RME ke SatuSehat", wajib: true },
  { kode: "ICD-10 / ICD-9-CM", perihal: "Standar koding diagnosis & tindakan", wajib: true },
  { kode: "FHIR R4 (HL7)", perihal: "Standar interoperabilitas data kesehatan", wajib: true },
  { kode: "Permenkes No. 11/2017", perihal: "Keselamatan Pasien — patient safety reporting", wajib: false },
];

const TECHSTACK = [
  { layer: "Frontend Web", stack: "React 18 + Vite + TypeScript + Tailwind CSS", icon: "ti-brand-react" },
  { layer: "Mobile App", stack: "Flutter (iOS & Android) atau React Native + Capacitor", icon: "ti-device-mobile" },
  { layer: "Backend API", stack: "Node.js (Express/NestJS) atau Laravel (PHP) — REST + GraphQL", icon: "ti-server" },
  { layer: "Database", stack: "PostgreSQL (data transaksional) + Redis (cache & antrian)", icon: "ti-database" },
  { layer: "Cloud / Hosting", stack: "AWS / GCP / on-premise — sesuai kebijakan RS", icon: "ti-cloud" },
  { layer: "Auth & Security", stack: "OAuth 2.0, JWT, RBAC, enkripsi AES-256 at-rest", icon: "ti-lock" },
  { layer: "Real-time", stack: "WebSocket (Socket.IO) untuk antrian & bed management", icon: "ti-bolt" },
  { layer: "Integrasi", stack: "REST API + HL7 FHIR R4 + SOAP (BPJS Vclaim)", icon: "ti-plug-connected" },
  { layer: "Imaging (PACS)", stack: "DICOM / Orthanc / Cornerstone.js untuk radiologi", icon: "ti-xray" },
  { layer: "PDF & Laporan", stack: "PDF-lib, React-PDF, Jasper Reports untuk dokumen resmi", icon: "ti-file-text" },
];

const ROADMAP = [
  {
    fase: "Fase 1",
    durasi: "0–3 Bulan",
    title: "Foundation & Core",
    color: "phase-1",
    items: [
      "Setup arsitektur & infrastruktur",
      "M-01: Registrasi & antrian dasar",
      "M-02: RME — struktur data & template",
      "M-09: Billing umum (non-BPJS)",
      "Autentikasi & manajemen role (RBAC)",
      "UI kit & design system",
    ],
  },
  {
    fase: "Fase 2",
    durasi: "3–6 Bulan",
    title: "Clinical Modules",
    color: "phase-2",
    items: [
      "M-03: Rawat Jalan (Poliklinik)",
      "M-04: Rawat Inap & bed management",
      "M-05: IGD & triase",
      "M-06: Farmasi & e-resep",
      "M-10: Integrasi BPJS Vclaim",
      "Notifikasi SMS/WhatsApp",
    ],
  },
  {
    fase: "Fase 3",
    durasi: "6–9 Bulan",
    title: "Ancillary & Integration",
    color: "phase-3",
    items: [
      "M-07: Laboratorium & LIS",
      "M-08: Radiologi & PACS",
      "M-11: Inventaris & logistik",
      "Integrasi SatuSehat (FHIR R4)",
      "Integrasi Dukcapil (NIK)",
      "Mobile app untuk dokter & perawat",
    ],
  },
  {
    fase: "Fase 4",
    durasi: "9–12 Bulan",
    title: "Analytics & Launch",
    color: "phase-4",
    items: [
      "M-12: Dashboard & laporan eksekutif",
      "Laporan SIRS ke Kemenkes",
      "Telemedicine module",
      "Patient portal (web & app)",
      "Audit trail & compliance report",
      "UAT, pelatihan staf, & go-live",
    ],
  },
];

const RISKS = [
  {
    risk: "Resistensi pengguna (SDM belum familiar teknologi)",
    dampak: "Tinggi",
    mitigasi: "Program pelatihan bertahap, pendampingan on-site, UI yang intuitif & minimal klik",
  },
  {
    risk: "Integrasi BPJS / SatuSehat terhambat",
    dampak: "Tinggi",
    mitigasi: "Gunakan staging environment Kemenkes, alokasikan buffer waktu 4–6 minggu per integrasi",
  },
  {
    risk: "Keamanan & kebocoran data pasien",
    dampak: "Tinggi",
    mitigasi: "Enkripsi end-to-end, audit log, penetration testing reguler, comply UU PDP 27/2022",
  },
  {
    risk: "Downtime sistem saat jam sibuk",
    dampak: "Tinggi",
    mitigasi: "HA (High Availability) setup, fallback offline mode, SLA uptime 99.9%",
  },
  {
    risk: "Scope creep & perubahan regulasi",
    dampak: "Sedang",
    mitigasi: "Change management process, agile sprint, monitoring regulasi Kemenkes berkala",
  },
  {
    risk: "Migrasi data dari sistem lama",
    dampak: "Sedang",
    mitigasi: "Data mapping & ETL pipeline, parallel run 1–3 bulan sebelum cutover penuh",
  },
];

const colorMap = {
  "bg-teal": "#0F6E56",
  "bg-blue": "#185FA5",
  "bg-purple": "#534AB7",
  "bg-amber": "#BA7517",
  "bg-red": "#A32D2D",
  "bg-green": "#3B6D11",
  "bg-coral": "#993C1D",
};

export default function PRDSIMSRS() {
  const [active, setActive] = useState("overview");

  const scrollTo = (id) => {
    setActive(id);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const dampakColor = (d) => {
    if (d === "Tinggi") return { background: "var(--color-background-danger)", color: "var(--color-text-danger)" };
    return { background: "var(--color-background-warning)", color: "var(--color-text-warning)" };
  };

  return (
    <div style={{ display: "flex", gap: 0, minHeight: "100vh", fontFamily: "var(--font-sans)" }}>
      <aside style={{
        width: 220, flexShrink: 0, borderRight: "0.5px solid var(--color-border-tertiary)",
        paddingTop: "1.5rem", position: "sticky", top: 0, height: "100vh", overflowY: "auto",
        background: "var(--color-background-secondary)"
      }}>
        <div style={{ padding: "0 1rem 1rem", borderBottom: "0.5px solid var(--color-border-tertiary)", marginBottom: "0.5rem" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <div style={{ width: 28, height: 28, borderRadius: 6, background: "#0F6E56", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <i className="ti ti-building-hospital" style={{ fontSize: 15, color: "#fff" }} aria-hidden />
            </div>
            <div>
              <p style={{ margin: 0, fontSize: 12, fontWeight: 500, color: "var(--color-text-primary)" }}>PRD</p>
              <p style={{ margin: 0, fontSize: 11, color: "var(--color-text-secondary)" }}>SIMRS v1.0</p>
            </div>
          </div>
        </div>
        {SECTIONS.map((s) => (
          <button key={s.id} onClick={() => scrollTo(s.id)} style={{
            display: "flex", alignItems: "center", gap: 8, width: "100%", textAlign: "left",
            padding: "7px 1rem", border: "none", cursor: "pointer", fontSize: 12, fontWeight: active === s.id ? 500 : 400,
            background: active === s.id ? "var(--color-background-primary)" : "transparent",
            color: active === s.id ? "var(--color-text-primary)" : "var(--color-text-secondary)",
            borderLeft: active === s.id ? "2px solid #0F6E56" : "2px solid transparent",
            transition: "all 0.15s",
          }}>
            <i className={`ti ${s.icon}`} style={{ fontSize: 14, flexShrink: 0 }} aria-hidden />
            {s.label}
          </button>
        ))}
        <div style={{ padding: "1rem", marginTop: "auto", borderTop: "0.5px solid var(--color-border-tertiary)", marginTop: "1rem" }}>
          <p style={{ margin: 0, fontSize: 10, color: "var(--color-text-tertiary)" }}>Versi 1.0 · Juni 2026</p>
          <p style={{ margin: 0, fontSize: 10, color: "var(--color-text-tertiary)" }}>Status: Draft</p>
        </div>
      </aside>

      <main style={{ flex: 1, padding: "2rem", maxWidth: 860, overflowY: "auto" }}>

        {/* Header */}
        <div style={{ marginBottom: "2.5rem", paddingBottom: "1.5rem", borderBottom: "0.5px solid var(--color-border-tertiary)" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 8 }}>
            <span style={{ fontSize: 11, fontWeight: 500, background: "var(--color-background-info)", color: "var(--color-text-info)", padding: "3px 8px", borderRadius: 4 }}>DRAFT</span>
            <span style={{ fontSize: 11, color: "var(--color-text-tertiary)" }}>Portfolio Project</span>
          </div>
          <h1 style={{ margin: "0 0 6px", fontSize: 26, fontWeight: 500, color: "var(--color-text-primary)" }}>
            Sistem Informasi Manajemen Rumah Sakit
          </h1>
          <p style={{ margin: "0 0 12px", fontSize: 15, color: "var(--color-text-secondary)" }}>
            Product Requirements Document (PRD) — SIMRS Terintegrasi
          </p>
          <div style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
            {[["Penulis", "Dino / PT. Adytia Putra Teknik"], ["Tanggal", "Juni 2026"], ["Platform", "Web + Mobile (Android/iOS)"], ["Target RS", "Tipe B / C / D"]].map(([k, v]) => (
              <div key={k}>
                <span style={{ fontSize: 11, color: "var(--color-text-tertiary)", display: "block" }}>{k}</span>
                <span style={{ fontSize: 12, fontWeight: 500, color: "var(--color-text-secondary)" }}>{v}</span>
              </div>
            ))}
          </div>
        </div>

        {/* 1. Ringkasan Eksekutif */}
        <section id="overview" style={{ marginBottom: "3rem" }}>
          <SectionHeader icon="ti-file-description" title="Ringkasan Eksekutif" num="01" />
          <div style={{ fontSize: 14, lineHeight: 1.8, color: "var(--color-text-secondary)" }}>
            <p>SIMRS (Sistem Informasi Manajemen Rumah Sakit) adalah platform digital terintegrasi yang mengelola seluruh proses operasional klinis dan administratif rumah sakit — mulai dari pendaftaran pasien, rekam medis elektronik (RME), laboratorium, farmasi, radiologi, billing, hingga laporan ke Kemenkes dan BPJS.</p>
            <p>Proyek ini bertujuan membangun SIMRS berbasis web dan mobile yang memenuhi standar regulasi Indonesia, kompatibel dengan ekosistem nasional (SatuSehat, BPJS Vclaim, Dukcapil), dan dapat diimplementasikan di rumah sakit tipe B, C, maupun D.</p>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(140px, 1fr))", gap: 10, marginTop: "1.25rem" }}>
            {[["12", "Modul Utama"], ["4", "Fase Pengembangan"], ["12 Bln", "Target Go-Live"], ["3", "Integrasi Eksternal"]].map(([val, label]) => (
              <div key={label} style={{ background: "var(--color-background-secondary)", borderRadius: "var(--border-radius-md)", padding: "0.875rem 1rem" }}>
                <p style={{ margin: 0, fontSize: 22, fontWeight: 500, color: "var(--color-text-primary)" }}>{val}</p>
                <p style={{ margin: 0, fontSize: 11, color: "var(--color-text-secondary)" }}>{label}</p>
              </div>
            ))}
          </div>
        </section>

        {/* 2. Latar Belakang */}
        <section id="background" style={{ marginBottom: "3rem" }}>
          <SectionHeader icon="ti-info-circle" title="Latar Belakang & Problem Statement" num="02" />
          <div style={{ fontSize: 14, lineHeight: 1.8, color: "var(--color-text-secondary)", marginBottom: "1rem" }}>
            <p>Berdasarkan <strong style={{ color: "var(--color-text-primary)", fontWeight: 500 }}>Permenkes No. 82 Tahun 2013 Pasal 3</strong>, setiap rumah sakit di Indonesia diwajibkan menyelenggarakan SIMRS. Kemenkes juga mewajibkan seluruh fasyankes mengintegrasikan RME ke platform <strong style={{ color: "var(--color-text-primary)", fontWeight: 500 }}>SatuSehat</strong> (SE Menkes HK.02.01/2023).</p>
            <p>Fakta di lapangan: masih banyak RS tipe C–D yang beroperasi dengan sistem manual, spreadsheet terpisah, atau SIMRS legacy yang tidak terintegrasi — menyebabkan inefisiensi, kesalahan medis, dan hambatan klaim BPJS.</p>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
            {[
              ["ti-clock-x", "Waktu tunggu pasien lama", "Pendaftaran manual & antrian tidak terdigitalisasi"],
              ["ti-files-off", "Data tersebar & tidak terintegrasi", "Rekam medis kertas, hasil lab manual, farmasi terpisah"],
              ["ti-file-invoice", "Klaim BPJS lambat & sering ditolak", "Kesalahan koding ICD-10, missing data, proses manual"],
              ["ti-report-analytics", "Laporan Kemenkes tidak real-time", "Data harus dikompilasi manual setiap bulan"],
            ].map(([icon, title, desc]) => (
              <div key={title} style={{ display: "flex", gap: 12, padding: "10px 14px", borderRadius: "var(--border-radius-md)", border: "0.5px solid var(--color-border-tertiary)", background: "var(--color-background-primary)" }}>
                <i className={`ti ${icon}`} style={{ fontSize: 18, color: "#A32D2D", flexShrink: 0, marginTop: 2 }} aria-hidden />
                <div>
                  <p style={{ margin: 0, fontSize: 13, fontWeight: 500, color: "var(--color-text-primary)" }}>{title}</p>
                  <p style={{ margin: 0, fontSize: 12, color: "var(--color-text-secondary)" }}>{desc}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 3. Tujuan */}
        <section id="goals" style={{ marginBottom: "3rem" }}>
          <SectionHeader icon="ti-target" title="Tujuan Produk" num="03" />
          <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
            {[
              ["ti-check", "Memenuhi regulasi SIMRS & RME wajib Kemenkes RI"],
              ["ti-check", "Mengintegrasikan seluruh alur pelayanan RS dalam satu platform"],
              ["ti-check", "Mempercepat proses klaim BPJS & mengurangi rejection rate"],
              ["ti-check", "Menyediakan RME yang aman, akurat, & bisa diakses real-time"],
              ["ti-check", "Integrasi penuh dengan SatuSehat (FHIR R4) & BPJS Vclaim"],
              ["ti-check", "Dashboard analitik eksekutif untuk pengambilan keputusan berbasis data"],
              ["ti-check", "Meningkatkan kepuasan pasien dengan antrian & layanan digital"],
            ].map(([icon, text]) => (
              <div key={text} style={{ display: "flex", gap: 10, alignItems: "flex-start" }}>
                <i className={`ti ${icon}`} style={{ fontSize: 15, color: "#0F6E56", flexShrink: 0, marginTop: 3 }} aria-hidden />
                <p style={{ margin: 0, fontSize: 14, color: "var(--color-text-secondary)", lineHeight: 1.6 }}>{text}</p>
              </div>
            ))}
          </div>
        </section>

        {/* 4. Target Pengguna */}
        <section id="users" style={{ marginBottom: "3rem" }}>
          <SectionHeader icon="ti-users" title="Target Pengguna (User Personas)" num="04" />
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: 10 }}>
            {[
              { icon: "ti-stethoscope", role: "Dokter", desc: "Akses RME, buat resep, lihat hasil lab, input diagnosis ICD-10", color: "#185FA5" },
              { icon: "ti-nurse", role: "Perawat / Bidan", desc: "CPPT, monitoring vital sign, administrasi tindakan, distribusi obat", color: "#0F6E56" },
              { icon: "ti-user-check", role: "Admin / Front Office", desc: "Registrasi pasien, antrian, penjadwalan, verifikasi BPJS", color: "#534AB7" },
              { icon: "ti-cash", role: "Kasir / Finance", desc: "Billing, pembayaran, cetak kuitansi, laporan keuangan", color: "#BA7517" },
              { icon: "ti-pill", role: "Apoteker", desc: "Terima e-resep, dispensing, manajemen stok obat", color: "#993C1D" },
              { icon: "ti-flask", role: "Analis Lab / Radiografer", desc: "Input hasil pemeriksaan, validasi, kirim ke RME", color: "#3B6D11" },
              { icon: "ti-chart-pie", role: "Manajemen RS", desc: "Dashboard KPI, laporan operasional, analitik SDM & keuangan", color: "#A32D2D" },
              { icon: "ti-user", role: "Pasien", desc: "Portal pasien: jadwal, hasil pemeriksaan, tagihan, riwayat kunjungan", color: "#533E1F" },
            ].map(({ icon, role, desc, color }) => (
              <div key={role} style={{ padding: "12px 14px", borderRadius: "var(--border-radius-lg)", border: "0.5px solid var(--color-border-tertiary)", background: "var(--color-background-primary)" }}>
                <div style={{ width: 36, height: 36, borderRadius: 8, background: color + "18", display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 8 }}>
                  <i className={`ti ${icon}`} style={{ fontSize: 18, color }} aria-hidden />
                </div>
                <p style={{ margin: "0 0 4px", fontSize: 13, fontWeight: 500, color: "var(--color-text-primary)" }}>{role}</p>
                <p style={{ margin: 0, fontSize: 11, color: "var(--color-text-secondary)", lineHeight: 1.5 }}>{desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* 5. Modul & Fitur */}
        <section id="modules" style={{ marginBottom: "3rem" }}>
          <SectionHeader icon="ti-layout-grid" title="Modul & Fitur Utama" num="05" />
          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            {MODULES.map((m) => (
              <ModuleCard key={m.code} module={m} />
            ))}
          </div>
        </section>

        {/* 6. Integrasi Eksternal */}
        <section id="integration" style={{ marginBottom: "3rem" }}>
          <SectionHeader icon="ti-plug-connected" title="Integrasi Eksternal" num="06" />
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: 10 }}>
            {[
              { icon: "ti-heart-rate-monitor", name: "SatuSehat (Kemenkes)", desc: "Kirim data FHIR R4: Patient, Encounter, Observation, Condition, Composition, Medication", badge: "Wajib" },
              { icon: "ti-building", name: "BPJS Kesehatan Vclaim", desc: "Verifikasi peserta, SEP, klaim INA-CBGs, antrean online", badge: "Wajib" },
              { icon: "ti-id-badge", name: "Dukcapil (NIK Lookup)", desc: "Validasi identitas pasien via NIK real-time", badge: "Prioritas" },
              { icon: "ti-message-circle", name: "WhatsApp / SMS Gateway", desc: "Notifikasi antrian, jadwal, hasil lab, tagihan", badge: "Prioritas" },
              { icon: "ti-qrcode", name: "QRIS / Payment Gateway", desc: "Pembayaran digital: GoPay, OVO, Dana, transfer bank", badge: "Opsional" },
              { icon: "ti-cpu", name: "LIS / Alat Laboratorium", desc: "Antarmuka alat otomatis (HL7, RS-232, ASTM)", badge: "Opsional" },
            ].map(({ icon, name, desc, badge }) => {
              const bColor = badge === "Wajib" ? { bg: "var(--color-background-danger)", fg: "var(--color-text-danger)" }
                : badge === "Prioritas" ? { bg: "var(--color-background-warning)", fg: "var(--color-text-warning)" }
                : { bg: "var(--color-background-secondary)", fg: "var(--color-text-secondary)" };
              return (
                <div key={name} style={{ padding: "12px 14px", borderRadius: "var(--border-radius-lg)", border: "0.5px solid var(--color-border-tertiary)", background: "var(--color-background-primary)" }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 8 }}>
                    <i className={`ti ${icon}`} style={{ fontSize: 20, color: "#0F6E56" }} aria-hidden />
                    <span style={{ fontSize: 10, fontWeight: 500, background: bColor.bg, color: bColor.fg, padding: "2px 7px", borderRadius: 4 }}>{badge}</span>
                  </div>
                  <p style={{ margin: "0 0 4px", fontSize: 13, fontWeight: 500, color: "var(--color-text-primary)" }}>{name}</p>
                  <p style={{ margin: 0, fontSize: 11, color: "var(--color-text-secondary)", lineHeight: 1.5 }}>{desc}</p>
                </div>
              );
            })}
          </div>
        </section>

        {/* 7. Non-Fungsional */}
        <section id="nonfunc" style={{ marginBottom: "3rem" }}>
          <SectionHeader icon="ti-shield-check" title="Kebutuhan Non-Fungsional" num="07" />
          <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
            {[
              ["ti-activity", "Performa", "Waktu respons API ≤ 500ms untuk 90% request; load page ≤ 2 detik"],
              ["ti-server-2", "Ketersediaan", "Uptime 99.9% (downtime maks ~8.7 jam/tahun); scheduled maintenance malam hari"],
              ["ti-lock", "Keamanan Data", "Enkripsi AES-256 at-rest, TLS 1.3 in-transit, audit log setiap aksi, MFA untuk role kritis"],
              ["ti-arrows-maximize", "Skalabilitas", "Mendukung 50–500 concurrent users; arsitektur microservices-ready untuk ekspansi multi-cabang"],
              ["ti-wifi-off", "Offline Mode", "Mode offline untuk fungsi kritis (input RME, antrian) saat koneksi internet putus — sync saat online"],
              ["ti-device-mobile", "Responsif & Mobile", "UI responsif (web) & native app (Flutter/React Native) untuk dokter & perawat"],
              ["ti-accessible", "Aksesibilitas", "WCAG 2.1 Level AA, antarmuka yang dapat dioperasikan oleh pengguna non-teknis"],
              ["ti-database-backup", "Backup & Recovery", "Backup otomatis harian, RTO ≤ 4 jam, RPO ≤ 1 jam"],
            ].map(([icon, label, desc]) => (
              <div key={label} style={{ display: "flex", gap: 12, padding: "10px 14px", borderRadius: "var(--border-radius-md)", border: "0.5px solid var(--color-border-tertiary)", background: "var(--color-background-primary)" }}>
                <i className={`ti ${icon}`} style={{ fontSize: 16, color: "#185FA5", flexShrink: 0, marginTop: 2 }} aria-hidden />
                <div>
                  <p style={{ margin: 0, fontSize: 13, fontWeight: 500, color: "var(--color-text-primary)" }}>{label}</p>
                  <p style={{ margin: 0, fontSize: 12, color: "var(--color-text-secondary)", lineHeight: 1.5 }}>{desc}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 8. Regulasi */}
        <section id="regulation" style={{ marginBottom: "3rem" }}>
          <SectionHeader icon="ti-gavel" title="Regulasi & Compliance" num="08" />
          <p style={{ fontSize: 13, color: "var(--color-text-secondary)", marginBottom: "1rem", lineHeight: 1.7 }}>
            SIMRS yang dikembangkan wajib memenuhi seluruh regulasi berikut agar dapat beroperasi secara legal di Indonesia dan lulus akreditasi rumah sakit.
          </p>
          <div style={{ border: "0.5px solid var(--color-border-tertiary)", borderRadius: "var(--border-radius-lg)", overflow: "hidden" }}>
            <div style={{ display: "grid", gridTemplateColumns: "220px 1fr 70px", background: "var(--color-background-secondary)", padding: "8px 14px", borderBottom: "0.5px solid var(--color-border-tertiary)" }}>
              {["Dasar Hukum", "Perihal", "Status"].map(h => (
                <span key={h} style={{ fontSize: 11, fontWeight: 500, color: "var(--color-text-secondary)" }}>{h}</span>
              ))}
            </div>
            {REGULASI.map((r, i) => (
              <div key={r.kode} style={{ display: "grid", gridTemplateColumns: "220px 1fr 70px", padding: "9px 14px", borderBottom: i < REGULASI.length - 1 ? "0.5px solid var(--color-border-tertiary)" : "none", background: "var(--color-background-primary)", alignItems: "center" }}>
                <span style={{ fontSize: 11, fontWeight: 500, color: "var(--color-text-primary)", fontFamily: "var(--font-mono)" }}>{r.kode}</span>
                <span style={{ fontSize: 12, color: "var(--color-text-secondary)", lineHeight: 1.4 }}>{r.perihal}</span>
                <span style={{ fontSize: 10, fontWeight: 500, padding: "2px 7px", borderRadius: 4, width: "fit-content",
                  background: r.wajib ? "var(--color-background-danger)" : "var(--color-background-warning)",
                  color: r.wajib ? "var(--color-text-danger)" : "var(--color-text-warning)" }}>
                  {r.wajib ? "Wajib" : "Dianjurkan"}
                </span>
              </div>
            ))}
          </div>
        </section>

        {/* 9. Tech Stack */}
        <section id="techstack" style={{ marginBottom: "3rem" }}>
          <SectionHeader icon="ti-code" title="Rekomendasi Tech Stack" num="09" />
          <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
            {TECHSTACK.map((t) => (
              <div key={t.layer} style={{ display: "flex", gap: 12, padding: "10px 14px", borderRadius: "var(--border-radius-md)", border: "0.5px solid var(--color-border-tertiary)", background: "var(--color-background-primary)", alignItems: "center" }}>
                <div style={{ width: 34, height: 34, borderRadius: 8, background: "var(--color-background-secondary)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                  <i className={`ti ${t.icon}`} style={{ fontSize: 17, color: "var(--color-text-secondary)" }} aria-hidden />
                </div>
                <div style={{ flex: 1 }}>
                  <p style={{ margin: 0, fontSize: 11, color: "var(--color-text-tertiary)" }}>{t.layer}</p>
                  <p style={{ margin: 0, fontSize: 13, color: "var(--color-text-primary)", fontWeight: 400 }}>{t.stack}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 10. Roadmap */}
        <section id="roadmap" style={{ marginBottom: "3rem" }}>
          <SectionHeader icon="ti-road" title="Roadmap Pengembangan" num="10" />
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(190px, 1fr))", gap: 10 }}>
            {ROADMAP.map((fase, idx) => {
              const clrs = ["#0F6E56", "#185FA5", "#534AB7", "#BA7517"];
              const c = clrs[idx];
              return (
                <div key={fase.fase} style={{ borderRadius: "var(--border-radius-lg)", border: "0.5px solid var(--color-border-tertiary)", background: "var(--color-background-primary)", overflow: "hidden" }}>
                  <div style={{ padding: "10px 14px", background: c + "14", borderBottom: "0.5px solid var(--color-border-tertiary)" }}>
                    <span style={{ fontSize: 10, fontWeight: 500, color: c }}>{fase.fase} · {fase.durasi}</span>
                    <p style={{ margin: "2px 0 0", fontSize: 13, fontWeight: 500, color: "var(--color-text-primary)" }}>{fase.title}</p>
                  </div>
                  <ul style={{ margin: 0, padding: "10px 14px 10px 28px", listStyle: "disc", display: "flex", flexDirection: "column", gap: 4 }}>
                    {fase.items.map(item => (
                      <li key={item} style={{ fontSize: 12, color: "var(--color-text-secondary)", lineHeight: 1.5 }}>{item}</li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </section>

        {/* 11. Risiko */}
        <section id="risks" style={{ marginBottom: "3rem" }}>
          <SectionHeader icon="ti-alert-triangle" title="Risiko & Mitigasi" num="11" />
          <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
            {RISKS.map((r) => (
              <div key={r.risk} style={{ padding: "10px 14px", borderRadius: "var(--border-radius-md)", border: "0.5px solid var(--color-border-tertiary)", background: "var(--color-background-primary)" }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 8, marginBottom: 4 }}>
                  <p style={{ margin: 0, fontSize: 13, fontWeight: 500, color: "var(--color-text-primary)", flex: 1 }}>{r.risk}</p>
                  <span style={{ fontSize: 10, fontWeight: 500, padding: "2px 7px", borderRadius: 4, flexShrink: 0, ...dampakColor(r.dampak) }}>
                    {r.dampak}
                  </span>
                </div>
                <div style={{ display: "flex", gap: 6, alignItems: "flex-start" }}>
                  <i className="ti ti-shield" style={{ fontSize: 13, color: "#0F6E56", flexShrink: 0, marginTop: 2 }} aria-hidden />
                  <p style={{ margin: 0, fontSize: 12, color: "var(--color-text-secondary)", lineHeight: 1.5 }}>{r.mitigasi}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <div style={{ paddingTop: "1.5rem", borderTop: "0.5px solid var(--color-border-tertiary)", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <p style={{ margin: 0, fontSize: 11, color: "var(--color-text-tertiary)" }}>PRD SIMRS v1.0 · Dokumen ini merupakan living document dan akan diperbarui seiring perkembangan proyek</p>
          <button onClick={() => sendPrompt("Buatkan saya ERD database untuk SIMRS ini")} style={{ fontSize: 12, padding: "6px 12px", cursor: "pointer" }}>
            Buat ERD Database ↗
          </button>
        </div>
      </main>
    </div>
  );
}

function SectionHeader({ icon, title, num }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: "1.25rem" }}>
      <div style={{ width: 32, height: 32, borderRadius: 8, background: "#0F6E5618", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
        <i className={`ti ${icon}`} style={{ fontSize: 16, color: "#0F6E56" }} aria-hidden />
      </div>
      <div>
        <p style={{ margin: 0, fontSize: 10, color: "var(--color-text-tertiary)", fontFamily: "var(--font-mono)" }}>{num}</p>
        <h2 style={{ margin: 0, fontSize: 16, fontWeight: 500, color: "var(--color-text-primary)" }}>{title}</h2>
      </div>
    </div>
  );
}

function ModuleCard({ module: m }) {
  const [open, setOpen] = useState(false);
  const color = colorMap[m.color] || "#0F6E56";
  return (
    <div style={{ borderRadius: "var(--border-radius-lg)", border: "0.5px solid var(--color-border-tertiary)", background: "var(--color-background-primary)", overflow: "hidden" }}>
      <button onClick={() => setOpen(!open)} style={{ display: "flex", alignItems: "center", gap: 12, width: "100%", padding: "11px 14px", border: "none", cursor: "pointer", background: "transparent", textAlign: "left" }}>
        <div style={{ width: 32, height: 32, borderRadius: 8, background: color + "18", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
          <i className={`ti ${m.icon}`} style={{ fontSize: 16, color }} aria-hidden />
        </div>
        <div style={{ flex: 1 }}>
          <span style={{ fontSize: 10, fontFamily: "var(--font-mono)", color: "var(--color-text-tertiary)" }}>{m.code}</span>
          <p style={{ margin: 0, fontSize: 13, fontWeight: 500, color: "var(--color-text-primary)" }}>{m.title}</p>
        </div>
        <i className={`ti ${open ? "ti-chevron-up" : "ti-chevron-down"}`} style={{ fontSize: 14, color: "var(--color-text-tertiary)", flexShrink: 0 }} aria-hidden />
      </button>
      {open && (
        <div style={{ padding: "0 14px 12px 58px", borderTop: "0.5px solid var(--color-border-tertiary)" }}>
          <ul style={{ margin: "10px 0 0", padding: "0 0 0 16px", display: "flex", flexDirection: "column", gap: 5 }}>
            {m.features.map(f => (
              <li key={f} style={{ fontSize: 12, color: "var(--color-text-secondary)", lineHeight: 1.5 }}>{f}</li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
