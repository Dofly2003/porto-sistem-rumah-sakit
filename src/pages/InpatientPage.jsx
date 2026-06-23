import { useState } from 'react'
import { inpatients } from '../data/mock'

const WARD_CONFIG = {
  ICU:     { total:12, color:'var(--red)',    bg:'#FEF2F2' },
  Interna: { total:40, color:'var(--blue)',   bg:'#EFF6FF' },
  Bedah:   { total:28, color:'var(--purple)', bg:'#F5F3FF' },
  Anak:    { total:24, color:'var(--teal)',   bg:'#F0FDF4' },
  Obgyn:   { total:20, color:'var(--green)',  bg:'#F7FEE7' },
}

const STATUS_COLOR = { critical:'var(--red)', stable:'var(--teal)', monitoring:'var(--amber)' }
const STATUS_LABEL = { critical:'Kritis', stable:'Stabil', monitoring:'Observasi' }
const STATUS_BADGE = { critical:'badge-red', stable:'badge-green', monitoring:'badge-amber' }

export default function InpatientPage() {
  const [activeTab, setActiveTab] = useState('bed')
  const [selectedPatient, setSelectedPatient] = useState(null)
  const [cpptNote, setCpptNote] = useState({ s:'', o:'', a:'', p:'' })
  const [noteSaved, setNoteSaved] = useState(false)

  const wardGroups = Object.keys(WARD_CONFIG).reduce((acc, ward) => {
    acc[ward] = inpatients.filter(p => p.ward === ward)
    return acc
  }, {})

  const totalOccupied = inpatients.length
  const totalBeds = Object.values(WARD_CONFIG).reduce((s, w) => s + w.total, 0)
  const bor = Math.round((totalOccupied / totalBeds) * 100)

  const saveNote = () => {
    setNoteSaved(true)
    setTimeout(() => setNoteSaved(false), 2000)
  }

  return (
    <div style={{ height:'100%', display:'flex', flexDirection:'column' }}>
      <div className="page-header">
        <div>
          <div className="page-title">Rawat Inap</div>
          <div className="page-sub">Senin, 23 Juni 2026 · {totalOccupied}/{totalBeds} TT terisi · BOR {bor}%</div>
        </div>
        <div className="header-actions">
          <button className="btn btn-secondary btn-sm">📋 Daftar Tunggu Masuk</button>
          <button className="btn btn-primary btn-sm">+ Admisi Pasien</button>
        </div>
      </div>

      <div className="page-body">
        <div className="stats-grid mb-4" style={{ gridTemplateColumns:'repeat(5,1fr)' }}>
          {Object.entries(WARD_CONFIG).map(([ward, cfg]) => {
            const occ = wardGroups[ward]?.length ?? 0
            const pct = Math.round((occ / cfg.total) * 100)
            return (
              <div key={ward} className="stat-card" style={{ borderLeft:`3px solid ${cfg.color}` }}>
                <div className="stat-value" style={{ color:cfg.color, fontSize:22 }}>{occ}<span style={{ fontSize:13, fontWeight:400, color:'var(--muted)' }}>/{cfg.total}</span></div>
                <div className="stat-label">{ward}</div>
                <div style={{ marginTop:6, height:4, background:'var(--light)', borderRadius:2 }}>
                  <div style={{ height:'100%', width:`${pct}%`, background:cfg.color, borderRadius:2 }} />
                </div>
                <div style={{ fontSize:9, color:'var(--muted)', marginTop:3 }}>{pct}% terisi</div>
              </div>
            )
          })}
        </div>

        <div className="tab-bar">
          {[['bed','🏥 Peta Tempat Tidur'],['list','📋 Daftar Pasien'],['cppt','📓 CPPT'],['discharge','🚪 Rencana Pulang']].map(([id,label]) => (
            <button key={id} className={`tab-pill ${activeTab===id?'active':''}`} onClick={() => setActiveTab(id)}>{label}</button>
          ))}
        </div>

        {activeTab === 'bed' && (
          <div style={{ display:'flex', flexDirection:'column', gap:14 }}>
            {Object.entries(WARD_CONFIG).map(([ward, cfg]) => {
              const occupied = wardGroups[ward] ?? []
              const empty = cfg.total - occupied.length
              return (
                <div key={ward} className="card">
                  <div className="card-header">
                    <span className="card-title">{ward === 'ICU' ? 'ICU / ICCU' : `Ruang ${ward}`}</span>
                    <div style={{ display:'flex', gap:8, alignItems:'center' }}>
                      <span className="badge badge-gray">{occupied.length}/{cfg.total} TT</span>
                      <span className={`badge ${occupied.length / cfg.total >= 0.9 ? 'badge-red' : occupied.length / cfg.total >= 0.7 ? 'badge-amber' : 'badge-green'}`}>
                        {Math.round((occupied.length / cfg.total) * 100)}%
                      </span>
                    </div>
                  </div>
                  <div className="card-body">
                    <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fill, minmax(130px,1fr))', gap:8 }}>
                      {occupied.map(p => (
                        <div key={p.id} onClick={() => { setSelectedPatient(p); setActiveTab('list') }}
                          style={{ padding:'8px 10px', borderRadius:'var(--r)', border:`1px solid ${STATUS_COLOR[p.status]}44`, background:STATUS_COLOR[p.status]+'11', cursor:'pointer', transition:'all 0.12s' }}>
                          <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:4 }}>
                            <span style={{ fontSize:10, fontFamily:'var(--mono)', color:'var(--muted)' }}>{p.bed}</span>
                            <span style={{ width:8, height:8, borderRadius:'50%', background:STATUS_COLOR[p.status], display:'inline-block' }} />
                          </div>
                          <div style={{ fontSize:11, fontWeight:600, color:'var(--text)' }}>{p.name}</div>
                          <div style={{ fontSize:9, color:'var(--muted)', marginTop:2 }}>{p.age}th · Hari ke-{p.day}</div>
                        </div>
                      ))}
                      {Array.from({ length: Math.min(empty, 8) }).map((_, i) => (
                        <div key={`empty-${i}`} style={{ padding:'8px 10px', borderRadius:'var(--r)', border:'1px dashed var(--border)', background:'var(--light)', display:'flex', alignItems:'center', justifyContent:'center' }}>
                          <span style={{ fontSize:10, color:'var(--border)' }}>Kosong</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        )}

        {activeTab === 'list' && (
          <div className="card">
            <div className="card-header">
              <span className="card-title">Daftar Pasien Rawat Inap</span>
              <div style={{ display:'flex', gap:8 }}>
                <select className="form-input" style={{ height:32, fontSize:12, maxWidth:140 }}>
                  <option>Semua Ruangan</option>
                  {Object.keys(WARD_CONFIG).map(w => <option key={w}>{w}</option>)}
                </select>
              </div>
            </div>
            <table className="data-table">
              <thead>
                <tr><th>Pasien</th><th>Ruang/TT</th><th>Tgl Masuk</th><th>Hari Ke</th><th>Diagnosis</th><th>DPJP</th><th>Jaminan</th><th>Status</th><th>Aksi</th></tr>
              </thead>
              <tbody>
                {inpatients.map(p => (
                  <tr key={p.id} style={{ background: selectedPatient?.id === p.id ? 'var(--teal-light)' : 'transparent' }} onClick={() => setSelectedPatient(p)}>
                    <td>
                      <div className="td-name">{p.name}</div>
                      <div className="td-meta">{p.age}th · {p.gender === 'L' ? 'Laki-laki' : 'Perempuan'} · {p.rm}</div>
                    </td>
                    <td><span style={{ fontFamily:'var(--mono)', fontSize:11, fontWeight:600 }}>{p.ward} / {p.bed}</span></td>
                    <td style={{ fontSize:11, color:'var(--muted)' }}>{p.admission}</td>
                    <td style={{ textAlign:'center', fontFamily:'var(--mono)', fontWeight:700, color: p.day >= 5 ? 'var(--amber)' : 'var(--text)' }}>{p.day}</td>
                    <td style={{ fontSize:11, maxWidth:160 }}>{p.dx}</td>
                    <td style={{ fontSize:11, color:'var(--muted)' }}>{p.doctor}</td>
                    <td><span className="badge badge-blue" style={{ fontSize:9 }}>{p.insurance}</span></td>
                    <td><span className={`badge ${STATUS_BADGE[p.status]}`}>{STATUS_LABEL[p.status]}</span></td>
                    <td>
                      <div style={{ display:'flex', gap:4 }}>
                        <button className="btn btn-secondary btn-xs" onClick={e => { e.stopPropagation(); setSelectedPatient(p); setActiveTab('cppt') }}>CPPT</button>
                        <button className="btn btn-secondary btn-xs">Visite</button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {activeTab === 'cppt' && (
          <div className="grid-lr">
            <div className="card">
              <div className="card-header"><span className="card-title">Pilih Pasien</span></div>
              <div className="card-body" style={{ padding:0 }}>
                {inpatients.map(p => (
                  <div key={p.id} onClick={() => setSelectedPatient(p)}
                    style={{ padding:'10px 14px', borderBottom:'1px solid var(--border)', cursor:'pointer', background: selectedPatient?.id === p.id ? 'var(--teal-light)' : 'transparent' }}>
                    <div style={{ fontSize:12, fontWeight:600 }}>{p.name}</div>
                    <div style={{ fontSize:10, color:'var(--muted)', marginTop:2 }}>{p.ward} · {p.bed} · Hari ke-{p.day}</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="card">
              {selectedPatient ? (
                <>
                  <div className="card-header">
                    <div>
                      <div className="card-title">CPPT — {selectedPatient.name}</div>
                      <div className="card-sub">{selectedPatient.ward} / {selectedPatient.bed} · {selectedPatient.dx}</div>
                    </div>
                    <button className="btn btn-primary btn-sm" onClick={saveNote} disabled={noteSaved}>
                      {noteSaved ? '✓ Tersimpan' : 'Simpan CPPT'}
                    </button>
                  </div>
                  <div className="card-body">
                    <div style={{ fontSize:11, color:'var(--muted)', marginBottom:12 }}>Senin, 23 Juni 2026 · 10:30 WIB · dr. Ahmad Fauzi, Sp.PD</div>
                    {[['S','Subjektif (Keluhan Pasien)'],['O','Objektif (Pemeriksaan)'],['A','Assessment (Diagnosis)'],['P','Planning (Rencana)']].map(([k, label]) => (
                      <div key={k} className="form-group mb-3">
                        <label className="form-label">
                          <span style={{ fontFamily:'var(--mono)', fontWeight:700, color:'var(--teal)', marginRight:6 }}>{k}</span>{label}
                        </label>
                        <textarea className="form-input" rows={3} placeholder={`Tulis catatan ${label.toLowerCase()}...`}
                          value={cpptNote[k.toLowerCase()]}
                          onChange={e => setCpptNote(n => ({ ...n, [k.toLowerCase()]: e.target.value }))}
                          style={{ resize:'vertical' }} />
                      </div>
                    ))}

                    <div className="divider" />
                    <div style={{ fontSize:11, color:'var(--muted)', marginBottom:6 }}>Riwayat CPPT Sebelumnya</div>
                    {[
                      { date:'22 Jun 10:00', doctor:'dr. Ahmad Fauzi', s:'Keluhan berkurang, masih lemah', a:selectedPatient.dx },
                      { date:'21 Jun 09:30', doctor:'dr. Ahmad Fauzi', s:'Kondisi saat masuk, keluhan utama', a:selectedPatient.dx },
                    ].map((h, i) => (
                      <div key={i} style={{ padding:'10px 12px', background:'var(--light)', borderRadius:'var(--r)', marginBottom:8, fontSize:11 }}>
                        <div style={{ display:'flex', justifyContent:'space-between', marginBottom:4 }}>
                          <span style={{ fontWeight:600 }}>{h.doctor}</span>
                          <span style={{ color:'var(--muted)' }}>{h.date}</span>
                        </div>
                        <div style={{ color:'var(--muted)' }}>S: {h.s}</div>
                        <div style={{ color:'var(--muted)' }}>A: {h.a}</div>
                      </div>
                    ))}
                  </div>
                </>
              ) : (
                <div style={{ display:'flex', alignItems:'center', justifyContent:'center', height:300, color:'var(--muted)', fontSize:12 }}>
                  Pilih pasien untuk input CPPT
                </div>
              )}
            </div>
          </div>
        )}

        {activeTab === 'discharge' && (
          <div className="card">
            <div className="card-header"><span className="card-title">Rencana Pulang Pasien</span><span className="badge badge-amber">3 pasien dijadwalkan pulang</span></div>
            <table className="data-table">
              <thead><tr><th>Pasien</th><th>Ruangan</th><th>Hari Ke</th><th>Rencana Pulang</th><th>Checklist</th><th>Status</th><th>Aksi</th></tr></thead>
              <tbody>
                {inpatients.filter(p => p.day >= 2).map(p => {
                  const checks = [
                    { label:'Obat Pulang',    done: p.day >= 3 },
                    { label:'Surat Keterangan', done: p.day >= 3 },
                    { label:'Penyelesaian Adm', done: p.day < 4 },
                    { label:'Edukasi Pasien',  done: false },
                  ]
                  const donePct = Math.round((checks.filter(c => c.done).length / checks.length) * 100)
                  return (
                    <tr key={p.id}>
                      <td><div className="td-name">{p.name}</div><div className="td-meta">{p.rm}</div></td>
                      <td style={{ fontFamily:'var(--mono)', fontSize:11 }}>{p.ward}/{p.bed}</td>
                      <td style={{ textAlign:'center', fontWeight:700, color: p.day >= 5 ? 'var(--amber)' : 'var(--text)', fontFamily:'var(--mono)' }}>{p.day}</td>
                      <td style={{ fontSize:11 }}>{p.day >= 4 ? '23 Jun 2026' : '24–25 Jun 2026'}</td>
                      <td>
                        <div style={{ display:'flex', gap:6, flexWrap:'wrap' }}>
                          {checks.map(c => (
                            <span key={c.label} style={{ fontSize:9, padding:'2px 6px', borderRadius:3, background: c.done ? '#F0FDF4' : '#FEF2F2', color: c.done ? 'var(--teal)' : 'var(--red)', border:`1px solid ${c.done ? 'var(--teal)' : 'var(--red)'}33` }}>
                              {c.done ? '✓' : '○'} {c.label}
                            </span>
                          ))}
                        </div>
                      </td>
                      <td>
                        <div style={{ display:'flex', alignItems:'center', gap:6 }}>
                          <div style={{ flex:1, height:6, background:'var(--light)', borderRadius:3, overflow:'hidden', minWidth:60 }}>
                            <div style={{ height:'100%', width:`${donePct}%`, background: donePct === 100 ? 'var(--teal)' : 'var(--amber)', borderRadius:3 }} />
                          </div>
                          <span style={{ fontSize:10, color:'var(--muted)', fontFamily:'var(--mono)' }}>{donePct}%</span>
                        </div>
                      </td>
                      <td>
                        <div style={{ display:'flex', gap:4 }}>
                          <button className="btn btn-secondary btn-xs">Resume</button>
                          <button className="btn btn-primary btn-xs">Pulangkan</button>
                        </div>
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  )
}
