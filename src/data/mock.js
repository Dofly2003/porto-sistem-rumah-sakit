export const ROLES = {
  admin:      { label: 'Admin Pendaftaran', dept: 'Front Office',     avatar: 'AS', color: '#185FA5' },
  doctor:     { label: 'Dokter Spesialis',  dept: 'Poli Interna',     avatar: 'AF', color: '#534AB7' },
  pharmacist: { label: 'Apoteker',          dept: 'Instalasi Farmasi', avatar: 'AP', color: '#3B6D11' },
  cashier:    { label: 'Kasir',             dept: 'Kasir RJ',          avatar: 'KA', color: '#BA7517' },
  manager:    { label: 'Manajemen RS',      dept: 'Direksi',           avatar: 'MR', color: '#A32D2D' },
};

export const USERS = {
  admin:      { name: 'Sari Astuti, A.Md',         ...ROLES.admin },
  doctor:     { name: 'dr. Ahmad Fauzi, Sp.PD',    ...ROLES.doctor },
  pharmacist: { name: 'Putri Rahayu, S.Farm, Apt.', ...ROLES.pharmacist },
  cashier:    { name: 'Andri Setiawan',             ...ROLES.cashier },
  manager:    { name: 'drg. Maria Indah, MARS',     ...ROLES.manager },
};

export const patients = [
  { id:'P001', rm:'RM-2026-008341', nik:'3578012501990001', name:'Budi Santoso',       age:36, gender:'L', phone:'0812-3456-7890', address:'Jl. Raya Darmo No.12, Surabaya', blood:'O',  insurance:'BPJS',  bpjsNo:'0001-2345-6789-0001', bpjsClass:'II',  allergy:'Penisilin' },
  { id:'P002', rm:'RM-2026-007812', nik:'3578016805750003', name:'Siti Rahayu',         age:51, gender:'P', phone:'0856-7890-1234', address:'Jl. Pemuda No.45, Surabaya',      blood:'A',  insurance:'BPJS',  bpjsNo:'0001-3456-7890-0002', bpjsClass:'I',   allergy:'-' },
  { id:'P003', rm:'RM-2026-007654', nik:'3578011204700002', name:'Hendra Wijaya',       age:56, gender:'L', phone:'0821-5678-9012', address:'Jl. Basuki Rahmat No.88',         blood:'B',  insurance:'Umum',  bpjsNo:'-',                   bpjsClass:'-',   allergy:'Sulfa' },
  { id:'P004', rm:'RM-2026-008102', nik:'3578013007880004', name:'Dewi Lestari',         age:38, gender:'P', phone:'0813-2345-6789', address:'Jl. Diponegoro No.23, Sidoarjo',  blood:'AB', insurance:'BPJS',  bpjsNo:'0001-4567-8901-0003', bpjsClass:'II',  allergy:'-' },
  { id:'P005', rm:'RM-2026-008215', nik:'3578010508650001', name:'Retno Wulandari',      age:61, gender:'P', phone:'0878-9012-3456', address:'Jl. Gubeng No.10, Surabaya',       blood:'O',  insurance:'BPJS',  bpjsNo:'0001-5678-9012-0004', bpjsClass:'I',   allergy:'-' },
  { id:'P006', rm:'RM-2026-007300', nik:'3578011503690002', name:'Suparman',             age:57, gender:'L', phone:'0852-3456-7890', address:'Jl. Ahmad Yani No.156',            blood:'A',  insurance:'Umum',  bpjsNo:'-',                   bpjsClass:'-',   allergy:'-' },
];

export const queues = [
  { no:'012', name:'Budi Santoso',   insurance:'BPJS Kls II', type:'RJ Baru',   status:'serving', time:'08:45' },
  { no:'013', name:'Siti Rahayu',    insurance:'BPJS Kls I',  type:'Kontrol DM',status:'next',    time:'09:10' },
  { no:'014', name:'Hendra Wijaya',  insurance:'Umum',         type:'RJ Baru',   status:'waiting', time:'09:25' },
  { no:'015', name:'Dewi Lestari',   insurance:'BPJS Kls II', type:'Kontrol HT',status:'waiting', time:'09:40' },
  { no:'016', name:'Ahmad Ghazali',  insurance:'BPJS Kls III',type:'Kontrol',   status:'waiting', time:'09:55' },
  { no:'017', name:'Rina Susanti',   insurance:'Umum',         type:'RJ Baru',   status:'waiting', time:'10:10' },
];

export const labPendingReview = [
  { id:'L001', type:'critical', patient:'Budi Santoso',  test:'HbA1c',         result:'12.4 %',          flag:'Kritis ↑',  time:'08:30' },
  { id:'L002', type:'warning',  patient:'Hendra Wijaya', test:'Ureum',         result:'78 mg/dL',        flag:'Tinggi ↑',  time:'07:55' },
  { id:'L003', type:'normal',   patient:'Dewi Lestari',  test:'Darah Rutin',   result:'Normal',          flag:'Normal',    time:'07:40' },
];

export const treatedToday = [
  { no:'A-001', name:'Retno Wulandari', age:61, gender:'P', insurance:'BPJS Kls I',  dx:'Hipertensi (I10)',      action:'Konsultasi, E-Resep', rmeStatus:'done' },
  { no:'A-002', name:'Suparman',         age:57, gender:'L', insurance:'Umum',         dx:'DM Tipe 2 (E11)',        action:'Lab, E-Resep, Rujukan', rmeStatus:'done' },
  { no:'A-003', name:'Ahmad Ghazali',    age:49, gender:'L', insurance:'BPJS Kls III', dx:'Dyspepsia (K30)',        action:'Konsultasi, E-Resep', rmeStatus:'draft' },
  { no:'A-011', name:'Maya Fitrianti',   age:38, gender:'P', insurance:'BPJS Kls II',  dx:'Anemia (D64)',           action:'Lab', rmeStatus:'draft' },
];

export const prescriptions = [
  {
    id:'RES-2026-0892', patient:'Budi Santoso', poly:'Poli Interna', doctor:'dr. Ahmad Fauzi, Sp.PD',
    itemCount:3, insurance:'BPJS Kls II', status:'processing',
    items:[
      { name:'Metformin 500 mg',     dosage:'2×1 tab sesudah makan', qty:60, stock:320, stockStatus:'ok' },
      { name:'Glibenclamide 5 mg',   dosage:'1×1 tab pagi hari',     qty:30, stock:180, stockStatus:'ok' },
      { name:'Amlodipine 5 mg',      dosage:'1×1 tab malam hari',    qty:30, stock:8,   stockStatus:'low' },
    ],
  },
  {
    id:'RES-2026-0891', patient:'Siti Rahayu',  poly:'Poli Interna', doctor:'dr. Ahmad Fauzi, Sp.PD',
    itemCount:5, insurance:'BPJS Kls I',  status:'waiting',
    items:[
      { name:'Metformin 850 mg',     dosage:'2×1 tab sesudah makan', qty:60, stock:240, stockStatus:'ok' },
      { name:'Sitagliptin 100 mg',   dosage:'1×1 tab pagi',          qty:30, stock:60,  stockStatus:'ok' },
      { name:'Lisinopril 5 mg',      dosage:'1×1 tab pagi',          qty:30, stock:120, stockStatus:'ok' },
      { name:'Atorvastatin 20 mg',   dosage:'1×1 tab malam',         qty:30, stock:90,  stockStatus:'ok' },
      { name:'Aspirin 80 mg',        dosage:'1×1 tab pagi',          qty:30, stock:0,   stockStatus:'empty' },
    ],
  },
  {
    id:'RES-2026-0890', patient:'Hendra Wijaya', poly:'Poli Umum', doctor:'dr. Rina Susanti, Sp.PD',
    itemCount:2, insurance:'Umum', status:'waiting',
    items:[
      { name:'Omeprazole 20 mg',    dosage:'1×1 tab sebelum makan', qty:30, stock:200, stockStatus:'ok' },
      { name:'Antasida Suspensi',   dosage:'3×15ml ac',             qty:3,  stock:45,  stockStatus:'ok' },
    ],
  },
];

export const invoice = {
  id:'INV-2026-001234',
  patient:{ name:'Budi Santoso', rm:'RM-2026-008341', poly:'Poli Interna', insurance:'BPJS Kelas II' },
  sepNo:'0001234567890-2306260001',
  status:'unpaid',
  items:[
    { desc:'Jasa Konsultasi Dokter Spesialis', type:'Tindakan', qty:1,  price:250000  },
    { desc:'Administrasi Rawat Jalan',         type:'Admin',     qty:1,  price:25000   },
    { desc:'Pemeriksaan HbA1c',                type:'Lab',       qty:1,  price:120000  },
    { desc:'Metformin 500mg (60 tab)',          type:'Obat',      qty:60, price:1200   },
    { desc:'Glibenclamide 5mg (30 tab)',        type:'Obat',      qty:30, price:800    },
    { desc:'Amlodipine 5mg (30 tab)',           type:'Obat',      qty:30, price:1500   },
  ],
  subtotal:536000,
  coveredBPJS:536000,
  netAmount:0,
};

export const igdPatients = [
  { id:'IGD-001', name:'Pak Joko Widodo',  age:62, gender:'L', triageLevel:1, complaint:'Nyeri dada berat, sesak nafas akut', arrival:'08:15', bp:'180/110', pulse:102, temp:36.8, spo2:91, status:'treatment', doctor:'dr. Ahmad Fauzi, Sp.PD' },
  { id:'IGD-002', name:'Ibu Sari Utami',   age:45, gender:'P', triageLevel:2, complaint:'Penurunan kesadaran mendadak',       arrival:'08:32', bp:'90/60',  pulse:118, temp:38.9, spo2:96, status:'treatment', doctor:'dr. Budi Hartono' },
  { id:'IGD-003', name:'Adi Nugroho',       age:28, gender:'L', triageLevel:3, complaint:'Fraktur radius kiri akibat jatuh',   arrival:'08:55', bp:'125/80', pulse:88,  temp:36.5, spo2:99, status:'waiting',  doctor:'-' },
  { id:'IGD-004', name:'Ibu Ratna Dewi',   age:55, gender:'P', triageLevel:3, complaint:'Mual muntah hebat, dehidrasi',        arrival:'09:10', bp:'130/85', pulse:94,  temp:37.2, spo2:98, status:'waiting',  doctor:'-' },
  { id:'IGD-005', name:'Pak Wirawan',       age:70, gender:'L', triageLevel:2, complaint:'Stroke iskemik onset < 4 jam',        arrival:'09:25', bp:'170/100',pulse:78,  temp:36.9, spo2:95, status:'treatment', doctor:'dr. Ahmad Fauzi, Sp.PD' },
  { id:'IGD-006', name:'Dina Pratiwi',      age:22, gender:'P', triageLevel:4, complaint:'Demam 3 hari, batuk pilek',           arrival:'09:40', bp:'118/75', pulse:82,  temp:38.1, spo2:99, status:'waiting',  doctor:'-' },
  { id:'IGD-007', name:'Rizky Firmansyah', age:19, gender:'L', triageLevel:5, complaint:'Gatal-gatal alergi ringan',            arrival:'09:55', bp:'120/78', pulse:76,  temp:36.7, spo2:99, status:'waiting',  doctor:'-' },
];

export const labOrders = [
  { id:'LAB-2026-0421', patient:'Budi Santoso',    doctor:'dr. Ahmad Fauzi', ordered:'08:00', tests:['HbA1c','GDP','GD2PP'],                       status:'resulted',   priority:'routine' },
  { id:'LAB-2026-0422', patient:'Hendra Wijaya',   doctor:'dr. Ahmad Fauzi', ordered:'08:15', tests:['Ureum','Kreatinin','SGOT','SGPT'],             status:'processing', priority:'routine' },
  { id:'LAB-2026-0423', patient:'Pak Joko Widodo', doctor:'dr. Ahmad Fauzi', ordered:'08:20', tests:['Troponin I','CKMB','Darah Rutin','PT/APTT'],   status:'processing', priority:'cito' },
  { id:'LAB-2026-0424', patient:'Dewi Lestari',    doctor:'dr. Rina Susanti',ordered:'08:30', tests:['Darah Rutin','CRP'],                           status:'collected',  priority:'routine' },
  { id:'LAB-2026-0425', patient:'Siti Rahayu',     doctor:'dr. Ahmad Fauzi', ordered:'08:45', tests:['HbA1c','Profil Lipid','Ureum','Kreatinin'],    status:'ordered',    priority:'routine' },
  { id:'LAB-2026-0426', patient:'Ibu Sari Utami',  doctor:'dr. Budi Hartono',ordered:'08:50', tests:['Glukosa Darah','Elektrolit','Analisa Gas Darah'],status:'ordered',  priority:'cito' },
];

export const labResults = [
  { id:'R001', patient:'Budi Santoso',  test:'HbA1c',           result:'12.4', unit:'%',       refRange:'4.0–5.6',  flagType:'critical', time:'08:30' },
  { id:'R002', patient:'Budi Santoso',  test:'Gula Darah Puasa',result:'284',  unit:'mg/dL',   refRange:'70–100',   flagType:'critical', time:'08:30' },
  { id:'R003', patient:'Budi Santoso',  test:'Gula Darah 2PP',  result:'356',  unit:'mg/dL',   refRange:'<140',     flagType:'critical', time:'08:30' },
  { id:'R004', patient:'Hendra Wijaya', test:'Ureum',            result:'78',   unit:'mg/dL',   refRange:'10–50',    flagType:'warning',  time:'07:55' },
  { id:'R005', patient:'Hendra Wijaya', test:'Kreatinin',        result:'1.8',  unit:'mg/dL',   refRange:'0.6–1.2',  flagType:'warning',  time:'07:55' },
  { id:'R006', patient:'Dewi Lestari',  test:'Hemoglobin',       result:'11.2', unit:'g/dL',    refRange:'12–16',    flagType:'warning',  time:'07:40' },
  { id:'R007', patient:'Dewi Lestari',  test:'Leukosit',         result:'8200', unit:'/µL',      refRange:'4000–10000',flagType:'normal',  time:'07:40' },
  { id:'R008', patient:'Dewi Lestari',  test:'Trombosit',        result:'342000',unit:'/µL',     refRange:'150000–450000',flagType:'normal',time:'07:40'},
];

export const radiologyOrders = [
  { id:'RAD-2026-0201', patient:'Adi Nugroho',    doctor:'dr. Budi Hartono', modality:'X-Ray',   body:'Antebrachii Sin AP/Lat',  ordered:'08:55', status:'waiting',    priority:'routine', radiologist:'-' },
  { id:'RAD-2026-0202', patient:'Pak Joko Widodo',doctor:'dr. Ahmad Fauzi',  modality:'EKG',      body:'12-Lead EKG',              ordered:'08:20', status:'done',       priority:'cito',    radiologist:'dr. Dewi, Sp.Rad' },
  { id:'RAD-2026-0203', patient:'Pak Wirawan',    doctor:'dr. Ahmad Fauzi',  modality:'CT-Scan',  body:'Kepala non-kontras',        ordered:'09:25', status:'processing', priority:'cito',    radiologist:'-' },
  { id:'RAD-2026-0204', patient:'Hendra Wijaya',  doctor:'dr. Ahmad Fauzi',  modality:'USG',      body:'Abdomen lengkap',           ordered:'08:15', status:'done',       priority:'routine', radiologist:'dr. Dewi, Sp.Rad' },
  { id:'RAD-2026-0205', patient:'Siti Rahayu',    doctor:'dr. Ahmad Fauzi',  modality:'X-Ray',   body:'Thorax PA',                 ordered:'08:45', status:'waiting',    priority:'routine', radiologist:'-' },
  { id:'RAD-2026-0206', patient:'Dewi Lestari',   doctor:'dr. Rina Susanti', modality:'USG',      body:'Pelvis / Obstetri',         ordered:'09:00', status:'waiting',    priority:'routine', radiologist:'-' },
];

export const inpatients = [
  { id:'IP001', name:'Pak Wirawan',    age:70, gender:'L', rm:'RM-2026-007001', ward:'ICU',    bed:'ICU-01', admission:'20 Jun', dx:'Stroke Iskemik (I63)',      doctor:'dr. Ahmad Fauzi, Sp.PD', insurance:'BPJS Kls I',  day:3, status:'critical' },
  { id:'IP002', name:'Ibu Mariyam',   age:65, gender:'P', rm:'RM-2026-007102', ward:'ICU',    bed:'ICU-03', admission:'21 Jun', dx:'GJK Akut (I50)',             doctor:'dr. Ahmad Fauzi, Sp.PD', insurance:'BPJS Kls II', day:2, status:'critical' },
  { id:'IP003', name:'Budi Hartono',  age:48, gender:'L', rm:'RM-2026-007234', ward:'Interna',bed:'INT-05A',admission:'19 Jun', dx:'DM + Ulkus Diabetik (E11)',  doctor:'dr. Ahmad Fauzi, Sp.PD', insurance:'BPJS Kls III',day:4, status:'stable' },
  { id:'IP004', name:'Sari Dewi',     age:35, gender:'P', rm:'RM-2026-007345', ward:'Interna',bed:'INT-08B',admission:'22 Jun', dx:'Demam Tifoid (A01)',          doctor:'dr. Rina Susanti',        insurance:'BPJS Kls II', day:1, status:'stable' },
  { id:'IP005', name:'Agus Prayitno', age:52, gender:'L', rm:'RM-2026-007456', ward:'Bedah',  bed:'BDH-02', admission:'21 Jun', dx:'Post-op Appendektomi (K35)', doctor:'dr. Susanto, Sp.B',       insurance:'Umum',        day:2, status:'stable' },
  { id:'IP006', name:'Ratna Sari',    age:29, gender:'P', rm:'RM-2026-007567', ward:'Obgyn',  bed:'OBG-01', admission:'23 Jun', dx:'Post-SC (O82)',               doctor:'dr. Linda, Sp.OG',        insurance:'BPJS Kls I',  day:0, status:'stable' },
  { id:'IP007', name:'Bambang Eko',   age:61, gender:'L', rm:'RM-2026-007678', ward:'Interna',bed:'INT-12A',admission:'18 Jun', dx:'CKD Stage 4 (N18)',          doctor:'dr. Ahmad Fauzi, Sp.PD', insurance:'BPJS Kls II', day:5, status:'monitoring' },
  { id:'IP008', name:'Nadhira',       age:7,  gender:'P', rm:'RM-2026-007789', ward:'Anak',   bed:'ANK-03', admission:'22 Jun', dx:'Bronkopneumonia (J18)',       doctor:'dr. Eko, Sp.A',           insurance:'BPJS Kls I',  day:1, status:'stable' },
  { id:'IP009', name:'Pak Joko Widodo',age:62,gender:'L', rm:'RM-2026-007890', ward:'ICU',    bed:'ICU-05', admission:'23 Jun', dx:'ACS/NSTEMI (I21)',           doctor:'dr. Ahmad Fauzi, Sp.PD', insurance:'Asuransi',    day:0, status:'critical' },
  { id:'IP010', name:'Candra Putra',  age:40, gender:'L', rm:'RM-2026-007901', ward:'Bedah',  bed:'BDH-05', admission:'22 Jun', dx:'Hernia Inguinal (K40)',       doctor:'dr. Susanto, Sp.B',       insurance:'Umum',        day:1, status:'stable' },
];

export const doctorSchedule = [
  { doctor:'dr. Ahmad Fauzi, Sp.PD',   specialty:'Poli Interna',  schedule:[
    { day:'Sen', sessions:[{time:'08:00–12:00', quota:20, booked:18}] },
    { day:'Sel', sessions:[{time:'08:00–12:00', quota:20, booked:12}] },
    { day:'Rab', sessions:[{time:'08:00–12:00', quota:20, booked:20},{time:'13:00–16:00', quota:10, booked:6}] },
    { day:'Kam', sessions:[{time:'08:00–12:00', quota:20, booked:15}] },
    { day:'Jum', sessions:[{time:'08:00–11:00', quota:15, booked:15}] },
    { day:'Sab', sessions:[] },
    { day:'Min', sessions:[] },
  ]},
  { doctor:'dr. Rina Susanti, Sp.PD',  specialty:'Poli Umum',     schedule:[
    { day:'Sen', sessions:[{time:'13:00–16:00', quota:15, booked:10}] },
    { day:'Sel', sessions:[{time:'08:00–12:00', quota:20, booked:20}] },
    { day:'Rab', sessions:[] },
    { day:'Kam', sessions:[{time:'13:00–16:00', quota:15, booked:8}] },
    { day:'Jum', sessions:[{time:'08:00–12:00', quota:20, booked:5}] },
    { day:'Sab', sessions:[{time:'08:00–11:00', quota:10, booked:10}] },
    { day:'Min', sessions:[] },
  ]},
  { doctor:'dr. Susanto, Sp.B',         specialty:'Poli Bedah',    schedule:[
    { day:'Sen', sessions:[{time:'08:00–12:00', quota:15, booked:15}] },
    { day:'Sel', sessions:[] },
    { day:'Rab', sessions:[{time:'08:00–12:00', quota:15, booked:9}] },
    { day:'Kam', sessions:[] },
    { day:'Jum', sessions:[{time:'08:00–12:00', quota:15, booked:12}] },
    { day:'Sab', sessions:[] },
    { day:'Min', sessions:[] },
  ]},
  { doctor:'dr. Linda, Sp.OG',          specialty:'Poli Obgyn',    schedule:[
    { day:'Sen', sessions:[{time:'08:00–12:00', quota:18, booked:16},{time:'13:00–15:00', quota:10, booked:4}] },
    { day:'Sel', sessions:[{time:'08:00–12:00', quota:18, booked:18}] },
    { day:'Rab', sessions:[{time:'13:00–16:00', quota:12, booked:7}] },
    { day:'Kam', sessions:[{time:'08:00–12:00', quota:18, booked:18}] },
    { day:'Jum', sessions:[] },
    { day:'Sab', sessions:[{time:'08:00–11:00', quota:12, booked:9}] },
    { day:'Min', sessions:[] },
  ]},
  { doctor:'dr. Eko, Sp.A',             specialty:'Poli Anak',     schedule:[
    { day:'Sen', sessions:[{time:'08:00–12:00', quota:25, booked:22}] },
    { day:'Sel', sessions:[{time:'08:00–12:00', quota:25, booked:25}] },
    { day:'Rab', sessions:[{time:'08:00–12:00', quota:25, booked:18}] },
    { day:'Kam', sessions:[{time:'08:00–12:00', quota:25, booked:23}] },
    { day:'Jum', sessions:[{time:'08:00–11:00', quota:15, booked:15}] },
    { day:'Sab', sessions:[] },
    { day:'Min', sessions:[] },
  ]},
  { doctor:'dr. Dewi, Sp.Rad',          specialty:'Radiologi',     schedule:[
    { day:'Sen', sessions:[{time:'07:30–14:00', quota:30, booked:24}] },
    { day:'Sel', sessions:[{time:'07:30–14:00', quota:30, booked:28}] },
    { day:'Rab', sessions:[{time:'07:30–14:00', quota:30, booked:20}] },
    { day:'Kam', sessions:[{time:'07:30–14:00', quota:30, booked:26}] },
    { day:'Jum', sessions:[{time:'07:30–12:00', quota:20, booked:18}] },
    { day:'Sab', sessions:[] },
    { day:'Min', sessions:[] },
  ]},
];

export const sirsData = {
  period:'Juni 2026',
  reports:[
    { code:'RL 1.1', name:'Data Dasar RS',           status:'submitted',  date:'01 Jun', records:1   },
    { code:'RL 1.2', name:'Indikator Pelayanan',      status:'submitted',  date:'05 Jun', records:12  },
    { code:'RL 1.3', name:'Fasilitas Tempat Tidur',   status:'submitted',  date:'05 Jun', records:5   },
    { code:'RL 2',   name:'Ketenagaan',               status:'submitted',  date:'07 Jun', records:124 },
    { code:'RL 3.1', name:'Rawat Inap',               status:'draft',      date:'-',      records:0   },
    { code:'RL 3.2', name:'Rawat Darurat',            status:'draft',      date:'-',      records:0   },
    { code:'RL 3.3', name:'Rawat Jalan',              status:'draft',      date:'-',      records:0   },
    { code:'RL 4a',  name:'Morbiditas Rawat Inap',    status:'not_started',date:'-',      records:0   },
    { code:'RL 4b',  name:'Morbiditas Rawat Jalan',   status:'not_started',date:'-',      records:0   },
    { code:'RL 5',   name:'Pengunjung RS',             status:'not_started',date:'-',      records:0   },
    { code:'RL 6',   name:'Kematian',                 status:'not_started',date:'-',      records:0   },
  ],
  summary:{ kunjunganRJ:3842, kunjunganRI:248, kunjunganIGD:412, totalPasien:4502 },
};

export const analytic = {
  bor:78.4,   // Bed Occupancy Rate
  alos:4.2,   // Average Length of Stay
  kunjunganHariIni:187,
  kunjunganBulan:3842,
  pasienRawatInap:62,
  pendapatanHariIni:48_750_000,
  pendapatanBulan:1_245_800_000,
  claimBPJS:{ pending:23, approved:198, rejected:4 },
  topDiagnosis:[
    { code:'I10',  name:'Hipertensi Esensial',    count:342 },
    { code:'E11',  name:'DM Tipe 2',               count:298 },
    { code:'J06',  name:'ISPA',                    count:187 },
    { code:'K30',  name:'Dispepsia',               count:143 },
    { code:'M54',  name:'Nyeri Punggung',           count:98  },
  ],
  bedsStatus:[
    { ward:'ICU',     total:12, occupied:10, pct:83 },
    { ward:'Interna', total:40, occupied:32, pct:80 },
    { ward:'Bedah',   total:28, occupied:18, pct:64 },
    { ward:'Anak',    total:24, occupied:14, pct:58 },
    { ward:'Obgyn',   total:20, occupied:16, pct:80 },
  ],
  weeklyVisit:[ 154, 187, 201, 178, 234, 210, 187 ],
};
