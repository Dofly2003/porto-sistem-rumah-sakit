import { useState } from 'react'
import { analytic } from '../data/mock'

const fmt = (n) => n >= 1_000_000 ? 'Rp ' + (n/1_000_000).toFixed(1) + ' Jt' : 'Rp ' + n.toLocaleString('id-ID')

const DAYS = ['Sen','Sel','Rab','Kam','Jum','Sab','Min']

const PERIOD_DATA = {
  today: {
    kunjungan: analytic.kunjunganHariIni,
    kunjunganDelta: '+12% vs kemarin',
    pendapatan: analytic.pendapatanHariIni,
    pendapatanDelta: '+8% vs kemarin',
    pendapatanBulan: analytic.pendapatanBulan,
    pendapatanBulanDelta: '+5.2% vs bulan lalu',
    pasienRI: analytic.pasienRawatInap,
    weeklyVisit: analytic.weeklyVisit,
    bor: analytic.bor,
  },
  week: {
    kunjungan: 1151,
    kunjunganDelta: '+8% vs minggu lalu',
    pendapatan: 298_400_000,
    pendapatanDelta: '+6.1% vs minggu lalu',
    pendapatanBulan: analytic.pendapatanBulan,
    pendapatanBulanDelta: '+5.2% vs bulan lalu',
    pasienRI: 68,
    weeklyVisit: [154, 187, 201, 178, 234, 210, 187],
    bor: 79.1,
  },
  month: {
    kunjungan: analytic.kunjunganBulan,
    kunjunganDelta: '+5.8% vs bulan lalu',
    pendapatan: analytic.pendapatanBulan,
    pendapatanDelta: '+5.2% vs bulan lalu',
    pendapatanBulan: analytic.pendapatanBulan,
    pendapatanBulanDelta: '+5.2% vs bulan lalu',
    pasienRI: 248,
    weeklyVisit: [142, 165, 178, 191, 210, 187, 154],
    bor: 78.4,
  },
}

function MiniBarChart({ data, color = '#0F6E56' }) {
  const max = Math.max(...data)
  return (
    <div style={{ display:'flex', gap:3, alignItems:'flex-end', height:48 }}>
      {data.map((v, i) => (
        <div key={i} style={{ flex:1, display:'flex', flexDirection:'column', alignItems:'center', gap:2 }}>
          <div style={{ width:'100%', background:color+'22', borderRadius:3, position:'relative', height: Math.max(4, (v/max)*44) }}>
            <div style={{ position:'absolute', bottom:0, left:0, right:0, background:i===6?color:color+'88', borderRadius:3, height:'100%' }} />
          </div>
          <span style={{ fontSize:8, color:'var(--muted)' }}>{DAYS[i]}</span>
        </div>
      ))}
    </div>
  )
}

function BedBar({ ward, occupied, total, pct }) {
  const color = pct >= 80 ? '#A32D2D' : pct >= 60 ? '#BA7517' : '#0F6E56'
  return (
    <div style={{ display:'flex', alignItems:'center', gap:10, marginBottom:8 }}>
      <span style={{ fontSize:11, minWidth:70, color:'var(--muted)' }}>{ward}</span>
      <div style={{ flex:1, height:8, background:'var(--light)', borderRadius:4, overflow:'hidden' }}>
        <div style={{ height:'100%', width:`${pct}%`, background:color, borderRadius:4, transition:'width 0.5s' }} />
      </div>
      <span style={{ fontSize:11, minWidth:60, textAlign:'right', fontFamily:'var(--mono)', color }}>
        {occupied}/{total} <span style={{ fontSize:9, color:'var(--muted)' }}>({pct}%)</span>
      </span>
    </div>
  )
}

export default function AnalyticsDashboard() {
  const [period, setPeriod] = useState('today')
  const pd = PERIOD_DATA[period]

  return (
    <div style={{ height:'100%', display:'flex', flexDirection:'column' }}>
      <div className="page-header">
        <div>
          <div className="page-title">Dashboard Analitik Eksekutif</div>
          <div className="page-sub">RS Sejahtera Husada · Data diperbarui real-time</div>
        </div>
        <div className="header-actions">
          <div className="tab-bar" style={{ margin:0 }}>
            {[['today','Hari Ini'],['week','Minggu Ini'],['month','Bulan Ini']].map(([id,label])=>(
              <button key={id} className={`tab-pill ${period===id?'active':''}`} onClick={()=>setPeriod(id)}>{label}</button>
            ))}
          </div>
          <button className="btn btn-secondary btn-sm">📥 Export PDF</button>
        </div>
      </div>

      <div className="page-body">
        {/* KPI Stats */}
        <div className="stats-grid mb-4">
          <div className="stat-card">
            <div style={{ display:'flex', justifyContent:'space-between', alignItems:'flex-start' }}>
              <div>
                <div className="stat-value" style={{ color:'var(--blue)' }}>{pd.kunjungan.toLocaleString('id-ID')}</div>
                <div className="stat-label">{period==='today'?'Kunjungan Hari Ini':period==='week'?'Kunjungan Minggu Ini':'Kunjungan Bulan Ini'}</div>
                <div className="stat-delta up">↑ {pd.kunjunganDelta}</div>
              </div>
              <span style={{ fontSize:22 }}>🏥</span>
            </div>
          </div>
          <div className="stat-card">
            <div style={{ display:'flex', justifyContent:'space-between', alignItems:'flex-start' }}>
              <div>
                <div className="stat-value" style={{ color:'var(--teal)' }}>{pd.pasienRI}</div>
                <div className="stat-label">Pasien Rawat Inap</div>
                <div className="stat-delta neutral">BOR: {pd.bor}% · ALOS: {analytic.alos} hr</div>
              </div>
              <span style={{ fontSize:22 }}>🛏️</span>
            </div>
          </div>
          <div className="stat-card">
            <div style={{ display:'flex', justifyContent:'space-between', alignItems:'flex-start' }}>
              <div>
                <div className="stat-value" style={{ color:'var(--amber)', fontSize:20 }}>{fmt(pd.pendapatan)}</div>
                <div className="stat-label">{period==='today'?'Pendapatan Hari Ini':period==='week'?'Pendapatan Minggu Ini':'Pendapatan Bulan Ini'}</div>
                <div className="stat-delta up">↑ {pd.pendapatanDelta}</div>
              </div>
              <span style={{ fontSize:22 }}>💰</span>
            </div>
          </div>
          <div className="stat-card">
            <div style={{ display:'flex', justifyContent:'space-between', alignItems:'flex-start' }}>
              <div>
                <div className="stat-value" style={{ color:'var(--purple)', fontSize:20 }}>{fmt(pd.pendapatanBulan)}</div>
                <div className="stat-label">Pendapatan Bulan Ini</div>
                <div className="stat-delta up">↑ {pd.pendapatanBulanDelta}</div>
              </div>
              <span style={{ fontSize:22 }}>📈</span>
            </div>
          </div>
        </div>

        <div className="grid-2 mb-4">
          {/* Kunjungan mingguan */}
          <div className="card">
            <div className="card-header">
              <span className="card-title">Tren Kunjungan 7 Hari Terakhir</span>
              <span className="badge badge-teal">Total: {pd.weeklyVisit.reduce((a,b)=>a+b,0)}</span>
            </div>
            <div className="card-body">
              <MiniBarChart data={pd.weeklyVisit} color="#185FA5" />
              <div style={{ marginTop:12, display:'grid', gridTemplateColumns:'1fr 1fr 1fr', gap:8 }}>
                {[
                  ['Avg/hari', Math.round(pd.weeklyVisit.reduce((a,b)=>a+b,0)/7)],
                  ['Tertinggi', Math.max(...pd.weeklyVisit)],
                  ['Terendah', Math.min(...pd.weeklyVisit)],
                ].map(([k,v])=>(
                  <div key={k} style={{ textAlign:'center', padding:'8px', background:'var(--light)', borderRadius:'var(--r)' }}>
                    <div style={{ fontSize:16, fontWeight:700, color:'var(--blue)' }}>{v}</div>
                    <div style={{ fontSize:10, color:'var(--muted)' }}>{k}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Status Bed */}
          <div className="card">
            <div className="card-header">
              <span className="card-title">Status Tempat Tidur Real-time</span>
              <span className="badge badge-amber">BOR {pd.bor}%</span>
            </div>
            <div className="card-body">
              {analytic.bedsStatus.map(b => <BedBar key={b.ward} {...b} />)}
              <div className="divider" />
              <div style={{ display:'flex', gap:10, fontSize:10, color:'var(--muted)' }}>
                <span style={{ display:'flex', alignItems:'center', gap:4 }}><span style={{ width:8, height:8, borderRadius:2, background:'#A32D2D', display:'inline-block' }} />≥80% Kritis</span>
                <span style={{ display:'flex', alignItems:'center', gap:4 }}><span style={{ width:8, height:8, borderRadius:2, background:'#BA7517', display:'inline-block' }} />60-79% Penuh</span>
                <span style={{ display:'flex', alignItems:'center', gap:4 }}><span style={{ width:8, height:8, borderRadius:2, background:'#0F6E56', display:'inline-block' }} />Normal</span>
              </div>
            </div>
          </div>
        </div>

        <div className="grid-2 mb-4">
          {/* Top 5 Diagnosis */}
          <div className="card">
            <div className="card-header">
              <span className="card-title">Top 5 Diagnosis Bulan Ini</span>
              <button className="btn btn-secondary btn-sm">Laporan SIRS</button>
            </div>
            <div className="card-body">
              {analytic.topDiagnosis.map((d, i) => {
                const max = analytic.topDiagnosis[0].count
                const pct = Math.round((d.count / max) * 100)
                return (
                  <div key={d.code} style={{ marginBottom:10 }}>
                    <div style={{ display:'flex', justifyContent:'space-between', fontSize:11.5, marginBottom:4 }}>
                      <div>
                        <span style={{ fontFamily:'var(--mono)', fontSize:10, color:'var(--blue)', marginRight:6 }}>{d.code}</span>
                        {d.name}
                      </div>
                      <span style={{ fontWeight:600 }}>{d.count}</span>
                    </div>
                    <div style={{ height:6, background:'var(--light)', borderRadius:3, overflow:'hidden' }}>
                      <div style={{ height:'100%', width:`${pct}%`, background: i===0?'var(--blue)':i===1?'var(--teal)':i===2?'var(--purple)':'#94A3B8', borderRadius:3 }} />
                    </div>
                  </div>
                )
              })}
            </div>
          </div>

          {/* Klaim BPJS & Keuangan */}
          <div style={{ display:'flex', flexDirection:'column', gap:14 }}>
            {/* Klaim BPJS summary */}
            <div className="card">
              <div className="card-header"><span className="card-title">Status Klaim BPJS Bulan Ini</span></div>
              <div className="card-body" style={{ display:'grid', gridTemplateColumns:'1fr 1fr 1fr', gap:10 }}>
                {[
                  { label:'Pending',   value:analytic.claimBPJS.pending,  color:'var(--amber)' },
                  { label:'Disetujui', value:analytic.claimBPJS.approved, color:'var(--teal)' },
                  { label:'Ditolak',   value:analytic.claimBPJS.rejected, color:'var(--red)' },
                ].map(c=>(
                  <div key={c.label} style={{ textAlign:'center', padding:'10px', background:'var(--light)', borderRadius:'var(--r-lg)' }}>
                    <div style={{ fontSize:20, fontWeight:700, color:c.color }}>{c.value}</div>
                    <div style={{ fontSize:10, color:'var(--muted)', marginTop:2 }}>{c.label}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Revenue breakdown */}
            <div className="card" style={{ flex:1 }}>
              <div className="card-header"><span className="card-title">Sumber Pendapatan</span></div>
              <div className="card-body" style={{ display:'flex', flexDirection:'column', gap:10 }}>
                {[
                  { label:'BPJS Kesehatan',  pct:62, amount:'Rp 772.4 Jt', color:'var(--blue)' },
                  { label:'Umum / Pribadi',  pct:28, amount:'Rp 348.8 Jt', color:'var(--teal)' },
                  { label:'Asuransi Swasta', pct:10, amount:'Rp 124.6 Jt', color:'var(--purple)' },
                ].map(r=>(
                  <div key={r.label}>
                    <div style={{ display:'flex', justifyContent:'space-between', fontSize:11.5, marginBottom:4 }}>
                      <span>{r.label}</span>
                      <span style={{ color:'var(--muted)', fontSize:11 }}>{r.amount} · {r.pct}%</span>
                    </div>
                    <div style={{ height:7, background:'var(--light)', borderRadius:4, overflow:'hidden' }}>
                      <div style={{ height:'100%', width:`${r.pct}%`, background:r.color, borderRadius:4 }} />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Indikator Mutu */}
        <div className="card">
          <div className="card-header">
            <span className="card-title">Indikator Mutu Pelayanan</span>
            <span className="badge badge-gray">Update: Jun 2026</span>
          </div>
          <div className="card-body">
            <div style={{ display:'grid', gridTemplateColumns:'repeat(6,1fr)', gap:10 }}>
              {[
                { label:'BOR',  value:'78.4%',  target:'≥75%',    status:'ok',  desc:'Bed Occupancy Rate' },
                { label:'ALOS', value:'4.2 hr', target:'≤5 hr',   status:'ok',  desc:'Avg Length of Stay' },
                { label:'GDR',  value:'28‰',   target:'≤45‰',    status:'ok',  desc:'Gross Death Rate' },
                { label:'NDR',  value:'15‰',   target:'≤25‰',    status:'ok',  desc:'Net Death Rate' },
                { label:'TOI',  value:'1.3 hr', target:'1–3 hr',  status:'ok',  desc:'Turn Over Interval' },
                { label:'BTO',  value:'52×',   target:'≥40×/th', status:'ok',  desc:'Bed Turn Over' },
              ].map(kpi=>(
                <div key={kpi.label} style={{ padding:'10px 12px', borderRadius:'var(--r-lg)', border:'1px solid var(--border)', textAlign:'center' }}>
                  <div style={{ fontSize:8, color:'var(--muted)', marginBottom:3, textTransform:'uppercase', letterSpacing:'0.04em' }}>{kpi.desc}</div>
                  <div style={{ fontSize:18, fontWeight:700, color:'var(--teal)' }}>{kpi.value}</div>
                  <div style={{ fontSize:9, fontFamily:'var(--mono)', color:'var(--muted)', marginTop:2 }}>Target: {kpi.target}</div>
                  <span className="badge badge-green" style={{ marginTop:4 }}>✓ Baik</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
