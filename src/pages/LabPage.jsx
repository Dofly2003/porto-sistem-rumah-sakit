import { useState } from 'react'
import { labOrders, labResults } from '../data/mock'

const STATUS_MAP = {
  ordered:    { label:'Dipesan',      badge:'badge-gray',  step:1 },
  collected:  { label:'Sampel Diambil', badge:'badge-blue', step:2 },
  processing: { label:'Diproses',     badge:'badge-amber', step:3 },
  resulted:   { label:'Hasil Ready',  badge:'badge-green', step:4 },
}

const FLAG_COLOR = { critical:'var(--red)', warning:'var(--amber)', normal:'var(--teal)' }
const FLAG_BADGE = { critical:'badge-red',  warning:'badge-amber',  normal:'badge-green' }
const FLAG_LABEL = { critical:'Kritis', warning:'Tinggi', normal:'Normal' }

export default function LabPage() {
  const [activeTab, setActiveTab] = useState('orders')
  const [orders, setOrders] = useState(labOrders)
  const [selectedOrder, setSelectedOrder] = useState(labOrders[0])

  const advanceStatus = (id) => {
    const steps = ['ordered','collected','processing','resulted']
    setOrders(prev => prev.map(o => {
      if (o.id !== id) return o
      const idx = steps.indexOf(o.status)
      return idx < steps.length - 1 ? { ...o, status: steps[idx+1] } : o
    }))
  }

  const criticalCount = labResults.filter(r => r.flagType === 'critical').length
  const orderedCount = orders.filter(o => o.status === 'ordered').length
  const citoCount = orders.filter(o => o.priority === 'cito').length

  return (
    <div style={{ height:'100%', display:'flex', flexDirection:'column' }}>
      <div className="page-header">
        <div>
          <div className="page-title">Laboratorium</div>
          <div className="page-sub">Senin, 23 Juni 2026 · Patologi Klinik</div>
        </div>
        <div className="header-actions">
          {criticalCount > 0 && <span className="badge badge-red" style={{ fontSize:12, padding:'5px 12px' }}>⚡ {criticalCount} Nilai Kritis</span>}
          <button className="btn btn-secondary btn-sm">📊 Laporan Lab</button>
          <button className="btn btn-primary btn-sm">+ Order Lab Manual</button>
        </div>
      </div>

      <div className="page-body">
        <div className="stats-grid mb-4" style={{ gridTemplateColumns:'repeat(4,1fr)' }}>
          {[
            { label:'Total Order',       value: orders.length,                                  color:'var(--blue)',   sub:'Hari ini' },
            { label:'CITO',              value: citoCount,                                       color:'var(--red)',    sub:'Prioritas segera' },
            { label:'Menunggu Sampel',  value: orderedCount,                                    color:'var(--amber)', sub:'Belum diambil' },
            { label:'Hasil Kritis',      value: criticalCount,                                   color:'var(--red)',    sub:'Perlu notifikasi' },
          ].map(s => (
            <div key={s.label} className="stat-card">
              <div className="stat-value" style={{ color:s.color, fontSize:22 }}>{s.value}</div>
              <div className="stat-label">{s.label}</div>
              <div className="stat-delta neutral">{s.sub}</div>
            </div>
          ))}
        </div>

        <div className="tab-bar">
          {[['orders','📋 Worklist Order'],['tracking','🔄 Tracking Sampel'],['results','📊 Hasil Pemeriksaan'],['critical','⚡ Nilai Kritis']].map(([id,label]) => (
            <button key={id} className={`tab-pill ${activeTab===id?'active':''}`} onClick={() => setActiveTab(id)}>{label}</button>
          ))}
        </div>

        {activeTab === 'orders' && (
          <div className="grid-lr">
            <div className="card">
              <div className="card-header"><span className="card-title">Daftar Order Lab</span><span className="badge badge-amber">{orderedCount} pending</span></div>
              <div className="card-body" style={{ padding:0 }}>
                {orders.sort((a,b) => (a.priority==='cito'?0:1)-(b.priority==='cito'?0:1)).map(o => (
                  <div key={o.id} onClick={() => setSelectedOrder(o)}
                    style={{ padding:'11px 14px', borderBottom:'1px solid var(--border)', cursor:'pointer', background: selectedOrder?.id===o.id ? 'var(--teal-light)' : 'transparent', borderLeft: o.priority==='cito'?'3px solid var(--red)':'3px solid transparent' }}>
                    <div style={{ display:'flex', justifyContent:'space-between', marginBottom:4 }}>
                      <span style={{ fontSize:11, fontFamily:'var(--mono)', fontWeight:600 }}>{o.id}</span>
                      <div style={{ display:'flex', gap:4 }}>
                        {o.priority === 'cito' && <span className="badge badge-red" style={{ fontSize:9 }}>CITO</span>}
                        <span className={`badge ${STATUS_MAP[o.status].badge}`} style={{ fontSize:9 }}>{STATUS_MAP[o.status].label}</span>
                      </div>
                    </div>
                    <div style={{ fontSize:12, fontWeight:500 }}>{o.patient}</div>
                    <div style={{ fontSize:10, color:'var(--muted)', marginTop:2 }}>{o.doctor} · {o.ordered} WIB</div>
                    <div style={{ fontSize:10, color:'var(--muted)', marginTop:3 }}>
                      {o.tests.join(' · ')}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="card">
              {selectedOrder ? (
                <>
                  <div className="card-header">
                    <div>
                      <div className="card-title">{selectedOrder.id}</div>
                      <div className="card-sub">{selectedOrder.patient} · {selectedOrder.doctor}</div>
                    </div>
                    <div style={{ display:'flex', gap:6, flexDirection:'column', alignItems:'flex-end' }}>
                      {selectedOrder.priority === 'cito' && <span className="badge badge-red">CITO</span>}
                      <span className={`badge ${STATUS_MAP[selectedOrder.status].badge}`}>{STATUS_MAP[selectedOrder.status].label}</span>
                    </div>
                  </div>
                  <div className="card-body">
                    <div style={{ display:'flex', justifyContent:'space-between', marginBottom:16 }}>
                      {['ordered','collected','processing','resulted'].map((step, i) => {
                        const currentStep = STATUS_MAP[selectedOrder.status].step
                        const thisStep = i + 1
                        return (
                          <div key={step} style={{ flex:1, display:'flex', flexDirection:'column', alignItems:'center' }}>
                            <div style={{ width:28, height:28, borderRadius:'50%', background: thisStep <= currentStep ? 'var(--teal)' : 'var(--light)', color: thisStep <= currentStep ? '#fff' : 'var(--muted)', display:'flex', alignItems:'center', justifyContent:'center', fontSize:12, fontWeight:700, border:`2px solid ${thisStep <= currentStep ? 'var(--teal)' : 'var(--border)'}` }}>
                              {thisStep <= currentStep ? '✓' : thisStep}
                            </div>
                            <div style={{ fontSize:9, color: thisStep <= currentStep ? 'var(--teal)' : 'var(--muted)', marginTop:4, textAlign:'center', maxWidth:60 }}>{STATUS_MAP[Object.keys(STATUS_MAP)[i]].label}</div>
                            {i < 3 && <div style={{ position:'absolute', width:'calc(25% - 28px)', height:2, background: thisStep < currentStep ? 'var(--teal)' : 'var(--border)', marginLeft:'25%', marginTop:13 }} />}
                          </div>
                        )
                      })}
                    </div>

                    <div style={{ marginBottom:14 }}>
                      <div style={{ fontSize:11, color:'var(--muted)', marginBottom:8 }}>Pemeriksaan yang dipesan:</div>
                      {selectedOrder.tests.map(t => (
                        <div key={t} style={{ display:'flex', alignItems:'center', gap:8, padding:'7px 10px', background:'var(--light)', borderRadius:'var(--r)', marginBottom:6 }}>
                          <span style={{ width:6, height:6, borderRadius:'50%', background: selectedOrder.status==='resulted'?'var(--teal)':'var(--border)', flexShrink:0 }} />
                          <span style={{ fontSize:12 }}>{t}</span>
                          {selectedOrder.status === 'resulted' && <span className="badge badge-green" style={{ marginLeft:'auto', fontSize:9 }}>✓ Selesai</span>}
                        </div>
                      ))}
                    </div>

                    {selectedOrder.status !== 'resulted' && (
                      <button className="btn btn-primary w-full" style={{ justifyContent:'center' }} onClick={() => advanceStatus(selectedOrder.id)}>
                        {selectedOrder.status === 'ordered' ? '▶ Konfirmasi Pengambilan Sampel' :
                         selectedOrder.status === 'collected' ? '▶ Mulai Proses Lab' : '▶ Input Hasil Pemeriksaan'}
                      </button>
                    )}
                    {selectedOrder.status === 'resulted' && (
                      <div style={{ display:'flex', gap:8 }}>
                        <button className="btn btn-secondary" style={{ flex:1 }}>🖨️ Cetak Hasil</button>
                        <button className="btn btn-primary" style={{ flex:1 }}>📤 Kirim ke Dokter</button>
                      </div>
                    )}
                  </div>
                </>
              ) : (
                <div style={{ display:'flex', alignItems:'center', justifyContent:'center', height:300, color:'var(--muted)', fontSize:12 }}>Pilih order lab</div>
              )}
            </div>
          </div>
        )}

        {activeTab === 'tracking' && (
          <div className="card">
            <div className="card-header"><span className="card-title">Tracking Status Sampel</span></div>
            <table className="data-table">
              <thead><tr><th>No Order</th><th>Pasien</th><th>Pemeriksaan</th><th>Prioritas</th><th>Order</th><th>Progress</th><th>Status</th><th>Aksi</th></tr></thead>
              <tbody>
                {orders.map(o => {
                  const step = STATUS_MAP[o.status].step
                  return (
                    <tr key={o.id}>
                      <td style={{ fontFamily:'var(--mono)', fontSize:11 }}>{o.id}</td>
                      <td><div className="td-name">{o.patient}</div><div className="td-meta">{o.doctor}</div></td>
                      <td style={{ fontSize:11 }}>{o.tests.join(', ')}</td>
                      <td>{o.priority==='cito'?<span className="badge badge-red">CITO</span>:<span className="badge badge-gray">Rutin</span>}</td>
                      <td style={{ fontSize:11, color:'var(--muted)' }}>{o.ordered}</td>
                      <td>
                        <div style={{ display:'flex', gap:2 }}>
                          {[1,2,3,4].map(s => (
                            <div key={s} style={{ width:16, height:16, borderRadius:'50%', background: s <= step ? 'var(--teal)' : 'var(--light)', border:`1px solid ${s <= step ? 'var(--teal)' : 'var(--border)'}`, display:'flex', alignItems:'center', justifyContent:'center' }}>
                              {s <= step && <span style={{ fontSize:8, color:'#fff' }}>✓</span>}
                            </div>
                          ))}
                        </div>
                      </td>
                      <td><span className={`badge ${STATUS_MAP[o.status].badge}`}>{STATUS_MAP[o.status].label}</span></td>
                      <td>
                        {o.status !== 'resulted' && (
                          <button className="btn btn-primary btn-xs" onClick={() => advanceStatus(o.id)}>Update</button>
                        )}
                        {o.status === 'resulted' && <button className="btn btn-secondary btn-xs">Lihat Hasil</button>}
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        )}

        {activeTab === 'results' && (
          <div className="card">
            <div className="card-header"><span className="card-title">Hasil Pemeriksaan Lab</span><button className="btn btn-secondary btn-sm">🖨️ Cetak Semua</button></div>
            <table className="data-table">
              <thead><tr><th>Pasien</th><th>Pemeriksaan</th><th>Hasil</th><th>Satuan</th><th>Nilai Rujukan</th><th>Flag</th><th>Waktu</th></tr></thead>
              <tbody>
                {labResults.map(r => (
                  <tr key={r.id} style={{ background: r.flagType==='critical' ? '#FEF2F2' : r.flagType==='warning' ? '#FFFBEB' : 'transparent' }}>
                    <td><div className="td-name">{r.patient}</div></td>
                    <td style={{ fontSize:11 }}>{r.test}</td>
                    <td style={{ fontFamily:'var(--mono)', fontWeight:700, color: FLAG_COLOR[r.flagType], fontSize:13 }}>{r.result}</td>
                    <td style={{ fontFamily:'var(--mono)', fontSize:11, color:'var(--muted)' }}>{r.unit}</td>
                    <td style={{ fontSize:11, color:'var(--muted)', fontFamily:'var(--mono)' }}>{r.refRange}</td>
                    <td><span className={`badge ${FLAG_BADGE[r.flagType]}`}>{FLAG_LABEL[r.flagType]}</span></td>
                    <td style={{ fontSize:11, color:'var(--muted)' }}>{r.time}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {activeTab === 'critical' && (
          <div style={{ display:'flex', flexDirection:'column', gap:12 }}>
            {labResults.filter(r => r.flagType !== 'normal').map(r => (
              <div key={r.id} className="card" style={{ borderLeft:`4px solid ${FLAG_COLOR[r.flagType]}` }}>
                <div className="card-body">
                  <div style={{ display:'flex', justifyContent:'space-between', alignItems:'flex-start' }}>
                    <div>
                      <div style={{ display:'flex', gap:8, alignItems:'center', marginBottom:6 }}>
                        <span className={`badge ${FLAG_BADGE[r.flagType]}`}>{FLAG_LABEL[r.flagType].toUpperCase()}</span>
                        <span style={{ fontSize:12, fontWeight:600 }}>{r.patient}</span>
                        <span style={{ fontSize:11, color:'var(--muted)' }}>· {r.time} WIB</span>
                      </div>
                      <div style={{ fontSize:13 }}><strong>{r.test}</strong>: <span style={{ fontFamily:'var(--mono)', color:FLAG_COLOR[r.flagType], fontSize:16, fontWeight:700 }}>{r.result} {r.unit}</span> <span style={{ fontSize:11, color:'var(--muted)' }}>(Rujukan: {r.refRange})</span></div>
                    </div>
                    <div style={{ display:'flex', gap:6 }}>
                      <button className="btn btn-secondary btn-sm">📞 Hubungi Dokter</button>
                      <button className="btn btn-primary btn-sm">✓ Konfirmasi</button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
