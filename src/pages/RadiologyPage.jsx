import { useState } from 'react'
import { radiologyOrders } from '../data/mock'

const MODALITY_COLOR = { 'X-Ray':'var(--blue)', 'CT-Scan':'var(--red)', 'USG':'var(--teal)', 'EKG':'var(--purple)', 'MRI':'var(--amber)' }
const MODALITY_BADGE = { 'X-Ray':'badge-blue', 'CT-Scan':'badge-red', 'USG':'badge-teal', 'EKG':'badge-purple', 'MRI':'badge-amber' }
const STATUS_BADGE = { waiting:'badge-amber', processing:'badge-blue', done:'badge-green' }
const STATUS_LABEL = { waiting:'Menunggu', processing:'Diproses', done:'Selesai' }

export default function RadiologyPage() {
  const [orders, setOrders] = useState(radiologyOrders)
  const [selected, setSelected] = useState(radiologyOrders[0])
  const [activeTab, setActiveTab] = useState('worklist')
  const [report, setReport] = useState('')
  const [reportSaved, setReportSaved] = useState(false)

  const advance = (id) => {
    setOrders(prev => prev.map(o => {
      if (o.id !== id) return o
      const next = { waiting:'processing', processing:'done' }
      return next[o.status] ? { ...o, status: next[o.status], radiologist: o.radiologist === '-' ? 'dr. Dewi, Sp.Rad' : o.radiologist } : o
    }))
  }

  const waitCount = orders.filter(o => o.status === 'waiting').length
  const citoCount = orders.filter(o => o.priority === 'cito').length
  const doneCount = orders.filter(o => o.status === 'done').length

  return (
    <div style={{ height:'100%', display:'flex', flexDirection:'column' }}>
      <div className="page-header">
        <div>
          <div className="page-title">Radiologi</div>
          <div className="page-sub">Senin, 23 Juni 2026 · Instalasi Radiologi</div>
        </div>
        <div className="header-actions">
          {citoCount > 0 && <span className="badge badge-red" style={{ fontSize:12, padding:'5px 12px' }}>⚡ {citoCount} CITO</span>}
          <button className="btn btn-secondary btn-sm">📊 Laporan Radiologi</button>
          <button className="btn btn-primary btn-sm">+ Order Manual</button>
        </div>
      </div>

      <div className="page-body">
        <div className="stats-grid mb-4" style={{ gridTemplateColumns:'repeat(4,1fr)' }}>
          {[
            { label:'Total Order',   value: orders.length, color:'var(--blue)',   sub:'Hari ini' },
            { label:'CITO',          value: citoCount,     color:'var(--red)',    sub:'Prioritas' },
            { label:'Antrian',       value: waitCount,     color:'var(--amber)', sub:'Menunggu pemeriksaan' },
            { label:'Selesai',       value: doneCount,     color:'var(--teal)',  sub:'Hasil tersedia' },
          ].map(s => (
            <div key={s.label} className="stat-card">
              <div className="stat-value" style={{ color:s.color, fontSize:22 }}>{s.value}</div>
              <div className="stat-label">{s.label}</div>
              <div className="stat-delta neutral">{s.sub}</div>
            </div>
          ))}
        </div>

        <div className="tab-bar">
          {[['worklist','📋 Worklist'],['viewer','🖼️ Viewer'],['report','📝 Laporan']].map(([id,label]) => (
            <button key={id} className={`tab-pill ${activeTab===id?'active':''}`} onClick={() => setActiveTab(id)}>{label}</button>
          ))}
        </div>

        {activeTab === 'worklist' && (
          <div className="grid-lr">
            <div className="card">
              <div className="card-header"><span className="card-title">Worklist Radiologi</span><span className="badge badge-amber">{waitCount} antrian</span></div>
              <div className="card-body" style={{ padding:0 }}>
                {orders.sort((a,b)=>(a.priority==='cito'?0:1)-(b.priority==='cito'?0:1)).map(o => (
                  <div key={o.id} onClick={() => setSelected(o)}
                    style={{ padding:'11px 14px', borderBottom:'1px solid var(--border)', cursor:'pointer', background: selected?.id===o.id?'var(--teal-light)':'transparent', borderLeft:`3px solid ${o.priority==='cito'?'var(--red)':'transparent'}` }}>
                    <div style={{ display:'flex', justifyContent:'space-between', marginBottom:4 }}>
                      <span style={{ fontSize:10, fontFamily:'var(--mono)', color:'var(--muted)' }}>{o.id}</span>
                      <div style={{ display:'flex', gap:4 }}>
                        {o.priority==='cito' && <span className="badge badge-red" style={{ fontSize:9 }}>CITO</span>}
                        <span className={`badge ${STATUS_BADGE[o.status]}`} style={{ fontSize:9 }}>{STATUS_LABEL[o.status]}</span>
                      </div>
                    </div>
                    <div style={{ display:'flex', gap:6, alignItems:'center', marginBottom:4 }}>
                      <span className={`badge ${MODALITY_BADGE[o.modality]||'badge-gray'}`} style={{ fontSize:9 }}>{o.modality}</span>
                      <span style={{ fontSize:12, fontWeight:600 }}>{o.patient}</span>
                    </div>
                    <div style={{ fontSize:11, color:'var(--muted)' }}>{o.body}</div>
                    <div style={{ fontSize:10, color:'var(--muted)', marginTop:3 }}>{o.doctor} · {o.ordered} WIB</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="card">
              {selected ? (
                <>
                  <div className="card-header">
                    <div>
                      <div className="card-title">{selected.patient}</div>
                      <div className="card-sub">{selected.id} · {selected.ordered} WIB</div>
                    </div>
                    <span className={`badge ${STATUS_BADGE[selected.status]}`}>{STATUS_LABEL[selected.status]}</span>
                  </div>
                  <div className="card-body">
                    <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:10, marginBottom:14 }}>
                      {[['Modalitas',selected.modality],['Pemeriksaan',selected.body],['Dokter Pengirim',selected.doctor],['Radiolog',selected.radiologist==='- '?'Belum assign':selected.radiologist]].map(([l,v]) => (
                        <div key={l}>
                          <div style={{ fontSize:10, color:'var(--muted)', marginBottom:2 }}>{l}</div>
                          <div style={{ fontSize:12, fontWeight:500 }}>{v}</div>
                        </div>
                      ))}
                    </div>

                    {selected.priority === 'cito' && (
                      <div className="alert alert-danger mb-3" style={{ fontSize:11 }}>
                        ⚡ Pemeriksaan CITO — Proses segera
                      </div>
                    )}

                    <div style={{ display:'flex', gap:8, flexDirection:'column' }}>
                      {selected.status !== 'done' && (
                        <button className="btn btn-primary w-full" style={{ justifyContent:'center' }} onClick={() => advance(selected.id)}>
                          {selected.status === 'waiting' ? '▶ Mulai Pemeriksaan' : '▶ Selesai & Input Laporan'}
                        </button>
                      )}
                      <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:8 }}>
                        <button className="btn btn-secondary btn-sm" onClick={() => setActiveTab('viewer')}>🖼️ Lihat Gambar</button>
                        <button className="btn btn-secondary btn-sm" onClick={() => setActiveTab('report')}>📝 Buat Laporan</button>
                      </div>
                    </div>
                  </div>
                </>
              ) : (
                <div style={{ display:'flex', alignItems:'center', justifyContent:'center', height:300, color:'var(--muted)', fontSize:12 }}>Pilih order radiologi</div>
              )}
            </div>
          </div>
        )}

        {activeTab === 'viewer' && (
          <div className="card">
            <div className="card-header">
              <span className="card-title">Image Viewer — {selected?.patient ?? 'Pilih Pasien'}</span>
              <div style={{ display:'flex', gap:8 }}>
                <button className="btn btn-secondary btn-sm">W/L</button>
                <button className="btn btn-secondary btn-sm">Zoom</button>
                <button className="btn btn-secondary btn-sm">Measure</button>
                <button className="btn btn-secondary btn-sm">🖨️ Print</button>
              </div>
            </div>
            <div className="card-body">
              <div style={{ display:'grid', gridTemplateColumns:'120px 1fr', gap:12, height:480 }}>
                <div style={{ display:'flex', flexDirection:'column', gap:8, overflowY:'auto' }}>
                  {orders.filter(o=>o.status==='done').map(o => (
                    <div key={o.id} onClick={() => setSelected(o)} style={{ width:'100%', aspectRatio:'1', background:'#0a1628', borderRadius:'var(--r)', border:`2px solid ${selected?.id===o.id?'var(--teal)':'#1e2d45'}`, cursor:'pointer', display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center', padding:6 }}>
                      <div style={{ fontSize:18 }}>{o.modality==='CT-Scan'?'🧠':o.modality==='X-Ray'?'🦴':o.modality==='USG'?'📡':'📋'}</div>
                      <div style={{ fontSize:8, color:'#94A3B8', textAlign:'center', marginTop:4 }}>{o.patient.split(' ')[0]}</div>
                      <div style={{ fontSize:8, color:'#64748B' }}>{o.modality}</div>
                    </div>
                  ))}
                </div>
                <div style={{ background:'#0a1628', borderRadius:'var(--r)', display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center', color:'#94A3B8', position:'relative' }}>
                  {selected?.status === 'done' ? (
                    <>
                      <div style={{ fontSize:72, marginBottom:16 }}>
                        {selected.modality==='CT-Scan'?'🧠':selected.modality==='X-Ray'?'🦴':selected.modality==='USG'?'📡':'📋'}
                      </div>
                      <div style={{ fontSize:13, color:'#e2e8f0', fontWeight:600 }}>{selected.body}</div>
                      <div style={{ fontSize:11, color:'#64748B', marginTop:4 }}>{selected.patient} · {selected.modality}</div>
                      <div style={{ fontSize:10, color:'#475569', marginTop:8 }}>Gambar DICOM tersedia di PACS system</div>
                      <div style={{ position:'absolute', top:12, right:12, background:'rgba(255,255,255,0.1)', padding:'4px 8px', borderRadius:4, fontSize:10, color:'#94A3B8' }}>
                        {selected.modality} · {selected.ordered}
                      </div>
                    </>
                  ) : (
                    <>
                      <div style={{ fontSize:48, marginBottom:12 }}>🖼️</div>
                      <div style={{ fontSize:13 }}>Gambar belum tersedia</div>
                      <div style={{ fontSize:11, marginTop:4, color:'#64748B' }}>Pemeriksaan belum selesai</div>
                    </>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'report' && (
          <div className="card">
            <div className="card-header">
              <span className="card-title">Form Laporan Radiologi</span>
              <button className="btn btn-primary btn-sm" onClick={() => { setReportSaved(true); setTimeout(()=>setReportSaved(false),2000) }}>
                {reportSaved ? '✓ Tersimpan' : 'Simpan & Verifikasi'}
              </button>
            </div>
            <div className="card-body">
              <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:14, marginBottom:16 }}>
                <div className="form-group">
                  <label className="form-label">Pasien</label>
                  <select className="form-input" value={selected?.id || ''} onChange={e => setSelected(orders.find(o=>o.id===e.target.value))}>
                    {orders.filter(o=>o.status==='done').map(o => <option key={o.id} value={o.id}>{o.patient} — {o.body}</option>)}
                  </select>
                </div>
                <div className="form-group">
                  <label className="form-label">Radiolog Pemeriksa</label>
                  <input className="form-input disabled" value="dr. Dewi Anggraini, Sp.Rad" readOnly />
                </div>
              </div>

              {[
                { label:'Klinis / Indikasi', placeholder:'Indikasi pemeriksaan dari dokter pengirim...' },
                { label:'Teknik Pemeriksaan', placeholder:'Metode dan proyeksi yang digunakan...' },
                { label:'Hasil / Deskripsi', placeholder:'Deskripsi temuan radiologis secara sistematis...' },
                { label:'Kesan / Kesimpulan', placeholder:'Ringkasan temuan dan diagnosis radiologis...' },
              ].map(f => (
                <div key={f.label} className="form-group mb-3">
                  <label className="form-label">{f.label}</label>
                  <textarea className="form-input" rows={3} placeholder={f.placeholder} style={{ resize:'vertical' }}
                    value={f.label==='Hasil / Deskripsi' ? report : undefined}
                    onChange={f.label==='Hasil / Deskripsi' ? e=>setReport(e.target.value) : undefined}
                  />
                </div>
              ))}

              <div style={{ display:'flex', gap:8 }}>
                <button className="btn btn-secondary" style={{ flex:1 }}>💾 Simpan Draft</button>
                <button className="btn btn-secondary" style={{ flex:1 }}>🖨️ Cetak Laporan</button>
                <button className="btn btn-primary" style={{ flex:1 }}>✓ Tanda Tangan Digital</button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
