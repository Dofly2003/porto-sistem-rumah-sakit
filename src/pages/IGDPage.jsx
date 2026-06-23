import { useState } from 'react'
import { igdPatients } from '../data/mock'

const ESI = {
  1: { label:'ESI 1 – Resusitasi',  color:'#7B0000', bg:'#FEF2F2', short:'Kritis' },
  2: { label:'ESI 2 – Emergensi',   color:'#A32D2D', bg:'#FEF2F2', short:'Emergensi' },
  3: { label:'ESI 3 – Urgen',       color:'#BA7517', bg:'#FFFBEB', short:'Urgen' },
  4: { label:'ESI 4 – Less Urgen',  color:'#3B6D11', bg:'#F7FEE7', short:'Semi-Urgen' },
  5: { label:'ESI 5 – Non-urgen',   color:'#185FA5', bg:'#EFF6FF', short:'Non-Urgen' },
}

const STATUS_BADGE = { treatment:'badge-teal', observation:'badge-blue', waiting:'badge-amber', done:'badge-green' }
const STATUS_LABEL = { treatment:'Penanganan', observation:'Observasi', waiting:'Menunggu', done:'Selesai' }

export default function IGDPage() {
  const [patients, setPatients] = useState(igdPatients)
  const [selected, setSelected] = useState(igdPatients[0])
  const [activeTab, setActiveTab] = useState('list')
  const [showTriage, setShowTriage] = useState(false)
  const [triage, setTriage] = useState({ name:'', age:'', gender:'L', complaint:'', esiLevel:3, bp:'', pulse:'', temp:'', spo2:'' })

  const submitTriage = () => {
    const newP = { ...triage, id:`IGD-00${patients.length+1}`, arrival: new Date().toLocaleTimeString('id-ID',{hour:'2-digit',minute:'2-digit'}), status:'waiting', doctor:'-' }
    setPatients(p => [...p, newP])
    setShowTriage(false)
    setTriage({ name:'', age:'', gender:'L', complaint:'', esiLevel:3, bp:'', pulse:'', temp:'', spo2:'' })
  }

  const critical = patients.filter(p => p.triageLevel <= 2)
  const urgent = patients.filter(p => p.triageLevel === 3)
  const nonUrgent = patients.filter(p => p.triageLevel >= 4)

  return (
    <div style={{ height:'100%', display:'flex', flexDirection:'column' }}>
      <div className="page-header">
        <div>
          <div className="page-title">IGD — Instalasi Gawat Darurat</div>
          <div className="page-sub">Senin, 23 Juni 2026 · {patients.filter(p=>p.status!=='done').length} pasien aktif</div>
        </div>
        <div className="header-actions">
          <span className="badge badge-red" style={{ fontSize:12, padding:'5px 12px' }}>🚨 {critical.length} Kritis</span>
          <button className="btn btn-primary btn-sm" onClick={() => setShowTriage(true)}>+ Triage Pasien</button>
        </div>
      </div>

      <div className="page-body">
        <div className="stats-grid mb-4" style={{ gridTemplateColumns:'repeat(5,1fr)' }}>
          {Object.entries(ESI).map(([level, cfg]) => {
            const count = patients.filter(p => p.triageLevel === Number(level)).length
            return (
              <div key={level} className="stat-card" style={{ borderLeft:`3px solid ${cfg.color}`, background:cfg.bg }}>
                <div className="stat-value" style={{ color:cfg.color, fontSize:28 }}>{count}</div>
                <div className="stat-label" style={{ fontSize:10 }}>{cfg.short}</div>
                <div style={{ fontSize:9, color:cfg.color, marginTop:2, fontWeight:600 }}>ESI {level}</div>
              </div>
            )
          })}
        </div>

        {showTriage && (
          <div style={{ position:'fixed', inset:0, background:'rgba(0,0,0,0.5)', zIndex:100, display:'flex', alignItems:'center', justifyContent:'center' }}>
            <div className="card" style={{ width:520, maxHeight:'90vh', overflowY:'auto' }}>
              <div className="card-header">
                <span className="card-title">Form Triage IGD</span>
                <button className="btn btn-secondary btn-sm" onClick={() => setShowTriage(false)}>✕</button>
              </div>
              <div className="card-body">
                <div className="form-grid-2 mb-3">
                  <div className="form-group"><label className="form-label">Nama Pasien</label><input className="form-input" placeholder="Nama lengkap" value={triage.name} onChange={e=>setTriage(t=>({...t,name:e.target.value}))} /></div>
                  <div className="form-group"><label className="form-label">Usia</label><input className="form-input" placeholder="Tahun" type="number" value={triage.age} onChange={e=>setTriage(t=>({...t,age:e.target.value}))} /></div>
                </div>
                <div className="form-group mb-3">
                  <label className="form-label">Keluhan Utama</label>
                  <textarea className="form-input" rows={2} placeholder="Keluhan yang dirasakan pasien..." value={triage.complaint} onChange={e=>setTriage(t=>({...t,complaint:e.target.value}))} />
                </div>
                <div className="form-group mb-3">
                  <label className="form-label">Level Triage (ESI)</label>
                  <div style={{ display:'grid', gridTemplateColumns:'repeat(5,1fr)', gap:6 }}>
                    {Object.entries(ESI).map(([l, cfg]) => (
                      <button key={l} onClick={() => setTriage(t=>({...t,esiLevel:Number(l)}))}
                        style={{ padding:'8px 4px', borderRadius:'var(--r)', border:`2px solid ${triage.esiLevel===Number(l)?cfg.color:'var(--border)'}`, background:triage.esiLevel===Number(l)?cfg.bg:'transparent', cursor:'pointer', transition:'all 0.15s' }}>
                        <div style={{ fontSize:18, fontWeight:900, color:cfg.color }}>{l}</div>
                        <div style={{ fontSize:9, color:cfg.color, marginTop:2 }}>{cfg.short}</div>
                      </button>
                    ))}
                  </div>
                </div>
                <div style={{ display:'grid', gridTemplateColumns:'repeat(4,1fr)', gap:10, marginBottom:16 }}>
                  {[['bp','TD (mmHg)','120/80'],['pulse','Nadi (/min)','80'],['temp','Suhu (°C)','36.5'],['spo2','SpO2 (%)','98']].map(([k,l,ph]) => (
                    <div key={k} className="form-group">
                      <label className="form-label" style={{ fontSize:10 }}>{l}</label>
                      <input className="form-input" placeholder={ph} value={triage[k]} onChange={e=>setTriage(t=>({...t,[k]:e.target.value}))} />
                    </div>
                  ))}
                </div>
                <div style={{ display:'flex', gap:8 }}>
                  <button className="btn btn-secondary" style={{ flex:1 }} onClick={() => setShowTriage(false)}>Batal</button>
                  <button className="btn btn-primary" style={{ flex:1 }} onClick={submitTriage}>✓ Simpan Triage</button>
                </div>
              </div>
            </div>
          </div>
        )}

        <div className="tab-bar">
          {[['list','📋 Daftar Pasien'],['vitals','📊 Monitoring Vital'],['log','📝 Log IGD']].map(([id,label]) => (
            <button key={id} className={`tab-pill ${activeTab===id?'active':''}`} onClick={() => setActiveTab(id)}>{label}</button>
          ))}
        </div>

        {activeTab === 'list' && (
          <div className="grid-lr">
            <div style={{ display:'flex', flexDirection:'column', gap:10 }}>
              {patients.filter(p => p.status !== 'done').sort((a,b) => a.triageLevel - b.triageLevel).map(p => {
                const esi = ESI[p.triageLevel]
                return (
                  <div key={p.id} onClick={() => setSelected(p)}
                    style={{ padding:'12px 14px', borderRadius:'var(--r)', border:`1px solid ${selected?.id===p.id?esi.color:'var(--border)'}`, background:selected?.id===p.id?esi.bg:'var(--white)', cursor:'pointer', borderLeft:`4px solid ${esi.color}`, transition:'all 0.12s' }}>
                    <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:5 }}>
                      <div style={{ display:'flex', gap:6, alignItems:'center' }}>
                        <span style={{ fontSize:18, fontWeight:900, color:esi.color, fontFamily:'var(--mono)', minWidth:20 }}>{p.triageLevel}</span>
                        <div>
                          <div style={{ fontSize:12, fontWeight:600 }}>{p.name}</div>
                          <div style={{ fontSize:10, color:'var(--muted)' }}>{p.age}th · {p.gender === 'L' ? '♂' : '♀'} · Datang: {p.arrival}</div>
                        </div>
                      </div>
                      <span className={`badge ${STATUS_BADGE[p.status]}`} style={{ fontSize:10 }}>{STATUS_LABEL[p.status]}</span>
                    </div>
                    <div style={{ fontSize:11, color:'var(--muted)' }}>{p.complaint}</div>
                    {p.doctor !== '-' && <div style={{ fontSize:10, color:esi.color, marginTop:4, fontWeight:500 }}>Dokter: {p.doctor}</div>}
                  </div>
                )
              })}
            </div>

            <div className="card">
              {selected ? (
                <>
                  <div className="card-header" style={{ background:ESI[selected.triageLevel].bg }}>
                    <div>
                      <div className="card-title">{selected.name}</div>
                      <div className="card-sub">{selected.age} th · {selected.gender === 'L' ? 'Laki-laki' : 'Perempuan'}</div>
                    </div>
                    <div style={{ display:'flex', gap:6, flexDirection:'column', alignItems:'flex-end' }}>
                      <span style={{ fontSize:22, fontWeight:900, color:ESI[selected.triageLevel].color }}>ESI {selected.triageLevel}</span>
                      <span className={`badge ${STATUS_BADGE[selected.status]}`}>{STATUS_LABEL[selected.status]}</span>
                    </div>
                  </div>
                  <div className="card-body">
                    <div className="alert" style={{ background:ESI[selected.triageLevel].bg, border:`1px solid ${ESI[selected.triageLevel].color}33`, marginBottom:14, fontSize:11 }}>
                      <strong>Keluhan:</strong> {selected.complaint}
                    </div>

                    <div style={{ display:'grid', gridTemplateColumns:'repeat(4,1fr)', gap:10, marginBottom:14 }}>
                      {[['TD',selected.bp,'mmHg'],['Nadi',selected.pulse,'/min'],['Suhu',selected.temp,'°C'],['SpO2',selected.spo2,'%']].map(([l,v,u]) => {
                        const isAlert = (l==='SpO2'&&Number(v)<95)||(l==='Nadi'&&(Number(v)>100||Number(v)<60))||(l==='Suhu'&&Number(v)>37.5)
                        return (
                          <div key={l} style={{ textAlign:'center', padding:'10px', background: isAlert ? '#FEF2F2' : 'var(--light)', borderRadius:'var(--r-lg)', border: isAlert ? '1px solid var(--red)33' : '1px solid var(--border)' }}>
                            <div style={{ fontSize:20, fontWeight:700, color: isAlert ? 'var(--red)' : 'var(--text)' }}>{v}</div>
                            <div style={{ fontSize:9, color:'var(--muted)', marginTop:2 }}>{l} · {u}</div>
                          </div>
                        )
                      })}
                    </div>

                    <div style={{ fontSize:11, color:'var(--muted)', marginBottom:4 }}>DPJP</div>
                    <select className="form-input mb-3" defaultValue={selected.doctor}>
                      <option>— Belum di-assign —</option>
                      <option>dr. Ahmad Fauzi, Sp.PD</option>
                      <option>dr. Budi Hartono</option>
                      <option>dr. Susanto, Sp.B</option>
                    </select>

                    <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:8 }}>
                      <button className="btn btn-secondary btn-sm">🧪 Order Lab</button>
                      <button className="btn btn-secondary btn-sm">📸 Order Radiologi</button>
                      <button className="btn btn-secondary btn-sm">💊 E-Resep</button>
                      <button className="btn btn-primary btn-sm">🛏️ Rawat Inap</button>
                    </div>

                    <div className="divider" />
                    <button className="btn btn-secondary w-full" style={{ justifyContent:'center' }}>
                      ✓ Selesai / Pulangkan Pasien
                    </button>
                  </div>
                </>
              ) : (
                <div style={{ display:'flex', alignItems:'center', justifyContent:'center', height:300, color:'var(--muted)', fontSize:12 }}>
                  Pilih pasien untuk melihat detail
                </div>
              )}
            </div>
          </div>
        )}

        {activeTab === 'vitals' && (
          <div className="card">
            <div className="card-header"><span className="card-title">Monitoring Tanda Vital</span><span className="badge badge-gray">Real-time · {new Date().toLocaleTimeString('id-ID')}</span></div>
            <table className="data-table">
              <thead><tr><th>Pasien</th><th>ESI</th><th>TD (mmHg)</th><th>Nadi (/min)</th><th>Suhu (°C)</th><th>SpO2 (%)</th><th>Status</th></tr></thead>
              <tbody>
                {patients.filter(p=>p.status!=='done').sort((a,b)=>a.triageLevel-b.triageLevel).map(p => {
                  const esi = ESI[p.triageLevel]
                  const spo2Alert = Number(p.spo2) < 95
                  const pulseAlert = Number(p.pulse) > 100 || Number(p.pulse) < 60
                  return (
                    <tr key={p.id}>
                      <td><div className="td-name">{p.name}</div><div className="td-meta">{p.age}th · Arr: {p.arrival}</div></td>
                      <td><span style={{ fontWeight:900, color:esi.color, fontFamily:'var(--mono)' }}>{p.triageLevel}</span></td>
                      <td style={{ fontFamily:'var(--mono)', fontWeight:500 }}>{p.bp}</td>
                      <td style={{ fontFamily:'var(--mono)', fontWeight:500, color: pulseAlert ? 'var(--red)' : 'inherit' }}>{p.pulse} {pulseAlert && '⚠'}</td>
                      <td style={{ fontFamily:'var(--mono)', fontWeight:500, color: Number(p.temp)>37.5?'var(--amber)':'inherit' }}>{p.temp}</td>
                      <td style={{ fontFamily:'var(--mono)', fontWeight:500, color: spo2Alert ? 'var(--red)' : 'var(--teal)' }}>{p.spo2} {spo2Alert && '⚠'}</td>
                      <td><span className={`badge ${STATUS_BADGE[p.status]}`}>{STATUS_LABEL[p.status]}</span></td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        )}

        {activeTab === 'log' && (
          <div className="card">
            <div className="card-header"><span className="card-title">Log Aktivitas IGD Hari Ini</span></div>
            <div className="card-body" style={{ padding:0 }}>
              {[
                { time:'09:55', event:'Triage', patient:'Rizky Firmansyah', detail:'ESI 5 — Gatal alergi', actor:'Ns. Dewi' },
                { time:'09:25', event:'Admisi', patient:'Pak Wirawan', detail:'ESI 2 → Penanganan, order CT-Scan kepala', actor:'dr. Ahmad Fauzi' },
                { time:'09:10', event:'Triage', patient:'Ibu Ratna Dewi', detail:'ESI 3 — Mual muntah, pasang infus', actor:'Ns. Dewi' },
                { time:'08:55', event:'Triage', patient:'Adi Nugroho', detail:'ESI 3 — Fraktur radius, order X-Ray', actor:'Ns. Rini' },
                { time:'08:32', event:'Triage', patient:'Ibu Sari Utami', detail:'ESI 2 → Penanganan segera', actor:'Ns. Rini' },
                { time:'08:20', event:'Order', patient:'Pak Joko Widodo', detail:'Lab CITO: Troponin I, CKMB, PT/APTT', actor:'dr. Ahmad Fauzi' },
                { time:'08:15', event:'Triage', patient:'Pak Joko Widodo', detail:'ESI 1 → Resusitasi, O2 masker, IV line', actor:'Ns. Rini' },
              ].map((log, i) => (
                <div key={i} style={{ display:'flex', gap:14, padding:'10px 14px', borderBottom:'1px solid var(--border)' }}>
                  <span style={{ fontFamily:'var(--mono)', fontSize:11, color:'var(--muted)', minWidth:42 }}>{log.time}</span>
                  <span className={`badge ${log.event==='Triage'?'badge-amber':log.event==='Admisi'?'badge-blue':'badge-gray'}`} style={{ fontSize:9, height:'fit-content' }}>{log.event}</span>
                  <div style={{ flex:1 }}>
                    <div style={{ fontSize:12, fontWeight:600 }}>{log.patient}</div>
                    <div style={{ fontSize:11, color:'var(--muted)' }}>{log.detail}</div>
                  </div>
                  <span style={{ fontSize:10, color:'var(--muted)', whiteSpace:'nowrap' }}>{log.actor}</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
