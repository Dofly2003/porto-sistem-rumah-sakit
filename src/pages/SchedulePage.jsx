import { useState } from 'react'
import { doctorSchedule } from '../data/mock'

const DAYS = ['Sen','Sel','Rab','Kam','Jum','Sab','Min']
const DATES = ['23','24','25','26','27','28','29']

function SessionCell({ sessions }) {
  if (!sessions || sessions.length === 0) {
    return <div style={{ textAlign:'center', fontSize:10, color:'var(--border)', padding:'8px 0' }}>—</div>
  }
  return (
    <div style={{ display:'flex', flexDirection:'column', gap:4 }}>
      {sessions.map((s, i) => {
        const pct = Math.round((s.booked / s.quota) * 100)
        const color = pct >= 100 ? 'var(--red)' : pct >= 80 ? 'var(--amber)' : 'var(--teal)'
        const bg = pct >= 100 ? '#FEF2F2' : pct >= 80 ? '#FFFBEB' : '#F0FDF4'
        return (
          <div key={i} style={{ background:bg, border:`1px solid ${color}22`, borderRadius:'var(--r)', padding:'5px 7px', fontSize:10 }}>
            <div style={{ fontWeight:600, color, marginBottom:2 }}>{pct >= 100 ? 'PENUH' : pct >= 80 ? 'Hampir Penuh' : 'Tersedia'}</div>
            <div style={{ color:'var(--muted)', fontSize:9 }}>{s.time}</div>
            <div style={{ fontFamily:'var(--mono)', fontSize:9, color, marginTop:2 }}>{s.booked}/{s.quota} slot</div>
          </div>
        )
      })}
    </div>
  )
}

export default function SchedulePage() {
  const [activeTab, setActiveTab] = useState('weekly')
  const [selectedDoctor, setSelectedDoctor] = useState(null)
  const [weekOffset, setWeekOffset] = useState(0)

  const totalSlots = doctorSchedule.reduce((sum, d) => sum + d.schedule.reduce((s2, day) => s2 + day.sessions.reduce((s3, ses) => s3 + ses.quota, 0), 0), 0)
  const totalBooked = doctorSchedule.reduce((sum, d) => sum + d.schedule.reduce((s2, day) => s2 + day.sessions.reduce((s3, ses) => s3 + ses.booked, 0), 0), 0)

  return (
    <div style={{ height:'100%', display:'flex', flexDirection:'column' }}>
      <div className="page-header">
        <div>
          <div className="page-title">Jadwal Dokter</div>
          <div className="page-sub">Minggu 23–29 Juni 2026 · {doctorSchedule.length} dokter aktif</div>
        </div>
        <div className="header-actions">
          <button className="btn btn-secondary btn-sm">📥 Export Jadwal</button>
          <button className="btn btn-primary btn-sm">+ Tambah Jadwal</button>
        </div>
      </div>

      <div className="page-body">
        <div className="stats-grid mb-4" style={{ gridTemplateColumns:'repeat(4,1fr)' }}>
          {[
            { label:'Total Dokter Aktif',   value: doctorSchedule.length,        color:'var(--blue)',   sub:'Semua poli' },
            { label:'Total Slot Minggu Ini',value: totalSlots,                    color:'var(--teal)',   sub:'Semua sesi' },
            { label:'Slot Terisi',          value: totalBooked,                   color:'var(--amber)',  sub:`${Math.round((totalBooked/totalSlots)*100)}% terisi` },
            { label:'Slot Tersisa',         value: totalSlots - totalBooked,      color:'var(--green)',  sub:'Masih bisa booking' },
          ].map(s => (
            <div key={s.label} className="stat-card">
              <div className="stat-value" style={{ color:s.color, fontSize:22 }}>{s.value}</div>
              <div className="stat-label">{s.label}</div>
              <div className="stat-delta neutral">{s.sub}</div>
            </div>
          ))}
        </div>

        <div className="tab-bar">
          {[['weekly','📅 Tampilan Mingguan'],['list','📋 Daftar Jadwal'],['quota','📊 Kuota Poli']].map(([id,label]) => (
            <button key={id} className={`tab-pill ${activeTab===id?'active':''}`} onClick={() => setActiveTab(id)}>{label}</button>
          ))}
        </div>

        {activeTab === 'weekly' && (
          <div className="card">
            <div className="card-header">
              <span className="card-title">Jadwal Minggu Ini</span>
              <div style={{ display:'flex', gap:8, alignItems:'center' }}>
                <button className="btn btn-secondary btn-xs" onClick={() => setWeekOffset(w => w - 1)}>← Prev</button>
                <span style={{ fontSize:12, color:'var(--muted)', minWidth:140, textAlign:'center' }}>23–29 Juni 2026</span>
                <button className="btn btn-secondary btn-xs" onClick={() => setWeekOffset(w => w + 1)}>Next →</button>
              </div>
            </div>
            <div style={{ overflowX:'auto' }}>
              <table style={{ width:'100%', borderCollapse:'collapse', minWidth:800 }}>
                <thead>
                  <tr style={{ background:'var(--light)' }}>
                    <th style={{ padding:'10px 14px', textAlign:'left', fontSize:11, color:'var(--muted)', fontWeight:600, minWidth:160, borderBottom:'1px solid var(--border)' }}>Dokter / Poli</th>
                    {DAYS.map((d, i) => (
                      <th key={d} style={{ padding:'10px 8px', textAlign:'center', fontSize:11, color: i < 5 ? 'var(--text)' : 'var(--muted)', fontWeight:600, borderBottom:'1px solid var(--border)', minWidth:100 }}>
                        <div>{d}</div>
                        <div style={{ fontSize:10, fontWeight:400, color:'var(--muted)' }}>{DATES[i]} Jun</div>
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {doctorSchedule.map(doc => (
                    <tr key={doc.doctor} style={{ borderBottom:'1px solid var(--border)' }}>
                      <td style={{ padding:'10px 14px', verticalAlign:'top' }}>
                        <div style={{ fontSize:12, fontWeight:600 }}>{doc.doctor}</div>
                        <div style={{ fontSize:10, color:'var(--muted)', marginTop:2 }}>{doc.specialty}</div>
                      </td>
                      {DAYS.map(day => {
                        const dayData = doc.schedule.find(s => s.day === day)
                        return (
                          <td key={day} style={{ padding:'6px 8px', verticalAlign:'top' }}>
                            <SessionCell sessions={dayData?.sessions ?? []} />
                          </td>
                        )
                      })}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="card-footer">
              <div style={{ display:'flex', gap:16, fontSize:11 }}>
                {[['#F0FDF4','var(--teal)','Tersedia'],['#FFFBEB','var(--amber)','Hampir Penuh'],['#FEF2F2','var(--red)','Penuh'],].map(([bg,c,l]) => (
                  <span key={l} style={{ display:'flex', alignItems:'center', gap:5 }}>
                    <span style={{ width:12, height:12, borderRadius:3, background:bg, border:`1px solid ${c}44`, display:'inline-block' }} />{l}
                  </span>
                ))}
              </div>
            </div>
          </div>
        )}

        {activeTab === 'list' && (
          <div className="card">
            <div className="card-header">
              <span className="card-title">Daftar Jadwal Praktik</span>
              <div style={{ display:'flex', gap:8 }}>
                <select className="form-input" style={{ maxWidth:180, height:32, fontSize:12 }}>
                  <option>Semua Poli</option>
                  <option>Poli Interna</option>
                  <option>Poli Umum</option>
                  <option>Poli Bedah</option>
                  <option>Poli Obgyn</option>
                  <option>Poli Anak</option>
                </select>
              </div>
            </div>
            <table className="data-table">
              <thead>
                <tr><th>Dokter</th><th>Spesialisasi</th><th>Hari</th><th>Jam</th><th>Kuota</th><th>Terisi</th><th>Status</th><th>Aksi</th></tr>
              </thead>
              <tbody>
                {doctorSchedule.flatMap(doc =>
                  doc.schedule.flatMap(day =>
                    day.sessions.map((ses, si) => {
                      const pct = Math.round((ses.booked / ses.quota) * 100)
                      return (
                        <tr key={`${doc.doctor}-${day.day}-${si}`}>
                          <td><div className="td-name" style={{ fontSize:12 }}>{doc.doctor}</div></td>
                          <td><span className="badge badge-gray" style={{ fontSize:10 }}>{doc.specialty}</span></td>
                          <td style={{ fontFamily:'var(--mono)', fontSize:11 }}>{day.day}, {DATES[DAYS.indexOf(day.day)]} Jun</td>
                          <td style={{ fontSize:11 }}>{ses.time}</td>
                          <td style={{ fontFamily:'var(--mono)', textAlign:'right' }}>{ses.quota}</td>
                          <td style={{ fontFamily:'var(--mono)', textAlign:'right', color: pct >= 100 ? 'var(--red)' : pct >= 80 ? 'var(--amber)' : 'var(--teal)' }}>{ses.booked}</td>
                          <td>
                            <span className={`badge ${pct >= 100 ? 'badge-red' : pct >= 80 ? 'badge-amber' : 'badge-green'}`}>
                              {pct >= 100 ? 'Penuh' : pct >= 80 ? 'Hampir Penuh' : 'Tersedia'}
                            </span>
                          </td>
                          <td>
                            <div style={{ display:'flex', gap:4 }}>
                              <button className="btn btn-secondary btn-xs">Edit</button>
                              <button className="btn btn-secondary btn-xs">Tutup</button>
                            </div>
                          </td>
                        </tr>
                      )
                    })
                  )
                )}
              </tbody>
            </table>
          </div>
        )}

        {activeTab === 'quota' && (
          <div className="card">
            <div className="card-header"><span className="card-title">Ringkasan Kuota per Poli</span><span className="badge badge-gray">Minggu 23–29 Jun</span></div>
            <div className="card-body">
              {['Poli Interna','Poli Umum','Poli Bedah','Poli Obgyn','Poli Anak','Radiologi'].map(poly => {
                const docs = doctorSchedule.filter(d => d.specialty === poly)
                const quota = docs.reduce((s, d) => s + d.schedule.reduce((s2, day) => s2 + day.sessions.reduce((s3, ses) => s3 + ses.quota, 0), 0), 0)
                const booked = docs.reduce((s, d) => s + d.schedule.reduce((s2, day) => s2 + day.sessions.reduce((s3, ses) => s3 + ses.booked, 0), 0), 0)
                const pct = quota > 0 ? Math.round((booked / quota) * 100) : 0
                const color = pct >= 90 ? 'var(--red)' : pct >= 70 ? 'var(--amber)' : 'var(--teal)'
                return (
                  <div key={poly} style={{ marginBottom:16 }}>
                    <div style={{ display:'flex', justifyContent:'space-between', fontSize:12, marginBottom:5 }}>
                      <span style={{ fontWeight:600 }}>{poly}</span>
                      <span style={{ color:'var(--muted)', fontSize:11 }}>{booked}/{quota} slot · {pct}%</span>
                    </div>
                    <div style={{ height:10, background:'var(--light)', borderRadius:5, overflow:'hidden' }}>
                      <div style={{ height:'100%', width:`${pct}%`, background:color, borderRadius:5, transition:'width 0.5s' }} />
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
