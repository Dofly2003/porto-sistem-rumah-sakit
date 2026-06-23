import { useState } from 'react'
import { queues, labPendingReview, treatedToday } from '../data/mock'

const SOAP_TEMPLATE = { subjective:'', objective:'', assessment:'', plan:'' }

const DRUG_CATALOG = [
  { name:'Metformin 500mg',     dose:'2×1 tab sesudah makan', qty:60, unit:'tab' },
  { name:'Metformin 850mg',     dose:'2×1 tab sesudah makan', qty:60, unit:'tab' },
  { name:'Glibenclamide 5mg',   dose:'1×1 tab pagi',           qty:30, unit:'tab' },
  { name:'Sitagliptin 100mg',   dose:'1×1 tab pagi',           qty:30, unit:'tab' },
  { name:'Amlodipine 5mg',      dose:'1×1 tab malam',          qty:30, unit:'tab' },
  { name:'Lisinopril 5mg',      dose:'1×1 tab pagi',           qty:30, unit:'tab' },
  { name:'Atorvastatin 20mg',   dose:'1×1 tab malam',          qty:30, unit:'tab' },
  { name:'Aspirin 80mg',        dose:'1×1 tab pagi',           qty:30, unit:'tab' },
  { name:'Omeprazole 20mg',     dose:'1×1 tab sebelum makan',  qty:30, unit:'tab' },
  { name:'Amoxicillin 500mg',   dose:'3×1 tab sesudah makan',  qty:15, unit:'tab' },
  { name:'Paracetamol 500mg',   dose:'3×1 tab jika nyeri',     qty:15, unit:'tab' },
  { name:'Captopril 25mg',      dose:'2×1 tab sebelum makan',  qty:60, unit:'tab' },
]

const ICD10_LIST = [
  { code:'E11',   desc:'Diabetes Mellitus Tipe 2' },
  { code:'E10',   desc:'Diabetes Mellitus Tipe 1' },
  { code:'E11.2', desc:'DM Tipe 2 dengan Komplikasi Ginjal' },
  { code:'I10',   desc:'Hipertensi Esensial' },
  { code:'I11',   desc:'Hipertensi Jantung' },
  { code:'I21',   desc:'Infark Miokard Akut' },
  { code:'I63',   desc:'Stroke Iskemik' },
  { code:'I50',   desc:'Gagal Jantung' },
  { code:'J06',   desc:'ISPA (Infeksi Saluran Pernapasan Atas)' },
  { code:'J18',   desc:'Pneumonia' },
  { code:'K30',   desc:'Dispepsia' },
  { code:'K21',   desc:'GERD' },
  { code:'M54',   desc:'Nyeri Punggung' },
  { code:'N18',   desc:'Penyakit Ginjal Kronis (CKD)' },
  { code:'E78.5', desc:'Hiperlipidemia Campuran' },
  { code:'D64',   desc:'Anemia' },
]

export default function DoctorDashboard() {
  const [activeTab, setActiveTab] = useState('queue')
  const [soap, setSoap] = useState(SOAP_TEMPLATE)
  const [rmeStatus, setRmeStatus] = useState('draft')
  const [vitals, setVitals] = useState({ td:'120/80', nadi:'82', suhu:'36.5', spo2:'98', bb:'68', tb:'170' })

  // E-Resep interaktif
  const [prescriptions, setPrescriptions] = useState([
    { ...DRUG_CATALOG[0] },
    { ...DRUG_CATALOG[2] },
    { ...DRUG_CATALOG[4] },
  ])
  const [showDrugPicker, setShowDrugPicker] = useState(false)
  const [drugSearch, setDrugSearch] = useState('')

  // ICD-10 modal
  const [diagnoses, setDiagnoses] = useState([
    { code:'E11', desc:'Diabetes Mellitus Tipe 2', type:'primary' },
    { code:'I10', desc:'Hipertensi Esensial', type:'secondary' },
  ])
  const [showICD, setShowICD] = useState(false)
  const [icdSearch, setIcdSearch] = useState('')

  // RME submit flow
  const [showSubmitConfirm, setShowSubmitConfirm] = useState(false)
  const [toastMsg, setToastMsg] = useState(null)

  const showToast = (msg, type='success') => {
    setToastMsg({ msg, type })
    setTimeout(() => setToastMsg(null), 3000)
  }

  const setSoap_ = (k, v) => setSoap(p => ({...p, [k]: v}))

  const addDrug = (drug) => {
    if (!prescriptions.find(p => p.name === drug.name)) {
      setPrescriptions(p => [...p, { ...drug }])
    }
    setShowDrugPicker(false)
    setDrugSearch('')
  }

  const removeDrug = (name) => setPrescriptions(p => p.filter(d => d.name !== name))

  const updateDrugDose = (name, field, value) => {
    setPrescriptions(p => p.map(d => d.name === name ? { ...d, [field]: value } : d))
  }

  const addDiagnosis = (icd) => {
    if (!diagnoses.find(d => d.code === icd.code)) {
      setDiagnoses(d => [...d, { ...icd, type: d.length === 0 ? 'primary' : 'secondary' }])
    }
    setShowICD(false)
    setIcdSearch('')
  }

  const removeDiagnosis = (code) => setDiagnoses(d => d.filter(x => x.code !== code))

  const submitRME = () => {
    setRmeStatus('submitted')
    setShowSubmitConfirm(false)
    showToast('RME berhasil difinalisasi & ditandatangani digital. E-Resep terkirim ke Farmasi.')
  }

  const filteredDrugs = DRUG_CATALOG.filter(d => d.name.toLowerCase().includes(drugSearch.toLowerCase()))
  const filteredICD = ICD10_LIST.filter(d => d.code.toLowerCase().includes(icdSearch.toLowerCase()) || d.desc.toLowerCase().includes(icdSearch.toLowerCase()))

  const stats = [
    { label:'Pasien Hari Ini',  value:24, color:'var(--blue)',  delta:'+3 dari kemarin', dir:'up' },
    { label:'Sudah Dilayani',   value:11, color:'var(--teal)',  delta:'13 menunggu',     dir:'neutral' },
    { label:'Lab Perlu Review', value:3,  color:'var(--amber)', delta:'1 nilai kritis',  dir:'down' },
    { label:'Visite Rawat Inap',value:2,  color:'var(--red)',   delta:'Bangsal Interna', dir:'neutral' },
  ]

  return (
    <div style={{ height:'100%', display:'flex', flexDirection:'column' }}>
      <div className="page-header">
        <div>
          <div className="page-title">Selamat Pagi, dr. Ahmad 👋</div>
          <div className="page-sub">Senin, 23 Juni 2026 · Poli Interna — 08:00–14:00</div>
        </div>
        <div className="header-actions">
          <button className="btn btn-secondary btn-sm" onClick={() => setActiveTab('queue')}>Lihat Jadwal</button>
          <button className="btn btn-primary btn-sm">📣 Panggil Pasien</button>
        </div>
      </div>

      <div className="page-body">
        <div className="stats-grid mb-4">
          {stats.map(s => (
            <div key={s.label} className="stat-card">
              <div className="stat-value" style={{ color:s.color }}>{s.value}</div>
              <div className="stat-label">{s.label}</div>
              <div className={`stat-delta ${s.dir}`}>{s.dir==='up'?'↑ ':s.dir==='down'?'↓ ':''}{s.delta}</div>
            </div>
          ))}
        </div>

        <div className="tab-bar">
          {[['queue','🔔 Antrian'],['emr','📋 Input RME'],['lab','🧪 Hasil Lab'],['treated','✅ Sudah Dilayani']].map(([id,label]) => (
            <button key={id} className={`tab-pill ${activeTab===id?'active':''}`} onClick={() => setActiveTab(id)}>{label}</button>
          ))}
        </div>

        {/* ANTRIAN */}
        {activeTab === 'queue' && (
          <div className="grid-lr">
            <div className="card">
              <div className="card-header">
                <div>
                  <div className="card-title">Antrian Aktif — Poli Interna</div>
                  <div className="card-sub">13 pasien menunggu</div>
                </div>
                <span className="badge badge-blue">13 menunggu</span>
              </div>
              <div className="card-body">
                <div className="alert alert-success mb-3">
                  <span>▶</span>
                  <span>Sedang dilayani: <strong>A-012 · Budi Santoso</strong> — 15 menit</span>
                </div>
                {queues.map(q => (
                  <div key={q.no} className={`queue-item ${q.status==='next'?'queue-active-border':''}`}
                    style={{ cursor:'pointer' }} onClick={() => q.status==='next' && setActiveTab('emr')}>
                    <div className={`queue-num ${q.status==='serving'?'q-active':q.status==='next'?'q-called':'q-waiting'}`}>{q.no}</div>
                    <div style={{ flex:1 }}>
                      <div style={{ fontSize:11.5, fontWeight:500 }}>{q.name}</div>
                      <div style={{ fontSize:10, color:'var(--muted)' }}>{q.insurance} · {q.type}</div>
                    </div>
                    {q.status==='next'    && <span className="badge badge-green">Berikutnya</span>}
                    {q.status==='waiting' && <span className="badge badge-gray">{q.time}</span>}
                  </div>
                ))}
              </div>
            </div>

            <div style={{ display:'flex', flexDirection:'column', gap:14 }}>
              <div className="card">
                <div className="card-header"><span className="card-title">⚠️ Hasil Lab Perlu Review</span><span className="badge badge-red">3 pending</span></div>
                <div className="card-body" style={{ display:'flex', flexDirection:'column', gap:8 }}>
                  {labPendingReview.map(l => (
                    <div key={l.id} style={{ padding:'8px 10px', borderRadius:'var(--r)', border:`1px solid ${l.type==='critical'?'#FECACA':l.type==='warning'?'#FDE68A':'var(--border)'}`, background:l.type==='critical'?'#FEF2F2':l.type==='warning'?'#FFFBEB':'var(--light)' }}>
                      <div style={{ display:'flex', justifyContent:'space-between', alignItems:'flex-start' }}>
                        <div>
                          <div style={{ fontSize:11.5, fontWeight:500, color:l.type==='critical'?'var(--red)':l.type==='warning'?'var(--amber)':'var(--text)' }}>
                            {l.type==='critical'?'⚡ KRITIS — ':''}{l.test}: {l.result}
                          </div>
                          <div style={{ fontSize:10, color:'var(--muted)', marginTop:2 }}>{l.patient} · {l.time}</div>
                        </div>
                        <button className="btn btn-secondary btn-xs" onClick={() => setActiveTab('lab')}>{l.type==='normal'?'Lihat':'Review'}</button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              <div className="card">
                <div className="card-header"><span className="card-title">📅 Agenda Hari Ini</span></div>
                <div className="card-body">
                  <div className="timeline">
                    {[
                      { time:'08:00', title:'Poli Interna — 24 pasien', badge:'badge-green', label:'Berlangsung', color:'var(--teal)', line:true },
                      { time:'11:00', title:'Visite Rawat Inap (Bangsal 3A)', badge:'badge-amber', label:'2 pasien', color:'var(--amber)', line:true },
                      { time:'14:00', title:'Selesai Praktek', badge:'badge-gray', label:'Selesai', color:'var(--blue)', line:false },
                    ].map((t, i) => (
                      <div key={i} className="tl-item">
                        <div className="tl-dot" style={{ background:t.color }} />
                        {t.line && <div className="tl-line" />}
                        <div className="tl-content">
                          <div style={{ fontSize:10, color:'var(--muted)' }}>{t.time}</div>
                          <div style={{ fontSize:11.5, fontWeight:500, margin:'2px 0' }}>{t.title}</div>
                          <span className={`badge ${t.badge}`}>{t.label}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* INPUT RME */}
        {activeTab === 'emr' && (
          <div>
            {toastMsg && (
              <div className="alert alert-success mb-3"><span>✓</span><span>{toastMsg.msg}</span></div>
            )}

            <div className="card mb-4">
              <div className="card-body" style={{ display:'flex', gap:16, alignItems:'center' }}>
                <div className="avatar" style={{ width:40, height:40, fontSize:14, background:'var(--blue)' }}>BS</div>
                <div style={{ flex:1 }}>
                  <div style={{ fontSize:13, fontWeight:600 }}>Budi Santoso <span className="badge badge-blue" style={{ marginLeft:6 }}>A-012</span></div>
                  <div style={{ fontSize:11, color:'var(--muted)', marginTop:2 }}>36 th · L · RM-2026-008341 · BPJS Kls II · Alergi: <strong style={{ color:'var(--red)' }}>Penisilin</strong></div>
                </div>
                <div style={{ display:'flex', gap:8, alignItems:'center' }}>
                  <span className={`badge ${rmeStatus==='submitted'?'badge-green':rmeStatus==='draft'?'badge-amber':'badge-gray'}`}>
                    {rmeStatus==='submitted'?'✓ Finalisasi':'Draft RME'}
                  </span>
                  <button className="btn btn-secondary btn-sm">Riwayat Kunjungan</button>
                </div>
              </div>
            </div>

            <div className="grid-lr">
              <div style={{ display:'flex', flexDirection:'column', gap:14 }}>
                <div className="card">
                  <div className="card-header"><span className="card-title">Tanda Vital</span><span className="badge badge-gray">08:47 WIB</span></div>
                  <div className="card-body">
                    <div className="form-grid-3">
                      {[['td','Tekanan Darah','mmHg'],['nadi','Nadi','x/min'],['suhu','Suhu','°C'],['spo2','SpO₂','%'],['bb','BB','kg'],['tb','TB','cm']].map(([k,l,u]) => (
                        <div key={k} className="form-group">
                          <label className="form-label">{l}</label>
                          <div style={{ display:'flex', alignItems:'center', gap:4 }}>
                            <input className="form-input" value={vitals[k]} onChange={e=>setVitals(p=>({...p,[k]:e.target.value}))} disabled={rmeStatus==='submitted'} />
                            <span style={{ fontSize:10, color:'var(--muted)', flexShrink:0 }}>{u}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="card">
                  <div className="card-header">
                    <span className="card-title">SOAP Notes</span>
                    <span className={`badge ${rmeStatus==='submitted'?'badge-green':'badge-amber'}`}>{rmeStatus==='submitted'?'Finalisasi':'Draft'}</span>
                  </div>
                  <div className="card-body" style={{ display:'flex', flexDirection:'column', gap:12 }}>
                    {[
                      ['subjective','S — Subjektif (Keluhan)','Pasien mengeluh...'],
                      ['objective', 'O — Objektif (Pemeriksaan)','Keadaan umum, TTV...'],
                      ['assessment','A — Asesmen / Diagnosis','Diagnosis kerja & ICD-10...'],
                      ['plan',      'P — Plan / Rencana','Terapi, pemeriksaan lanjutan...'],
                    ].map(([k,label,ph]) => (
                      <div key={k} className="form-group">
                        <label className="form-label" style={{ color:'var(--blue)', fontFamily:'var(--mono)', fontSize:10.5 }}>{label}</label>
                        <textarea className="form-input" rows={3} placeholder={ph} value={soap[k]}
                          onChange={e=>setSoap_(k,e.target.value)} style={{ resize:'vertical', minHeight:70 }}
                          disabled={rmeStatus==='submitted'} />
                      </div>
                    ))}

                    {rmeStatus !== 'submitted' && (
                      <div style={{ display:'flex', gap:8 }}>
                        <button className="btn btn-secondary btn-sm" style={{ flex:1 }} onClick={() => showToast('Draft SOAP disimpan.','info')}>💾 Simpan Draft</button>
                        <button className="btn btn-primary" style={{ flex:2 }} onClick={() => setShowSubmitConfirm(true)}>✓ Finalisasi & Tandatangan Digital</button>
                      </div>
                    )}
                    {rmeStatus === 'submitted' && (
                      <div className="alert alert-success" style={{ fontSize:11 }}>
                        ✓ RME telah difinalisasi dan ditandatangani digital. Tidak dapat diubah.
                      </div>
                    )}
                  </div>
                </div>
              </div>

              <div style={{ display:'flex', flexDirection:'column', gap:14 }}>
                {/* ICD-10 */}
                <div className="card">
                  <div className="card-header">
                    <span className="card-title">Diagnosis ICD-10</span>
                    {rmeStatus!=='submitted' && <button className="btn btn-secondary btn-xs" onClick={() => setShowICD(true)}>+ Tambah</button>}
                  </div>
                  <div className="card-body" style={{ display:'flex', flexDirection:'column', gap:8 }}>
                    {diagnoses.map(d => (
                      <div key={d.code} style={{ display:'flex', alignItems:'center', gap:8, padding:'7px 10px', border:'1px solid var(--border)', borderRadius:'var(--r)' }}>
                        <span style={{ fontSize:10, fontFamily:'var(--mono)', fontWeight:600, color:'var(--blue)', minWidth:44 }}>{d.code}</span>
                        <span style={{ fontSize:11.5, flex:1 }}>{d.desc}</span>
                        <span className={`badge ${d.type==='primary'?'badge-teal':'badge-gray'}`}>{d.type==='primary'?'Primer':'Sekunder'}</span>
                        {rmeStatus!=='submitted' && <button onClick={()=>removeDiagnosis(d.code)} style={{ background:'none', border:'none', cursor:'pointer', color:'var(--red)', fontSize:12, padding:2 }}>×</button>}
                      </div>
                    ))}
                    {diagnoses.length === 0 && <p style={{ fontSize:11, color:'var(--muted)', textAlign:'center' }}>Belum ada diagnosis. Klik + Tambah</p>}
                  </div>
                </div>

                {/* E-Resep interaktif */}
                <div className="card">
                  <div className="card-header">
                    <span className="card-title">E-Resep</span>
                    {rmeStatus!=='submitted' && <button className="btn btn-primary btn-xs" onClick={() => setShowDrugPicker(true)}>+ Tambah Obat</button>}
                  </div>
                  <div className="card-body" style={{ display:'flex', flexDirection:'column', gap:8 }}>
                    {prescriptions.map(r => (
                      <div key={r.name} style={{ padding:'8px 10px', border:'1px solid var(--border)', borderRadius:'var(--r)' }}>
                        <div style={{ display:'flex', justifyContent:'space-between', alignItems:'flex-start', marginBottom:6 }}>
                          <div style={{ fontSize:12, fontWeight:600 }}>{r.name}</div>
                          {rmeStatus!=='submitted' && <button onClick={() => removeDrug(r.name)} style={{ background:'none', border:'none', cursor:'pointer', color:'var(--red)', fontSize:12, padding:0, lineHeight:1 }}>×</button>}
                        </div>
                        <div style={{ display:'grid', gridTemplateColumns:'1fr 60px', gap:6 }}>
                          <input className="form-input" style={{ fontSize:11, height:28 }} value={r.dose}
                            onChange={e=>updateDrugDose(r.name,'dose',e.target.value)} disabled={rmeStatus==='submitted'} />
                          <div style={{ display:'flex', alignItems:'center', gap:4 }}>
                            <input className="form-input" style={{ fontSize:11, height:28, width:'100%' }} type="number" value={r.qty}
                              onChange={e=>updateDrugDose(r.name,'qty',Number(e.target.value))} disabled={rmeStatus==='submitted'} />
                          </div>
                        </div>
                      </div>
                    ))}
                    {prescriptions.length === 0 && <p style={{ fontSize:11, color:'var(--muted)', textAlign:'center' }}>Belum ada resep. Klik + Tambah Obat</p>}
                    {rmeStatus!=='submitted' && prescriptions.length > 0 && (
                      <button className="btn btn-primary w-full" style={{ marginTop:4, justifyContent:'center' }} onClick={() => showToast('E-Resep terkirim ke Instalasi Farmasi.')}>
                        📤 Kirim E-Resep ke Farmasi
                      </button>
                    )}
                  </div>
                </div>

                {/* Rujukan */}
                <div className="card">
                  <div className="card-header"><span className="card-title">Rujukan</span></div>
                  <div className="card-body">
                    <div className="form-group mb-3">
                      <label className="form-label">Tujuan Rujukan</label>
                      <select className="form-input" disabled={rmeStatus==='submitted'}>
                        <option>— Tidak perlu rujukan —</option>
                        <option>Internal: Poli Jantung</option>
                        <option>Internal: Poli Mata</option>
                        <option>Internal: Laboratorium</option>
                        <option>Internal: Radiologi</option>
                        <option>Eksternal: RS Rujukan Pusat</option>
                      </select>
                    </div>
                    <button className="btn btn-secondary w-full btn-sm" disabled={rmeStatus==='submitted'}>Buat Surat Rujukan</button>
                  </div>
                </div>
              </div>
            </div>

            {/* Modal konfirmasi submit RME */}
            {showSubmitConfirm && (
              <div style={{ position:'fixed', inset:0, background:'rgba(0,0,0,0.5)', zIndex:100, display:'flex', alignItems:'center', justifyContent:'center' }}>
                <div className="card" style={{ width:420 }}>
                  <div className="card-header"><span className="card-title">Konfirmasi Finalisasi RME</span></div>
                  <div className="card-body">
                    <div className="alert alert-warning mb-3" style={{ fontSize:11 }}>
                      ⚠️ Setelah difinalisasi, RME tidak dapat diubah. Pastikan semua data sudah benar.
                    </div>
                    <div style={{ fontSize:12, marginBottom:12 }}>
                      <div style={{ fontWeight:600, marginBottom:8 }}>Ringkasan RME:</div>
                      <div style={{ display:'flex', flexDirection:'column', gap:4 }}>
                        <div>• Pasien: <strong>Budi Santoso</strong> (A-012)</div>
                        <div>• Diagnosis: {diagnoses.map(d => d.code).join(', ')}</div>
                        <div>• Resep: {prescriptions.length} item</div>
                        <div>• TTV: TD {vitals.td} · N {vitals.nadi}x/m · S {vitals.suhu}°C</div>
                      </div>
                    </div>
                    <div style={{ display:'flex', gap:8 }}>
                      <button className="btn btn-secondary" style={{ flex:1 }} onClick={() => setShowSubmitConfirm(false)}>Batal, Periksa Lagi</button>
                      <button className="btn btn-primary" style={{ flex:1 }} onClick={submitRME}>✓ Ya, Finalisasi RME</button>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Modal ICD-10 search */}
            {showICD && (
              <div style={{ position:'fixed', inset:0, background:'rgba(0,0,0,0.5)', zIndex:100, display:'flex', alignItems:'center', justifyContent:'center' }}>
                <div className="card" style={{ width:480, maxHeight:'80vh', display:'flex', flexDirection:'column' }}>
                  <div className="card-header">
                    <span className="card-title">Cari Kode ICD-10</span>
                    <button className="btn btn-secondary btn-sm" onClick={() => setShowICD(false)}>✕</button>
                  </div>
                  <div style={{ padding:'10px 14px', borderBottom:'1px solid var(--border)' }}>
                    <input className="form-input" placeholder="Cari kode atau nama diagnosis..." value={icdSearch}
                      onChange={e=>setIcdSearch(e.target.value)} autoFocus />
                  </div>
                  <div style={{ overflowY:'auto', flex:1 }}>
                    {filteredICD.map(icd => (
                      <div key={icd.code} onClick={() => addDiagnosis(icd)}
                        style={{ display:'flex', gap:10, alignItems:'center', padding:'10px 14px', borderBottom:'1px solid var(--border)', cursor:'pointer' }}
                        onMouseEnter={e => e.currentTarget.style.background='var(--light)'}
                        onMouseLeave={e => e.currentTarget.style.background='transparent'}>
                        <span style={{ fontFamily:'var(--mono)', fontSize:12, fontWeight:700, color:'var(--blue)', minWidth:50 }}>{icd.code}</span>
                        <span style={{ fontSize:12 }}>{icd.desc}</span>
                        {diagnoses.find(d=>d.code===icd.code) && <span className="badge badge-green" style={{ marginLeft:'auto', fontSize:9 }}>✓ Dipilih</span>}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* Modal drug picker */}
            {showDrugPicker && (
              <div style={{ position:'fixed', inset:0, background:'rgba(0,0,0,0.5)', zIndex:100, display:'flex', alignItems:'center', justifyContent:'center' }}>
                <div className="card" style={{ width:480, maxHeight:'80vh', display:'flex', flexDirection:'column' }}>
                  <div className="card-header">
                    <span className="card-title">Pilih Obat</span>
                    <button className="btn btn-secondary btn-sm" onClick={() => setShowDrugPicker(false)}>✕</button>
                  </div>
                  <div style={{ padding:'10px 14px', borderBottom:'1px solid var(--border)' }}>
                    <input className="form-input" placeholder="Cari nama obat..." value={drugSearch}
                      onChange={e=>setDrugSearch(e.target.value)} autoFocus />
                  </div>
                  <div style={{ overflowY:'auto', flex:1 }}>
                    {filteredDrugs.map(d => (
                      <div key={d.name} onClick={() => addDrug(d)}
                        style={{ display:'flex', gap:10, alignItems:'center', padding:'10px 14px', borderBottom:'1px solid var(--border)', cursor:'pointer' }}
                        onMouseEnter={e => e.currentTarget.style.background='var(--light)'}
                        onMouseLeave={e => e.currentTarget.style.background='transparent'}>
                        <div style={{ flex:1 }}>
                          <div style={{ fontSize:12, fontWeight:500 }}>{d.name}</div>
                          <div style={{ fontSize:10, color:'var(--muted)' }}>{d.dose} · {d.qty} {d.unit}</div>
                        </div>
                        {prescriptions.find(p=>p.name===d.name) && <span className="badge badge-green" style={{ fontSize:9 }}>✓ Dipilih</span>}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        {/* HASIL LAB */}
        {activeTab === 'lab' && (
          <div className="card">
            <div className="card-header">
              <span className="card-title">Hasil Laboratorium — Pending Review</span>
              <span className="badge badge-red">3 belum diverifikasi</span>
            </div>
            <table className="data-table">
              <thead><tr><th>Pasien</th><th>Pemeriksaan</th><th>Hasil</th><th>Flag</th><th>Waktu</th><th>Aksi</th></tr></thead>
              <tbody>
                {labPendingReview.map(l => (
                  <tr key={l.id}>
                    <td><div className="td-name">{l.patient}</div></td>
                    <td>{l.test}</td>
                    <td style={{ fontFamily:'var(--mono)', fontWeight:500 }}>{l.result}</td>
                    <td>
                      <span className={`badge ${l.type==='critical'?'badge-red':l.type==='warning'?'badge-amber':'badge-green'}`}>{l.flag}</span>
                    </td>
                    <td style={{ color:'var(--muted)', fontSize:11 }}>{l.time}</td>
                    <td>
                      <div style={{ display:'flex', gap:4 }}>
                        <button className="btn btn-secondary btn-xs">Detail</button>
                        {l.type!=='normal' && <button className="btn btn-primary btn-xs">Verifikasi</button>}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* SUDAH DILAYANI */}
        {activeTab === 'treated' && (
          <div className="card">
            <div className="card-header">
              <span className="card-title">Pasien Sudah Dilayani Hari Ini</span>
              <div style={{ display:'flex', gap:8 }}>
                <span className="badge badge-green">{treatedToday.filter(p=>p.rmeStatus==='done').length} RME Selesai</span>
                <button className="btn btn-secondary btn-sm">Export</button>
              </div>
            </div>
            <table className="data-table">
              <thead><tr><th>No</th><th>Pasien</th><th>Jaminan</th><th>Diagnosis</th><th>Tindakan</th><th>Status RME</th><th>Aksi</th></tr></thead>
              <tbody>
                {treatedToday.map(p => (
                  <tr key={p.no}>
                    <td style={{ fontFamily:'var(--mono)', fontSize:11 }}>{p.no}</td>
                    <td><div className="td-name">{p.name}</div><div className="td-meta">{p.age} th · {p.gender==='L'?'Laki-laki':'Perempuan'}</div></td>
                    <td><span className={`badge ${p.insurance.includes('BPJS')?'badge-blue':'badge-gray'}`}>{p.insurance}</span></td>
                    <td style={{ fontSize:11.5 }}>{p.dx}</td>
                    <td style={{ fontSize:11, color:'var(--muted)' }}>{p.action}</td>
                    <td><span className={`badge ${p.rmeStatus==='done'?'badge-green':'badge-amber'}`}>{p.rmeStatus==='done'?'Selesai':'Draft'}</span></td>
                    <td>
                      <div style={{ display:'flex', gap:4 }}>
                        <button className={`btn btn-xs ${p.rmeStatus==='done'?'btn-secondary':'btn-primary'}`} onClick={() => p.rmeStatus!=='done' && setActiveTab('emr')}>
                          {p.rmeStatus==='done'?'Lihat':'Lengkapi'}
                        </button>
                        {p.rmeStatus==='done' && <button className="btn btn-secondary btn-xs">🖨️ Print</button>}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  )
}
