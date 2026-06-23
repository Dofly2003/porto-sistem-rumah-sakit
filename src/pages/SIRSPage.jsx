import { useState } from 'react'
import { sirsData } from '../data/mock'

const STATUS_CONFIG = {
  submitted:   { label:'Terkirim',       badge:'badge-green', icon:'✓' },
  draft:       { label:'Draft',          badge:'badge-amber', icon:'✏' },
  not_started: { label:'Belum Dibuat',   badge:'badge-gray',  icon:'○' },
}

const MONTHS = ['Juni 2026','Mei 2026','April 2026','Maret 2026','Februari 2026','Januari 2026']

export default function SIRSPage() {
  const [reports, setReports] = useState(sirsData.reports)
  const [period, setPeriod] = useState('Juni 2026')
  const [selected, setSelected] = useState(null)
  const [submitting, setSubmitting] = useState(null)

  const submitReport = (code) => {
    setSubmitting(code)
    setTimeout(() => {
      setReports(prev => prev.map(r => r.code === code ? { ...r, status:'submitted', date:'23 Jun', records: r.records || Math.floor(Math.random()*200+50) } : r))
      setSubmitting(null)
    }, 1800)
  }

  const submitted = reports.filter(r => r.status === 'submitted').length
  const draft = reports.filter(r => r.status === 'draft').length
  const notStarted = reports.filter(r => r.status === 'not_started').length
  const progress = Math.round((submitted / reports.length) * 100)

  return (
    <div style={{ height:'100%', display:'flex', flexDirection:'column' }}>
      <div className="page-header">
        <div>
          <div className="page-title">SIRS Kemenkes</div>
          <div className="page-sub">Sistem Informasi Rumah Sakit · Portal Pelaporan Kemenkes RI</div>
        </div>
        <div className="header-actions">
          <select className="form-input" style={{ height:34, fontSize:12, maxWidth:150 }} value={period} onChange={e => setPeriod(e.target.value)}>
            {MONTHS.map(m => <option key={m}>{m}</option>)}
          </select>
          <button className="btn btn-secondary btn-sm">📥 Download Template</button>
          <button className="btn btn-primary btn-sm">🚀 Submit Semua Draft</button>
        </div>
      </div>

      <div className="page-body">
        <div className="stats-grid mb-4" style={{ gridTemplateColumns:'repeat(4,1fr)' }}>
          {[
            { label:'Total Laporan',  value: reports.length, color:'var(--blue)',   sub:`Periode ${period}` },
            { label:'Terkirim',       value: submitted,      color:'var(--teal)',   sub:'Sudah di SIRS' },
            { label:'Draft',          value: draft,          color:'var(--amber)',  sub:'Siap submit' },
            { label:'Belum Dibuat',  value: notStarted,     color:'var(--red)',    sub:'Perlu diisi' },
          ].map(s => (
            <div key={s.label} className="stat-card">
              <div className="stat-value" style={{ color:s.color, fontSize:22 }}>{s.value}</div>
              <div className="stat-label">{s.label}</div>
              <div className="stat-delta neutral">{s.sub}</div>
            </div>
          ))}
        </div>

        <div className="card mb-4">
          <div className="card-body" style={{ padding:'12px 16px' }}>
            <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:8 }}>
              <span style={{ fontSize:12, fontWeight:600 }}>Progress Pelaporan — {period}</span>
              <span style={{ fontFamily:'var(--mono)', fontWeight:700, color: progress === 100 ? 'var(--teal)' : progress >= 50 ? 'var(--amber)' : 'var(--red)' }}>{progress}%</span>
            </div>
            <div style={{ height:10, background:'var(--light)', borderRadius:5, overflow:'hidden' }}>
              <div style={{ height:'100%', width:`${progress}%`, background: progress === 100 ? 'var(--teal)' : progress >= 50 ? 'var(--amber)' : 'var(--red)', borderRadius:5, transition:'width 0.6s' }} />
            </div>
            <div style={{ display:'flex', gap:16, marginTop:8, fontSize:11 }}>
              {[['var(--teal)','Terkirim'],['var(--amber)','Draft'],['var(--red)','Belum'],].map(([c,l]) => (
                <span key={l} style={{ display:'flex', alignItems:'center', gap:4, color:'var(--muted)' }}>
                  <span style={{ width:8, height:8, borderRadius:2, background:c, display:'inline-block' }} />{l}
                </span>
              ))}
              <span style={{ marginLeft:'auto', color:'var(--muted)' }}>Batas laporan: 15 Juli 2026</span>
            </div>
          </div>
        </div>

        <div style={{ display:'grid', gridTemplateColumns:'2fr 1fr', gap:14 }}>
          <div className="card">
            <div className="card-header"><span className="card-title">Daftar Laporan RL — {period}</span></div>
            <table className="data-table">
              <thead><tr><th>Kode</th><th>Nama Laporan</th><th>Records</th><th>Tgl Submit</th><th>Status</th><th>Aksi</th></tr></thead>
              <tbody>
                {reports.map(r => {
                  const cfg = STATUS_CONFIG[r.status]
                  const isSubmitting = submitting === r.code
                  return (
                    <tr key={r.code} style={{ cursor:'pointer', background: selected?.code===r.code ? 'var(--teal-light)' : 'transparent' }} onClick={() => setSelected(r)}>
                      <td style={{ fontFamily:'var(--mono)', fontWeight:700, color:'var(--blue)', fontSize:12 }}>{r.code}</td>
                      <td style={{ fontSize:12 }}>{r.name}</td>
                      <td style={{ fontFamily:'var(--mono)', textAlign:'right', fontSize:11, color: r.records>0 ? 'var(--text)' : 'var(--border)' }}>{r.records > 0 ? r.records : '—'}</td>
                      <td style={{ fontSize:11, color:'var(--muted)' }}>{r.date !== '-' ? r.date : '—'}</td>
                      <td>
                        <span className={`badge ${cfg.badge}`}>{isSubmitting ? '⏳ Mengirim...' : cfg.label}</span>
                      </td>
                      <td>
                        <div style={{ display:'flex', gap:4 }}>
                          {r.status === 'submitted' && <button className="btn btn-secondary btn-xs">Lihat</button>}
                          {r.status === 'draft' && (
                            <>
                              <button className="btn btn-secondary btn-xs">Edit</button>
                              <button className="btn btn-primary btn-xs" onClick={e => { e.stopPropagation(); submitReport(r.code) }} disabled={isSubmitting}>Submit</button>
                            </>
                          )}
                          {r.status === 'not_started' && <button className="btn btn-primary btn-xs" onClick={e => { e.stopPropagation(); setReports(prev => prev.map(rep => rep.code===r.code ? {...rep, status:'draft'} : rep)) }}>Buat</button>}
                        </div>
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>

          <div style={{ display:'flex', flexDirection:'column', gap:14 }}>
            {selected ? (
              <div className="card">
                <div className="card-header"><span className="card-title">{selected.code}</span><span className={`badge ${STATUS_CONFIG[selected.status].badge}`}>{STATUS_CONFIG[selected.status].label}</span></div>
                <div className="card-body">
                  <div style={{ marginBottom:12 }}>
                    <div style={{ fontSize:10, color:'var(--muted)', marginBottom:2 }}>Nama Laporan</div>
                    <div style={{ fontSize:13, fontWeight:600 }}>{selected.name}</div>
                  </div>
                  <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:10, marginBottom:14 }}>
                    {[['Periode',period],['Records',selected.records||'—'],['Tgl Submit',selected.date!=='-'?selected.date:'Belum'],['Deadline','15 Jul 2026']].map(([k,v]) => (
                      <div key={k}>
                        <div style={{ fontSize:10, color:'var(--muted)' }}>{k}</div>
                        <div style={{ fontSize:12, fontWeight:500, fontFamily: k==='Records'?'var(--mono)':'inherit' }}>{v}</div>
                      </div>
                    ))}
                  </div>
                  {selected.status === 'submitted' && (
                    <div className="alert" style={{ background:'#F0FDF4', border:'1px solid var(--teal)33', fontSize:11, marginBottom:10 }}>
                      ✓ Laporan berhasil terkirim ke portal SIRS Kemenkes
                    </div>
                  )}
                  <div style={{ display:'flex', flexDirection:'column', gap:6 }}>
                    {selected.status !== 'not_started' && <button className="btn btn-secondary btn-sm">📥 Download Laporan</button>}
                    {selected.status === 'submitted' && <button className="btn btn-secondary btn-sm">🔄 Lihat di Portal SIRS</button>}
                    {selected.status === 'draft' && <button className="btn btn-primary btn-sm" onClick={() => submitReport(selected.code)} disabled={submitting===selected.code}>{submitting===selected.code?'Mengirim...':'🚀 Submit ke Kemenkes'}</button>}
                  </div>
                </div>
              </div>
            ) : (
              <div className="card">
                <div className="card-body" style={{ textAlign:'center', color:'var(--muted)', fontSize:12, padding:'32px 0' }}>
                  Pilih laporan untuk detail
                </div>
              </div>
            )}

            <div className="card">
              <div className="card-header"><span className="card-title">Data Ringkasan RS</span></div>
              <div className="card-body">
                {Object.entries(sirsData.summary).map(([k,v]) => {
                  const labels = { kunjunganRJ:'Kunjungan RJ', kunjunganRI:'Kunjungan RI', kunjunganIGD:'Kunjungan IGD', totalPasien:'Total Pasien' }
                  return (
                    <div key={k} style={{ display:'flex', justifyContent:'space-between', padding:'7px 0', borderBottom:'1px solid var(--border)', fontSize:12 }}>
                      <span style={{ color:'var(--muted)' }}>{labels[k]}</span>
                      <span style={{ fontFamily:'var(--mono)', fontWeight:600 }}>{v.toLocaleString('id-ID')}</span>
                    </div>
                  )
                })}
                <div style={{ fontSize:10, color:'var(--muted)', marginTop:10 }}>Data per {period} · Diperbarui otomatis</div>
              </div>
            </div>

            <div className="card">
              <div className="card-header"><span className="card-title">Panduan Pelaporan</span></div>
              <div className="card-body">
                {[
                  { color:'var(--red)',    text:'RL 3.x & 4.x wajib diselesaikan sebelum tanggal 15' },
                  { color:'var(--amber)',  text:'Pastikan data sesuai dengan sistem rekam medis' },
                  { color:'var(--teal)',   text:'RL 1.x & RL 2 sudah terkirim bulan ini' },
                ].map((tip, i) => (
                  <div key={i} style={{ display:'flex', gap:8, marginBottom:8, fontSize:11 }}>
                    <span style={{ width:6, height:6, borderRadius:'50%', background:tip.color, marginTop:4, flexShrink:0 }} />
                    <span style={{ color:'var(--muted)' }}>{tip.text}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
