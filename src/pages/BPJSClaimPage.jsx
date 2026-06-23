import { useState } from 'react'

const CLAIMS = [
  { sep:'0001234567-2306-01', patient:'Budi Santoso',    cbg:'I-1-01-I', dx:'DM Tipe 2 (E11)',           tariff:536000,  submitted:'23 Jun', status:'pending',  note:'-' },
  { sep:'0001234566-2306-01', patient:'Retno Wulandari', cbg:'I-1-01-I', dx:'Hipertensi (I10)',          tariff:285000,  submitted:'23 Jun', status:'approved', note:'-' },
  { sep:'0001234565-2306-01', patient:'Siti Rahayu',     cbg:'E-4-10-I', dx:'DM + HT (E11+I10)',        tariff:1240000, submitted:'22 Jun', status:'approved', note:'-' },
  { sep:'0001234564-2306-01', patient:'Hendra Wijaya',   cbg:'N-1-15-I', dx:'CKD Stage 3 (N18.3)',      tariff:890000,  submitted:'22 Jun', status:'pending',  note:'-' },
  { sep:'0001234563-2306-01', patient:'Ahmad Ghazali',   cbg:'K-1-03-I', dx:'Dispepsia (K30)',           tariff:175000,  submitted:'22 Jun', status:'rejected', note:'Diagnosis tidak sesuai CBG' },
  { sep:'0001234562-2306-01', patient:'Dewi Lestari',    cbg:'D-1-07-I', dx:'Anemia (D64)',              tariff:320000,  submitted:'21 Jun', status:'approved', note:'-' },
  { sep:'0001234561-2306-01', patient:'Pak Wirawan',     cbg:'I-4-14-I', dx:'Stroke Iskemik (I63)',      tariff:3200000, submitted:'21 Jun', status:'pending',  note:'Menunggu verifikasi' },
  { sep:'0001234560-2306-01', patient:'Bambang Eko',     cbg:'I-1-01-I', dx:'GJK (I50)',                 tariff:1480000, submitted:'20 Jun', status:'approved', note:'-' },
]

const MONTHS = ['Juni 2026','Mei 2026','April 2026','Maret 2026']

const fmt = n => 'Rp ' + n.toLocaleString('id-ID')

export default function BPJSClaimPage() {
  const [claims, setClaims] = useState(CLAIMS)
  const [month, setMonth] = useState('Juni 2026')
  const [statusFilter, setStatusFilter] = useState('all')
  const [selected, setSelected] = useState(null)
  const [syncing, setSyncing] = useState(false)

  const syncVclaim = () => {
    setSyncing(true)
    setTimeout(() => setSyncing(false), 2000)
  }

  const filtered = claims.filter(c => statusFilter === 'all' || c.status === statusFilter)
  const pendingCount = claims.filter(c => c.status === 'pending').length
  const approvedCount = claims.filter(c => c.status === 'approved').length
  const rejectedCount = claims.filter(c => c.status === 'rejected').length
  const totalApproved = claims.filter(c => c.status === 'approved').reduce((s, c) => s + c.tariff, 0)
  const totalPending = claims.filter(c => c.status === 'pending').reduce((s, c) => s + c.tariff, 0)

  return (
    <div style={{ height:'100%', display:'flex', flexDirection:'column' }}>
      <div className="page-header">
        <div>
          <div className="page-title">Klaim BPJS</div>
          <div className="page-sub">RS Sejahtera Husada · Vclaim Terintegrasi</div>
        </div>
        <div className="header-actions">
          <select className="form-input" style={{ height:34, fontSize:12, maxWidth:140 }} value={month} onChange={e => setMonth(e.target.value)}>
            {MONTHS.map(m => <option key={m}>{m}</option>)}
          </select>
          <button className="btn btn-secondary btn-sm" onClick={syncVclaim} disabled={syncing}>
            {syncing ? '🔄 Sinkronisasi...' : '🔄 Sinkron Vclaim'}
          </button>
          <button className="btn btn-primary btn-sm">+ Submit Klaim Baru</button>
        </div>
      </div>

      <div className="page-body">
        <div className="stats-grid mb-4" style={{ gridTemplateColumns:'repeat(5,1fr)' }}>
          {[
            { label:'Total Klaim',    value: claims.length,  color:'var(--blue)',   sub:'Semua status' },
            { label:'Pending',        value: pendingCount,   color:'var(--amber)',  sub:'Menunggu verifikasi' },
            { label:'Disetujui',      value: approvedCount,  color:'var(--teal)',  sub:fmt(totalApproved) },
            { label:'Ditolak',        value: rejectedCount,  color:'var(--red)',    sub:'Perlu perbaikan' },
            { label:'Piutang BPJS',   value: fmt(totalPending), color:'var(--purple)', sub:'Estimasi cair 30 hr' },
          ].map(s => (
            <div key={s.label} className="stat-card">
              <div className="stat-value" style={{ color:s.color, fontSize: s.label==='Piutang BPJS' ? 16 : 22 }}>{s.value}</div>
              <div className="stat-label">{s.label}</div>
              <div className="stat-delta neutral">{s.sub}</div>
            </div>
          ))}
        </div>

        <div style={{ display:'grid', gridTemplateColumns:'3fr 1fr', gap:14 }}>
          <div className="card">
            <div className="card-header">
              <span className="card-title">Daftar Klaim — {month}</span>
              <div style={{ display:'flex', gap:8 }}>
                <select className="form-input" style={{ height:30, fontSize:11, maxWidth:130 }} value={statusFilter} onChange={e => setStatusFilter(e.target.value)}>
                  <option value="all">Semua Status</option>
                  <option value="pending">Pending</option>
                  <option value="approved">Disetujui</option>
                  <option value="rejected">Ditolak</option>
                </select>
                <button className="btn btn-secondary btn-sm">Export Excel</button>
              </div>
            </div>
            <table className="data-table">
              <thead>
                <tr><th><input type="checkbox" /></th><th>No SEP</th><th>Pasien</th><th>Kode CBG</th><th>Diagnosis</th><th>Tarif Klaim</th><th>Submit</th><th>Status</th><th>Aksi</th></tr>
              </thead>
              <tbody>
                {filtered.map(c => (
                  <tr key={c.sep} style={{ background: selected?.sep===c.sep ? 'var(--teal-light)' : 'transparent', cursor:'pointer' }} onClick={() => setSelected(c)}>
                    <td><input type="checkbox" /></td>
                    <td style={{ fontFamily:'var(--mono)', fontSize:10 }}>{c.sep}</td>
                    <td><div className="td-name">{c.patient}</div></td>
                    <td><span style={{ fontFamily:'var(--mono)', fontSize:11, color:'var(--blue)' }}>{c.cbg}</span></td>
                    <td style={{ fontSize:11, maxWidth:160 }}>{c.dx}</td>
                    <td style={{ fontFamily:'var(--mono)', fontWeight:500, color: c.status==='approved'?'var(--teal)':c.status==='rejected'?'var(--red)':'var(--text)' }}>{fmt(c.tariff)}</td>
                    <td style={{ fontSize:11, color:'var(--muted)' }}>{c.submitted}</td>
                    <td>
                      <span className={`badge ${c.status==='approved'?'badge-green':c.status==='rejected'?'badge-red':'badge-amber'}`}>
                        {c.status==='approved'?'Disetujui':c.status==='rejected'?'Ditolak':'Pending'}
                      </span>
                    </td>
                    <td>
                      <div style={{ display:'flex', gap:4 }}>
                        <button className="btn btn-secondary btn-xs">Detail</button>
                        {c.status==='rejected' && <button className="btn btn-primary btn-xs">Revisi</button>}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            <div className="card-footer" style={{ display:'flex', justifyContent:'space-between', fontSize:12 }}>
              <span style={{ color:'var(--muted)' }}>Menampilkan {filtered.length} dari {claims.length} klaim</span>
              <div style={{ display:'flex', gap:6, alignItems:'center' }}>
                <span style={{ color:'var(--muted)', fontSize:11 }}>Total dipilih: {fmt(filtered.reduce((s,c)=>s+c.tariff,0))}</span>
                <button className="btn btn-primary btn-sm" disabled={pendingCount===0}>Submit Batch</button>
              </div>
            </div>
          </div>

          <div style={{ display:'flex', flexDirection:'column', gap:14 }}>
            {selected ? (
              <div className="card">
                <div className="card-header"><span className="card-title">Detail Klaim</span></div>
                <div className="card-body">
                  {[['No SEP',selected.sep],['Pasien',selected.patient],['CBG',selected.cbg],['Diagnosis',selected.dx],['Tarif',fmt(selected.tariff)],['Status',selected.status==='approved'?'✓ Disetujui':selected.status==='rejected'?'✗ Ditolak':'⏳ Pending']].map(([k,v]) => (
                    <div key={k} style={{ marginBottom:8 }}>
                      <div style={{ fontSize:10, color:'var(--muted)' }}>{k}</div>
                      <div style={{ fontSize:12, fontWeight:500, fontFamily:k==='No SEP'||k==='CBG'||k==='Tarif'?'var(--mono)':'inherit' }}>{v}</div>
                    </div>
                  ))}
                  {selected.note !== '-' && (
                    <div className="alert alert-danger" style={{ fontSize:11, marginTop:8 }}>
                      <strong>Catatan BPJS:</strong> {selected.note}
                    </div>
                  )}
                  <div style={{ display:'flex', flexDirection:'column', gap:6, marginTop:12 }}>
                    <button className="btn btn-secondary btn-sm">🖨️ Cetak SEP</button>
                    <button className="btn btn-secondary btn-sm">📄 Berkas Klaim</button>
                    {selected.status === 'rejected' && <button className="btn btn-primary btn-sm">✏️ Revisi & Resubmit</button>}
                  </div>
                </div>
              </div>
            ) : (
              <div className="card">
                <div className="card-body" style={{ textAlign:'center', color:'var(--muted)', fontSize:12, padding:'32px 0' }}>
                  Klik klaim untuk detail
                </div>
              </div>
            )}

            <div className="card">
              <div className="card-header"><span className="card-title">Ringkasan {month}</span></div>
              <div className="card-body">
                {[
                  { label:'Total Nilai Klaim', value: fmt(claims.reduce((s,c)=>s+c.tariff,0)), color:'var(--text)' },
                  { label:'Disetujui',          value: fmt(totalApproved), color:'var(--teal)' },
                  { label:'Pending',            value: fmt(totalPending),  color:'var(--amber)' },
                  { label:'Ditolak',            value: fmt(claims.filter(c=>c.status==='rejected').reduce((s,c)=>s+c.tariff,0)), color:'var(--red)' },
                ].map(r => (
                  <div key={r.label} style={{ display:'flex', justifyContent:'space-between', padding:'7px 0', borderBottom:'1px solid var(--border)', fontSize:12 }}>
                    <span style={{ color:'var(--muted)' }}>{r.label}</span>
                    <span style={{ color:r.color, fontWeight:600, fontFamily:'var(--mono)' }}>{r.value}</span>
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
