import { useState } from 'react'
import { patients } from '../data/mock'

const POLYCLINICS = ['Poli Umum', 'Poli Interna / Penyakit Dalam', 'Poli Jantung', 'Poli Saraf', 'Poli Ortopedi', 'Poli Mata', 'Poli THT', 'Poli Anak']
const DOCTORS = {
  'Poli Umum': ['dr. Budi Santosa', 'dr. Rina Wahyu'],
  'Poli Interna / Penyakit Dalam': ['dr. Ahmad Fauzi, Sp.PD', 'dr. Sari Dewi, Sp.PD'],
  'Poli Jantung': ['dr. Hendra Wijaya, Sp.JP'],
  'Poli Saraf': ['dr. Maya Kusuma, Sp.S'],
  'Poli Ortopedi': ['dr. Rizky Aditya, Sp.OT'],
  'Poli Mata': ['dr. Lestari, Sp.M'],
  'Poli THT': ['dr. Agus Pratama, Sp.THT'],
  'Poli Anak': ['dr. Nita Rahayu, Sp.A'],
}

const STEPS = ['Verifikasi NIK', 'Data Pasien', 'Poli & Dokter', 'Konfirmasi']

const TODAY_REG = [
  { no:'A-001', rm:'RM-2026-007001', name:'Retno Wulandari',  age:61, insurance:'BPJS Kls I',  poly:'Poli Interna', doctor:'dr. Ahmad Fauzi, Sp.PD', time:'07:32', status:'done' },
  { no:'A-002', rm:'RM-2026-007002', name:'Suparman',          age:57, insurance:'Umum',         poly:'Poli Umum',    doctor:'dr. Budi Santosa',        time:'07:48', status:'done' },
  { no:'A-003', rm:'RM-2026-007003', name:'Ahmad Ghazali',    age:49, insurance:'BPJS Kls III', poly:'Poli Umum',    doctor:'dr. Rina Wahyu',           time:'08:05', status:'serving' },
  { no:'A-004', rm:'RM-2026-007004', name:'Maya Fitrianti',   age:38, insurance:'BPJS Kls II',  poly:'Poli Interna', doctor:'dr. Ahmad Fauzi, Sp.PD', time:'08:20', status:'waiting' },
  { no:'A-005', rm:'RM-2026-008100', name:'Bambang Eko',       age:61, insurance:'BPJS Kls II',  poly:'Poli Jantung', doctor:'dr. Hendra Wijaya, Sp.JP',time:'08:35', status:'waiting' },
  { no:'A-006', rm:'RM-2026-008200', name:'Ibu Handayani',    age:54, insurance:'Asuransi',      poly:'Poli Mata',    doctor:'dr. Lestari, Sp.M',        time:'08:40', status:'waiting' },
]

export default function RegistrationPage() {
  const [mainTab, setMainTab] = useState('new')
  const [step, setStep] = useState(0)
  const [nikInput, setNikInput] = useState('')
  const [nikVerified, setNikVerified] = useState(false)
  const [verifying, setVerifying] = useState(false)
  const [form, setForm] = useState({
    nik: '', rm: 'RM-2026-008342', name: '', dob: '', gender: 'L',
    blood: '', address: '', phone: '', email: '',
    insurance: 'BPJS Kesehatan', bpjsNo: '', bpjsClass: 'II',
    poly: 'Poli Interna / Penyakit Dalam', doctor: 'dr. Ahmad Fauzi, Sp.PD',
    visitType: 'Rawat Jalan Baru',
  })
  const [submitted, setSubmitted] = useState(false)

  // Cari Pasien
  const [searchQuery, setSearchQuery] = useState('')
  const [searchResult, setSearchResult] = useState(null)
  const [searching, setSearching] = useState(false)

  const set = (k, v) => setForm(p => ({ ...p, [k]: v }))

  const verifyNik = () => {
    if (nikInput.length !== 16) return
    setVerifying(true)
    setTimeout(() => {
      setVerifying(false)
      setNikVerified(true)
      setForm(p => ({ ...p, nik: nikInput, name: 'Antonius Budi Prasetyo', dob: '1988-07-14', gender: 'L', address: 'Jl. Mayjend Sungkono No.45, Surabaya, Jawa Timur' }))
      setStep(1)
    }, 1200)
  }

  const doSearch = () => {
    if (!searchQuery.trim()) return
    setSearching(true)
    setTimeout(() => {
      const q = searchQuery.toLowerCase()
      const found = patients.filter(p =>
        p.name.toLowerCase().includes(q) || p.nik.includes(q) || p.rm.toLowerCase().includes(q)
      )
      setSearchResult(found)
      setSearching(false)
    }, 700)
  }

  const loadPatientForRevisit = (p) => {
    setForm(f => ({
      ...f, nik: p.nik, rm: p.rm, name: p.name,
      insurance: p.insurance === 'BPJS' ? 'BPJS Kesehatan' : p.insurance,
      bpjsNo: p.bpjsNo || '', bpjsClass: p.bpjsClass || 'II',
    }))
    setNikVerified(true)
    setStep(2)
    setMainTab('new')
    setSearchQuery('')
    setSearchResult(null)
  }

  const doctors = DOCTORS[form.poly] || []

  if (submitted) {
    return (
      <div style={{ height:'100%', display:'flex', flexDirection:'column' }}>
        <div className="page-header">
          <div><div className="page-title">Registrasi Pasien</div><div className="page-sub">Senin, 23 Juni 2026</div></div>
        </div>
        <div style={{ flex:1, display:'flex', alignItems:'center', justifyContent:'center', flexDirection:'column', gap:16 }}>
          <div style={{ width:56, height:56, borderRadius:'50%', background:'var(--teal-light)', display:'flex', alignItems:'center', justifyContent:'center', fontSize:28 }}>✓</div>
          <div style={{ textAlign:'center' }}>
            <p style={{ fontSize:16, fontWeight:600, marginBottom:4 }}>Pendaftaran Berhasil!</p>
            <p style={{ fontSize:12, color:'var(--muted)' }}>Nomor Antrian: <strong style={{ color:'var(--teal)', fontSize:18 }}>A-019</strong> · {form.poly}</p>
          </div>
          <div className="card" style={{ maxWidth:360, width:'100%' }}>
            <div className="card-body" style={{ padding:16 }}>
              {[['No. RM', form.rm],['Pasien', form.name],['Poli', form.poly],['Dokter', form.doctor],['Jaminan', form.insurance],['No. Antrian', 'A-019']].map(([k,v]) => (
                <div key={k} style={{ display:'flex', justifyContent:'space-between', fontSize:12, padding:'4px 0', borderBottom:'1px solid var(--border)' }}>
                  <span style={{ color:'var(--muted)' }}>{k}</span>
                  <span style={{ fontWeight: k==='No. Antrian' ? 700 : 500, color: k==='No. Antrian' ? 'var(--teal)' : 'inherit' }}>{v}</span>
                </div>
              ))}
            </div>
          </div>
          <div style={{ display:'flex', gap:8 }}>
            <button className="btn btn-secondary" onClick={() => { setSubmitted(false); setStep(0); setNikVerified(false); setNikInput(''); setForm(f => ({ ...f, name:'', nik:'', dob:'', address:'', phone:'', email:'' })) }}>
              Daftar Pasien Baru
            </button>
            <button className="btn btn-primary">🖨️ Cetak Kartu Antrian</button>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div style={{ height:'100%', display:'flex', flexDirection:'column' }}>
      <div className="page-header">
        <div>
          <div className="page-title">Registrasi Pasien</div>
          <div className="page-sub">Senin, 23 Juni 2026 · Rawat Jalan · {TODAY_REG.length} terdaftar hari ini</div>
        </div>
        <div className="header-actions">
          <span className="badge badge-teal">{TODAY_REG.filter(r=>r.status==='serving').length} Dilayani</span>
          <span className="badge badge-amber">{TODAY_REG.filter(r=>r.status==='waiting').length} Menunggu</span>
        </div>
      </div>

      <div className="page-body">
        <div className="tab-bar">
          {[['new','📝 Pasien Baru'],['search','🔍 Cari Pasien Lama'],['today','📋 Daftar Hari Ini']].map(([id,label]) => (
            <button key={id} className={`tab-pill ${mainTab===id?'active':''}`} onClick={() => setMainTab(id)}>{label}</button>
          ))}
        </div>

        {/* PASIEN BARU */}
        {mainTab === 'new' && (
          <>
            <div className="stepper">
              {STEPS.map((s, i) => (
                <div key={s} style={{ display:'flex', alignItems:'center', flex: i < STEPS.length - 1 ? 1 : 'initial' }}>
                  <div className="step">
                    <div className={`step-circle ${i < step ? 'done' : i === step ? 'active' : ''}`}>{i < step ? '✓' : i + 1}</div>
                    <span className={`step-label ${i < step ? 'done' : i === step ? 'active' : ''}`}>{s}</span>
                  </div>
                  {i < STEPS.length - 1 && <div className={`step-line ${i < step ? 'done' : ''}`} />}
                </div>
              ))}
            </div>

            {step === 0 && (
              <div className="card mb-4">
                <div className="card-header"><span className="card-title">Verifikasi NIK via Dukcapil</span></div>
                <div className="card-body">
                  <div style={{ display:'flex', gap:10, maxWidth:480 }}>
                    <input className="form-input" placeholder="Masukkan 16 digit NIK" maxLength={16} value={nikInput}
                      onChange={e => setNikInput(e.target.value.replace(/\D/g, ''))} style={{ flex:1 }} />
                    <button className="btn btn-primary" onClick={verifyNik} disabled={nikInput.length !== 16 || verifying}>
                      {verifying ? 'Memverifikasi...' : '🔍 Verifikasi'}
                    </button>
                  </div>
                  <p className="form-hint" style={{ marginTop:8 }}>Data nama & alamat akan diisi otomatis dari database Dukcapil</p>
                  <div className="divider" />
                  <p style={{ fontSize:11, color:'var(--muted)' }}>Atau <button className="btn btn-secondary btn-sm" style={{ marginLeft:6 }} onClick={() => setMainTab('search')}>Cari Pasien Lama</button> jika sudah pernah berobat</p>
                </div>
              </div>
            )}

            {step >= 1 && (
              <>
                {nikVerified && (
                  <div className="alert alert-success mb-3">
                    <span>✓</span>
                    <span>NIK <strong>{form.nik || 'pasien lama'}</strong> terverifikasi. Data identitas telah diisi otomatis.</span>
                  </div>
                )}
                <div className="card mb-4">
                  <div className="card-header"><span className="card-title">Data Identitas Pasien</span><span className="badge badge-blue">Pasien {nikVerified && form.rm !== 'RM-2026-008342' ? 'Lama' : 'Baru'}</span></div>
                  <div className="card-body">
                    <div className="form-section">
                      <div className="form-grid-3">
                        <div className="form-group">
                          <label className="form-label">NIK <span className="req">*</span></label>
                          <input className={`form-input ${nikVerified?'filled':''}`} value={form.nik} readOnly={nikVerified} onChange={e=>set('nik',e.target.value)} placeholder="16 digit NIK" />
                          {nikVerified && <span className="form-hint">✓ Terverifikasi</span>}
                        </div>
                        <div className="form-group">
                          <label className="form-label">No. Rekam Medis</label>
                          <input className="form-input disabled" value={form.rm} readOnly />
                          <span className="form-hint">Auto-generate</span>
                        </div>
                        <div className="form-group">
                          <label className="form-label">Nama Lengkap <span className="req">*</span></label>
                          <input className={`form-input ${nikVerified?'filled':''}`} value={form.name} onChange={e=>set('name',e.target.value)} placeholder="Sesuai KTP" />
                        </div>
                        <div className="form-group">
                          <label className="form-label">Tanggal Lahir <span className="req">*</span></label>
                          <input className={`form-input ${nikVerified?'filled':''}`} type="date" value={form.dob} onChange={e=>set('dob',e.target.value)} />
                        </div>
                        <div className="form-group">
                          <label className="form-label">Jenis Kelamin <span className="req">*</span></label>
                          <select className="form-input" value={form.gender} onChange={e=>set('gender',e.target.value)}>
                            <option value="L">Laki-laki</option>
                            <option value="P">Perempuan</option>
                          </select>
                        </div>
                        <div className="form-group">
                          <label className="form-label">Golongan Darah</label>
                          <select className="form-input" value={form.blood} onChange={e=>set('blood',e.target.value)}>
                            <option value="">— Pilih —</option>
                            {['A','B','AB','O'].map(b=><option key={b}>{b}</option>)}
                          </select>
                        </div>
                        <div className="form-group form-full">
                          <label className="form-label">Alamat Lengkap <span className="req">*</span></label>
                          <input className={`form-input ${nikVerified?'filled':''}`} value={form.address} onChange={e=>set('address',e.target.value)} placeholder="Jl. ..." />
                        </div>
                        <div className="form-group">
                          <label className="form-label">No. Telepon <span className="req">*</span></label>
                          <input className="form-input" value={form.phone} onChange={e=>set('phone',e.target.value)} placeholder="08xx-xxxx-xxxx" />
                        </div>
                        <div className="form-group">
                          <label className="form-label">Email</label>
                          <input className="form-input" type="email" value={form.email} onChange={e=>set('email',e.target.value)} placeholder="opsional@email.com" />
                        </div>
                      </div>
                    </div>
                    <div className="form-section">
                      <div className="form-section-title">Jaminan Kesehatan</div>
                      <div className="form-grid-3">
                        <div className="form-group">
                          <label className="form-label">Jenis Jaminan <span className="req">*</span></label>
                          <select className="form-input" value={form.insurance} onChange={e=>set('insurance',e.target.value)}>
                            <option>BPJS Kesehatan</option>
                            <option>Umum (Bayar Sendiri)</option>
                            <option>Asuransi Swasta</option>
                          </select>
                        </div>
                        {form.insurance === 'BPJS Kesehatan' && (
                          <>
                            <div className="form-group">
                              <label className="form-label">No. BPJS <span className="req">*</span></label>
                              <input className="form-input" value={form.bpjsNo} onChange={e=>set('bpjsNo',e.target.value)} placeholder="0001-XXXX-XXXX-XXXX" />
                            </div>
                            <div className="form-group">
                              <label className="form-label">Kelas BPJS</label>
                              <select className="form-input" value={form.bpjsClass} onChange={e=>set('bpjsClass',e.target.value)}>
                                <option>I</option><option>II</option><option>III</option>
                              </select>
                            </div>
                          </>
                        )}
                      </div>
                      {form.insurance === 'BPJS Kesehatan' && (
                        <button className="btn btn-secondary btn-sm" style={{ marginTop:8 }}>🔍 Verifikasi Eligibilitas BPJS</button>
                      )}
                    </div>
                  </div>
                </div>
              </>
            )}

            {step >= 2 && (
              <div className="card mb-4">
                <div className="card-header"><span className="card-title">Tujuan Kunjungan</span></div>
                <div className="card-body">
                  <div className="form-grid-3">
                    <div className="form-group">
                      <label className="form-label">Poliklinik Tujuan <span className="req">*</span></label>
                      <select className="form-input" value={form.poly} onChange={e=>{set('poly',e.target.value);set('doctor',DOCTORS[e.target.value]?.[0]||'')}}>
                        {POLYCLINICS.map(p=><option key={p}>{p}</option>)}
                      </select>
                    </div>
                    <div className="form-group">
                      <label className="form-label">Dokter <span className="req">*</span></label>
                      <select className="form-input" value={form.doctor} onChange={e=>set('doctor',e.target.value)}>
                        {doctors.map(d=><option key={d}>{d}</option>)}
                      </select>
                    </div>
                    <div className="form-group">
                      <label className="form-label">Jenis Kunjungan <span className="req">*</span></label>
                      <select className="form-input" value={form.visitType} onChange={e=>set('visitType',e.target.value)}>
                        <option>Rawat Jalan Baru</option>
                        <option>Kontrol / Follow-up</option>
                        <option>Rujukan Internal</option>
                        <option>Rujukan Eksternal</option>
                      </select>
                    </div>
                  </div>
                  <div className="alert alert-info" style={{ marginTop:12 }}>
                    <span>ℹ️</span>
                    <span>Antrian saat ini: <strong>No. 18</strong> · Estimasi tunggu ≈ 45 menit. Nomor antrian pasien: <strong>A-019</strong></span>
                  </div>
                </div>
              </div>
            )}

            {step >= 3 && (
              <div className="card mb-4">
                <div className="card-header"><span className="card-title">Konfirmasi Data Pendaftaran</span></div>
                <div className="card-body">
                  <div className="grid-2">
                    <div>
                      <div className="form-section-title" style={{ marginBottom:8 }}>Identitas</div>
                      {[['No. RM',form.rm],['NIK',form.nik||'—'],['Nama',form.name],['Tgl Lahir',form.dob],['Gender',form.gender==='L'?'Laki-laki':'Perempuan'],['Alamat',form.address],['Telepon',form.phone||'—']].map(([k,v]) => (
                        <div key={k} style={{ display:'flex', gap:8, fontSize:12, padding:'4px 0', borderBottom:'1px solid var(--border)' }}>
                          <span style={{ color:'var(--muted)', minWidth:80 }}>{k}</span>
                          <span style={{ fontWeight:500 }}>{v||'—'}</span>
                        </div>
                      ))}
                    </div>
                    <div>
                      <div className="form-section-title" style={{ marginBottom:8 }}>Kunjungan</div>
                      {[['Poli',form.poly],['Dokter',form.doctor],['Jenis',form.visitType],['Jaminan',form.insurance],['Kelas BPJS',form.bpjsClass||'—'],['No. Antrian','A-019']].map(([k,v]) => (
                        <div key={k} style={{ display:'flex', gap:8, fontSize:12, padding:'4px 0', borderBottom:'1px solid var(--border)' }}>
                          <span style={{ color:'var(--muted)', minWidth:80 }}>{k}</span>
                          <span style={{ fontWeight: k==='No. Antrian'?700:500, color:k==='No. Antrian'?'var(--teal)':'inherit' }}>{v}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                  <div className="alert alert-success" style={{ marginTop:14 }}>
                    <span>✓</span>
                    <span>Semua data telah terisi. Klik <strong>"Daftarkan"</strong> untuk menyimpan dan mencetak kartu antrian.</span>
                  </div>
                </div>
              </div>
            )}

            <div style={{ display:'flex', justifyContent:'space-between', paddingTop:4 }}>
              <button className="btn btn-secondary" onClick={() => setStep(s=>Math.max(0,s-1))} disabled={step===0}>← Kembali</button>
              {step < 3
                ? <button className="btn btn-primary" onClick={() => setStep(s=>s+1)}>Lanjut →</button>
                : <button className="btn btn-primary" onClick={() => setSubmitted(true)}>✓ Daftarkan & Cetak Antrian</button>
              }
            </div>
          </>
        )}

        {/* CARI PASIEN LAMA */}
        {mainTab === 'search' && (
          <div style={{ maxWidth:800 }}>
            <div className="card mb-4">
              <div className="card-header"><span className="card-title">Cari Pasien Lama</span></div>
              <div className="card-body">
                <div style={{ display:'flex', gap:10 }}>
                  <input className="form-input" placeholder="Cari nama, NIK, atau No. RM pasien..." value={searchQuery}
                    onChange={e=>setSearchQuery(e.target.value)}
                    onKeyDown={e=>e.key==='Enter'&&doSearch()} style={{ flex:1 }} />
                  <button className="btn btn-primary" onClick={doSearch} disabled={searching || !searchQuery.trim()}>
                    {searching ? 'Mencari...' : '🔍 Cari'}
                  </button>
                </div>
                <p className="form-hint" style={{ marginTop:6 }}>Cari berdasarkan nama lengkap, 16 digit NIK, atau Nomor Rekam Medis (RM-XXXX-XXXXXX)</p>
              </div>
            </div>

            {searchResult !== null && (
              <div className="card">
                <div className="card-header">
                  <span className="card-title">Hasil Pencarian</span>
                  <span className="badge badge-gray">{searchResult.length} ditemukan</span>
                </div>
                {searchResult.length === 0 ? (
                  <div className="card-body" style={{ textAlign:'center', color:'var(--muted)', padding:'32px 0' }}>
                    <div style={{ fontSize:32, marginBottom:8 }}>🔍</div>
                    <p style={{ fontSize:13 }}>Pasien tidak ditemukan</p>
                    <p style={{ fontSize:11, marginTop:4 }}>Coba kata kunci lain atau daftar sebagai pasien baru</p>
                    <button className="btn btn-primary" style={{ marginTop:12 }} onClick={() => setMainTab('new')}>Daftar Pasien Baru</button>
                  </div>
                ) : (
                  <table className="data-table">
                    <thead><tr><th>No. RM</th><th>Nama Pasien</th><th>NIK</th><th>Usia</th><th>Jaminan</th><th>Alergi</th><th>Aksi</th></tr></thead>
                    <tbody>
                      {searchResult.map(p => (
                        <tr key={p.id}>
                          <td style={{ fontFamily:'var(--mono)', fontSize:11 }}>{p.rm}</td>
                          <td><div className="td-name">{p.name}</div><div className="td-meta">{p.gender==='L'?'Laki-laki':'Perempuan'}</div></td>
                          <td style={{ fontFamily:'var(--mono)', fontSize:10 }}>{p.nik}</td>
                          <td style={{ fontFamily:'var(--mono)' }}>{p.age} th</td>
                          <td><span className={`badge ${p.insurance==='BPJS'?'badge-blue':'badge-gray'}`}>{p.insurance}{p.bpjsClass&&p.bpjsClass!=='-'?' Kls '+p.bpjsClass:''}</span></td>
                          <td style={{ fontSize:11, color: p.allergy&&p.allergy!=='-'?'var(--red)':'var(--muted)' }}>{p.allergy||'—'}</td>
                          <td>
                            <div style={{ display:'flex', gap:4 }}>
                              <button className="btn btn-secondary btn-xs">Riwayat</button>
                              <button className="btn btn-primary btn-xs" onClick={() => loadPatientForRevisit(p)}>Daftar Kunjungan</button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                )}
              </div>
            )}

            {searchResult === null && (
              <div style={{ textAlign:'center', padding:'40px 0', color:'var(--muted)' }}>
                <div style={{ fontSize:48, marginBottom:12 }}>👤</div>
                <p style={{ fontSize:13 }}>Masukkan kata kunci untuk mencari pasien</p>
              </div>
            )}
          </div>
        )}

        {/* DAFTAR HARI INI */}
        {mainTab === 'today' && (
          <div className="card">
            <div className="card-header">
              <span className="card-title">Daftar Pendaftaran Hari Ini — Senin, 23 Juni 2026</span>
              <div style={{ display:'flex', gap:8 }}>
                <span className="badge badge-teal">{TODAY_REG.filter(r=>r.status==='done').length} Selesai</span>
                <span className="badge badge-amber">{TODAY_REG.filter(r=>r.status==='waiting').length} Menunggu</span>
                <button className="btn btn-secondary btn-sm">📥 Export</button>
                <button className="btn btn-secondary btn-sm">🖨️ Cetak Rekap</button>
              </div>
            </div>
            <table className="data-table">
              <thead><tr><th>No. Antrian</th><th>No. RM</th><th>Pasien</th><th>Jaminan</th><th>Poli / Dokter</th><th>Jam Daftar</th><th>Status</th><th>Aksi</th></tr></thead>
              <tbody>
                {TODAY_REG.map(r => (
                  <tr key={r.no}>
                    <td style={{ fontFamily:'var(--mono)', fontWeight:700, fontSize:14, color:'var(--teal)' }}>{r.no}</td>
                    <td style={{ fontFamily:'var(--mono)', fontSize:10 }}>{r.rm}</td>
                    <td><div className="td-name">{r.name}</div><div className="td-meta">{r.age} th</div></td>
                    <td><span className={`badge ${r.insurance.includes('BPJS')?'badge-blue':r.insurance==='Asuransi'?'badge-purple':'badge-gray'}`}>{r.insurance}</span></td>
                    <td style={{ fontSize:11 }}><div style={{ fontWeight:500 }}>{r.poly}</div><div style={{ color:'var(--muted)', fontSize:10 }}>{r.doctor}</div></td>
                    <td style={{ fontFamily:'var(--mono)', color:'var(--muted)', fontSize:11 }}>{r.time} WIB</td>
                    <td>
                      <span className={`badge ${r.status==='done'?'badge-green':r.status==='serving'?'badge-teal':'badge-amber'}`}>
                        {r.status==='done'?'Selesai':r.status==='serving'?'Dilayani':'Menunggu'}
                      </span>
                    </td>
                    <td>
                      <div style={{ display:'flex', gap:4 }}>
                        <button className="btn btn-secondary btn-xs">🖨️ Slip</button>
                        <button className="btn btn-secondary btn-xs">Detail</button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            <div className="card-footer" style={{ display:'flex', justifyContent:'space-between', fontSize:12 }}>
              <span style={{ color:'var(--muted)' }}>Menampilkan {TODAY_REG.length} dari estimasi 128 pendaftaran hari ini</span>
              <div style={{ display:'flex', gap:4 }}>
                <button className="btn btn-secondary btn-xs">← Prev</button>
                <button className="btn btn-secondary btn-xs">Next →</button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
