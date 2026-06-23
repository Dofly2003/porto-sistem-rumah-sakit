import { useState, useMemo } from 'react'
import { invoice, patients } from '../data/mock'

const TYPE_BADGE = { Tindakan:'badge-blue', Admin:'badge-gray', Lab:'badge-green', Obat:'badge-amber', Radiologi:'badge-purple' }

const RECENT_TX = [
  { id:'INV-2026-001233', patient:'Retno Wulandari', method:'BPJS',  amount:'Rp 285.000', time:'08:20', status:'paid' },
  { id:'INV-2026-001232', patient:'Suparman',         method:'Tunai', amount:'Rp 450.000', time:'08:05', status:'paid' },
  { id:'INV-2026-001231', patient:'Ahmad Ghazali',   method:'QRIS',  amount:'Rp 175.000', time:'07:52', status:'paid' },
  { id:'INV-2026-001230', patient:'Maya Fitrianti',  method:'BPJS',  amount:'Rp 620.000', time:'07:40', status:'paid' },
]

export default function BillingPage() {
  const [method, setMethod] = useState('BPJS (Klaim)')
  const [paid, setPaid] = useState(false)
  const [activeTab, setActiveTab] = useState('billing')
  const [cashReceived, setCashReceived] = useState('')

  // Patient search for new invoice
  const [showPatientSearch, setShowPatientSearch] = useState(false)
  const [patientQuery, setPatientQuery] = useState('')
  const [selectedPatient, setSelectedPatient] = useState(null)

  // Invoice preview modal
  const [showPreview, setShowPreview] = useState(false)

  const fmt = n => 'Rp ' + n.toLocaleString('id-ID')

  const change = useMemo(() => {
    const received = parseInt(cashReceived.replace(/\D/g, ''), 10) || 0
    return received - invoice.netAmount
  }, [cashReceived])

  const filteredPatients = useMemo(() => {
    if (!patientQuery.trim()) return []
    const q = patientQuery.toLowerCase()
    return patients.filter(p => p.name.toLowerCase().includes(q) || p.rm.toLowerCase().includes(q) || p.nik.includes(q))
  }, [patientQuery])

  return (
    <div style={{ height:'100%', display:'flex', flexDirection:'column' }}>
      <div className="page-header">
        <div>
          <div className="page-title">Kasir Rawat Jalan</div>
          <div className="page-sub">Senin, 23 Juni 2026 · Total transaksi hari ini: Rp 48.750.000</div>
        </div>
        <div className="header-actions">
          <button className="btn btn-secondary btn-sm">📊 Laporan Hari Ini</button>
          <button className="btn btn-primary btn-sm" onClick={() => setShowPatientSearch(true)}>+ Tagihan Baru</button>
        </div>
      </div>

      <div className="page-body">
        <div className="tab-bar">
          {[['billing','🧾 Tagihan & Bayar'],['history','📋 Riwayat Transaksi'],['bpjs','🏥 Klaim BPJS']].map(([id,label]) => (
            <button key={id} className={`tab-pill ${activeTab===id?'active':''}`} onClick={() => setActiveTab(id)}>{label}</button>
          ))}
        </div>

        {/* BILLING */}
        {activeTab === 'billing' && (
          <div className="grid-lr">
            <div className="card">
              <div className="card-header">
                <div>
                  <div className="card-title">{invoice.id}</div>
                  <div className="card-sub">{invoice.patient.name} · {invoice.patient.poly} · {invoice.patient.insurance}</div>
                </div>
                <span className={`badge ${paid?'badge-green':'badge-amber'}`}>{paid?'Lunas':'Belum Bayar'}</span>
              </div>
              <div className="card-body" style={{ padding:0 }}>
                <table className="data-table">
                  <thead><tr><th>Item Layanan</th><th>Jenis</th><th>Qty</th><th>Tarif</th><th>Total</th></tr></thead>
                  <tbody>
                    {invoice.items.map((item, i) => (
                      <tr key={i}>
                        <td>{item.desc}</td>
                        <td><span className={`badge ${TYPE_BADGE[item.type]||'badge-gray'}`}>{item.type}</span></td>
                        <td style={{ fontFamily:'var(--mono)', textAlign:'right' }}>{item.qty}</td>
                        <td style={{ fontFamily:'var(--mono)', textAlign:'right' }}>{fmt(item.price)}</td>
                        <td style={{ fontFamily:'var(--mono)', fontWeight:500, textAlign:'right' }}>{fmt(item.qty * item.price)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                <div style={{ padding:'12px 14px', borderTop:'1px solid var(--border)' }}>
                  {[['Subtotal', invoice.subtotal, '', false],['Ditanggung BPJS', invoice.coveredBPJS, 'var(--teal)', true]].map(([label, amount, color, minus]) => (
                    <div key={label} style={{ display:'flex', justifyContent:'space-between', fontSize:12, padding:'3px 0' }}>
                      <span style={{ color:'var(--muted)' }}>{label}</span>
                      <span style={{ color: color || 'inherit' }}>{minus?'- ':''}{fmt(amount)}</span>
                    </div>
                  ))}
                  <div style={{ display:'flex', justifyContent:'space-between', fontSize:14, fontWeight:700, borderTop:'1px solid var(--border)', paddingTop:8, marginTop:6 }}>
                    <span>Total Iur Biaya Pasien</span>
                    <span style={{ color:'var(--amber)' }}>{fmt(invoice.netAmount)}</span>
                  </div>
                </div>
              </div>
              <div className="card-footer" style={{ display:'flex', gap:8 }}>
                <button className="btn btn-secondary btn-sm" style={{ flex:1 }} onClick={() => setShowPreview(true)}>🖨️ Preview Invoice</button>
                <button className="btn btn-secondary btn-sm" style={{ flex:1 }}>📤 Email ke Pasien</button>
              </div>
            </div>

            {/* Payment panel */}
            <div className="card">
              <div className="card-header"><span className="card-title">💳 Proses Pembayaran</span></div>
              <div className="card-body">
                {paid ? (
                  <div style={{ textAlign:'center', padding:'24px 0' }}>
                    <div style={{ fontSize:48, marginBottom:12 }}>✅</div>
                    <p style={{ fontSize:14, fontWeight:600, marginBottom:4 }}>Pembayaran Berhasil!</p>
                    <p style={{ fontSize:12, color:'var(--muted)' }}>Kuitansi telah dicetak & dikirim ke pasien</p>
                    {method === 'Tunai' && change >= 0 && (
                      <div style={{ margin:'12px 0', padding:'12px', background:'var(--teal-light)', borderRadius:'var(--r)', fontSize:13 }}>
                        Kembalian: <strong style={{ color:'var(--teal)', fontSize:18 }}>{fmt(change)}</strong>
                      </div>
                    )}
                    <button className="btn btn-primary" style={{ marginTop:12 }} onClick={() => { setPaid(false); setCashReceived('') }}>Tagihan Baru</button>
                  </div>
                ) : (
                  <>
                    <div className="alert alert-info mb-3" style={{ fontSize:11 }}>
                      ℹ️ Pasien BPJS Kelas II — Tidak ada iur biaya untuk layanan ini.
                    </div>
                    <div className="form-group mb-3">
                      <label className="form-label">Metode Pembayaran</label>
                      <select className="form-input" value={method} onChange={e => { setMethod(e.target.value); setCashReceived('') }}>
                        <option>BPJS (Klaim)</option>
                        <option>Tunai</option>
                        <option>QRIS</option>
                        <option>Transfer Bank</option>
                        <option>Asuransi Swasta</option>
                      </select>
                    </div>

                    {method === 'BPJS (Klaim)' && (
                      <div className="form-group mb-3">
                        <label className="form-label">No. SEP BPJS</label>
                        <input className="form-input disabled" value={invoice.sepNo} readOnly />
                      </div>
                    )}

                    {method === 'Tunai' && (
                      <>
                        <div className="form-group mb-3">
                          <label className="form-label">Uang Diterima</label>
                          <input className="form-input" placeholder="Masukkan nominal..." value={cashReceived}
                            onChange={e => setCashReceived(e.target.value.replace(/\D/g,''))}
                            style={{ fontSize:16, fontWeight:600 }} />
                          <span className="form-hint">Nominal yang diserahkan pasien</span>
                        </div>
                        {cashReceived && (
                          <div style={{ padding:'12px 14px', background: change >= 0 ? 'var(--teal-light)' : '#FEF2F2', borderRadius:'var(--r-lg)', marginBottom:12, borderLeft:`3px solid ${change >= 0 ? 'var(--teal)' : 'var(--red)'}` }}>
                            <div style={{ fontSize:11, color:'var(--muted)', marginBottom:4 }}>
                              {change >= 0 ? 'Kembalian' : 'Kekurangan'}
                            </div>
                            <div style={{ fontSize:22, fontWeight:700, color: change >= 0 ? 'var(--teal)' : 'var(--red)' }}>
                              {fmt(Math.abs(change))}
                            </div>
                          </div>
                        )}
                      </>
                    )}

                    {method === 'QRIS' && (
                      <div style={{ textAlign:'center', padding:'12px 0', marginBottom:12 }}>
                        <div style={{ width:120, height:120, background:'var(--light)', border:'1px solid var(--border)', borderRadius:'var(--r)', margin:'0 auto 8px', display:'flex', alignItems:'center', justifyContent:'center', fontSize:32 }}>📷</div>
                        <p style={{ fontSize:11, color:'var(--muted)' }}>Scan QR Code untuk membayar</p>
                      </div>
                    )}

                    {method === 'Transfer Bank' && (
                      <div className="alert alert-info mb-3" style={{ fontSize:11 }}>
                        <div><strong>BRI</strong>: 0123-01-012345-30-8</div>
                        <div>a.n. RS Sejahtera Husada · <strong>{fmt(invoice.netAmount)}</strong></div>
                      </div>
                    )}

                    <div style={{ background:'var(--light)', borderRadius:'var(--r-lg)', padding:14, textAlign:'center', marginBottom:14 }}>
                      <div style={{ fontSize:11, color:'var(--muted)', marginBottom:4 }}>
                        {method==='BPJS (Klaim)' ? 'Diklaim ke BPJS' : 'Total Bayar'}
                      </div>
                      <div style={{ fontSize:28, fontWeight:700, color:invoice.netAmount===0?'var(--teal)':'var(--text)' }}>
                        {method==='BPJS (Klaim)' ? fmt(invoice.coveredBPJS) : fmt(invoice.netAmount)}
                      </div>
                      {invoice.netAmount === 0 && method === 'BPJS (Klaim)' && (
                        <div style={{ fontSize:10, color:'var(--muted)', marginTop:4 }}>Iur Biaya Pasien: Rp 0</div>
                      )}
                    </div>

                    <button className="btn btn-primary w-full" style={{ padding:'10px 0', fontSize:13, justifyContent:'center' }}
                      disabled={method==='Tunai' && invoice.netAmount > 0 && change < 0}
                      onClick={() => setPaid(true)}>
                      ✓ Proses & Cetak Kuitansi
                    </button>
                  </>
                )}
              </div>
            </div>
          </div>
        )}

        {/* RIWAYAT TRANSAKSI */}
        {activeTab === 'history' && (
          <div className="card">
            <div className="card-header">
              <span className="card-title">Riwayat Transaksi Hari Ini</span>
              <div style={{ display:'flex', gap:8 }}>
                <button className="btn btn-secondary btn-sm">Export Excel</button>
                <button className="btn btn-secondary btn-sm">Cetak Laporan</button>
              </div>
            </div>
            <table className="data-table">
              <thead><tr><th>No Invoice</th><th>Pasien</th><th>Metode</th><th>Jumlah</th><th>Waktu</th><th>Status</th><th>Aksi</th></tr></thead>
              <tbody>
                {RECENT_TX.map(tx => (
                  <tr key={tx.id}>
                    <td style={{ fontFamily:'var(--mono)', fontSize:11 }}>{tx.id}</td>
                    <td><div className="td-name">{tx.patient}</div></td>
                    <td><span className={`badge ${tx.method==='BPJS'?'badge-blue':tx.method==='QRIS'?'badge-purple':'badge-gray'}`}>{tx.method}</span></td>
                    <td style={{ fontFamily:'var(--mono)', fontWeight:500 }}>{tx.amount}</td>
                    <td style={{ color:'var(--muted)', fontSize:11 }}>{tx.time} WIB</td>
                    <td><span className="badge badge-green">Lunas</span></td>
                    <td><button className="btn btn-secondary btn-xs">Kuitansi</button></td>
                  </tr>
                ))}
              </tbody>
            </table>
            <div className="card-footer" style={{ display:'flex', justifyContent:'space-between', fontSize:12 }}>
              <span style={{ color:'var(--muted)' }}>Menampilkan 4 dari 128 transaksi</span>
              <div style={{ display:'flex', gap:4 }}>
                <button className="btn btn-secondary btn-xs">← Prev</button>
                <button className="btn btn-secondary btn-xs">Next →</button>
              </div>
            </div>
          </div>
        )}

        {/* KLAIM BPJS */}
        {activeTab === 'bpjs' && (
          <div style={{ display:'flex', flexDirection:'column', gap:14 }}>
            <div className="stats-grid">
              {[
                { label:'Klaim Pending',  value:23,      color:'var(--amber)', sub:'Menunggu verifikasi' },
                { label:'Klaim Disetujui',value:198,     color:'var(--teal)',  sub:'Total Rp 842.600.000' },
                { label:'Klaim Ditolak',  value:4,       color:'var(--red)',   sub:'Perlu perbaikan' },
                { label:'Piutang BPJS',   value:'Rp 1.2M',color:'var(--blue)', sub:'Estimasi cair 30 hari' },
              ].map(s => (
                <div key={s.label} className="stat-card">
                  <div className="stat-value" style={{ color:s.color, fontSize:s.label==='Piutang BPJS'?20:26 }}>{s.value}</div>
                  <div className="stat-label">{s.label}</div>
                  <div className="stat-delta neutral">{s.sub}</div>
                </div>
              ))}
            </div>
            <div className="card">
              <div className="card-header">
                <span className="card-title">Daftar Klaim BPJS Bulan Ini</span>
                <div style={{ display:'flex', gap:8 }}>
                  <button className="btn btn-secondary btn-sm">🔄 Sinkronisasi Vclaim</button>
                  <button className="btn btn-primary btn-sm">+ Submit Klaim Baru</button>
                </div>
              </div>
              <table className="data-table">
                <thead><tr><th>No SEP</th><th>Pasien</th><th>Kode CBG</th><th>Tarif Klaim</th><th>Submit</th><th>Status</th></tr></thead>
                <tbody>
                  {[
                    { sep:'0001234567-2306-01', patient:'Budi Santoso',    cbg:'I-1-01-I', tariff:'Rp 536.000',   date:'23 Jun', status:'pending' },
                    { sep:'0001234566-2306-01', patient:'Retno Wulandari', cbg:'I-1-01-I', tariff:'Rp 285.000',   date:'23 Jun', status:'approved' },
                    { sep:'0001234565-2306-01', patient:'Siti Rahayu',     cbg:'E-4-10-I', tariff:'Rp 1.240.000', date:'22 Jun', status:'approved' },
                    { sep:'0001234563-2306-01', patient:'Ahmad Ghazali',   cbg:'K-1-03-I', tariff:'Rp 175.000',   date:'22 Jun', status:'rejected' },
                  ].map(c => (
                    <tr key={c.sep}>
                      <td style={{ fontFamily:'var(--mono)', fontSize:10 }}>{c.sep}</td>
                      <td><div className="td-name">{c.patient}</div></td>
                      <td style={{ fontFamily:'var(--mono)', fontSize:11 }}>{c.cbg}</td>
                      <td style={{ fontFamily:'var(--mono)', fontWeight:500 }}>{c.tariff}</td>
                      <td style={{ color:'var(--muted)', fontSize:11 }}>{c.date}</td>
                      <td>
                        <span className={`badge ${c.status==='approved'?'badge-green':c.status==='rejected'?'badge-red':'badge-amber'}`}>
                          {c.status==='approved'?'Disetujui':c.status==='rejected'?'Ditolak':'Pending'}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Modal pencarian pasien */}
        {showPatientSearch && (
          <div style={{ position:'fixed', inset:0, background:'rgba(0,0,0,0.5)', zIndex:100, display:'flex', alignItems:'center', justifyContent:'center' }}>
            <div className="card" style={{ width:520, maxHeight:'80vh', display:'flex', flexDirection:'column' }}>
              <div className="card-header">
                <span className="card-title">Cari Pasien untuk Tagihan Baru</span>
                <button className="btn btn-secondary btn-sm" onClick={() => { setShowPatientSearch(false); setPatientQuery('') }}>✕</button>
              </div>
              <div style={{ padding:'10px 14px', borderBottom:'1px solid var(--border)' }}>
                <input className="form-input" placeholder="Cari nama, RM, atau NIK..." value={patientQuery}
                  onChange={e => setPatientQuery(e.target.value)} autoFocus />
              </div>
              <div style={{ overflowY:'auto', flex:1 }}>
                {filteredPatients.length === 0 && patientQuery.length > 0 && (
                  <div style={{ textAlign:'center', padding:'24px', color:'var(--muted)', fontSize:12 }}>Tidak ditemukan</div>
                )}
                {filteredPatients.length === 0 && patientQuery.length === 0 && (
                  <div style={{ textAlign:'center', padding:'24px', color:'var(--muted)', fontSize:12 }}>Ketik untuk mencari pasien</div>
                )}
                {filteredPatients.map(p => (
                  <div key={p.id} onClick={() => { setSelectedPatient(p); setShowPatientSearch(false); setActiveTab('billing') }}
                    style={{ display:'flex', gap:12, padding:'12px 14px', borderBottom:'1px solid var(--border)', cursor:'pointer' }}
                    onMouseEnter={e => e.currentTarget.style.background='var(--light)'}
                    onMouseLeave={e => e.currentTarget.style.background='transparent'}>
                    <div className="avatar" style={{ width:32, height:32, fontSize:11, background:'var(--blue)', flexShrink:0 }}>
                      {p.name.split(' ').map(n=>n[0]).slice(0,2).join('')}
                    </div>
                    <div style={{ flex:1 }}>
                      <div style={{ fontSize:12, fontWeight:600 }}>{p.name}</div>
                      <div style={{ fontSize:10, color:'var(--muted)', marginTop:2 }}>{p.rm} · {p.age}th · {p.insurance}{p.bpjsClass&&p.bpjsClass!=='-'?' Kls '+p.bpjsClass:''}</div>
                    </div>
                    {p.allergy && p.allergy !== '-' && <span style={{ fontSize:9, color:'var(--red)', alignSelf:'center' }}>⚠ {p.allergy}</span>}
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Modal preview invoice */}
        {showPreview && (
          <div style={{ position:'fixed', inset:0, background:'rgba(0,0,0,0.5)', zIndex:100, display:'flex', alignItems:'center', justifyContent:'center' }}>
            <div className="card" style={{ width:520, maxHeight:'90vh', overflowY:'auto' }}>
              <div className="card-header">
                <span className="card-title">Preview Invoice</span>
                <div style={{ display:'flex', gap:6 }}>
                  <button className="btn btn-primary btn-sm">🖨️ Cetak</button>
                  <button className="btn btn-secondary btn-sm" onClick={() => setShowPreview(false)}>✕</button>
                </div>
              </div>
              <div className="card-body">
                <div style={{ textAlign:'center', borderBottom:'2px solid var(--teal)', paddingBottom:12, marginBottom:16 }}>
                  <div style={{ fontWeight:700, fontSize:16, color:'var(--teal)' }}>RS SEJAHTERA HUSADA</div>
                  <div style={{ fontSize:11, color:'var(--muted)' }}>Jl. Raya Darmo No.100, Surabaya · (031) 123-4567</div>
                  <div style={{ fontSize:13, fontWeight:700, marginTop:8 }}>INVOICE RAWAT JALAN</div>
                  <div style={{ fontSize:11, fontFamily:'var(--mono)' }}>{invoice.id}</div>
                </div>
                <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:8, marginBottom:16, fontSize:11 }}>
                  {[['Pasien',invoice.patient.name],['No. RM',invoice.patient.poly.replace('Poli','RM-2026-008341')],['Jaminan',invoice.patient.insurance],['Tanggal','23 Juni 2026']].map(([k,v]) => (
                    <div key={k}><span style={{ color:'var(--muted)' }}>{k}: </span><strong>{v}</strong></div>
                  ))}
                </div>
                <table style={{ width:'100%', borderCollapse:'collapse', fontSize:11, marginBottom:16 }}>
                  <thead><tr style={{ background:'var(--light)' }}>{['Item','Qty','Tarif','Total'].map(h=><th key={h} style={{ padding:'6px 8px', textAlign:h==='Item'?'left':'right', borderBottom:'1px solid var(--border)' }}>{h}</th>)}</tr></thead>
                  <tbody>
                    {invoice.items.map((it,i) => (
                      <tr key={i} style={{ borderBottom:'1px solid var(--border)' }}>
                        <td style={{ padding:'5px 8px' }}>{it.desc}</td>
                        <td style={{ padding:'5px 8px', textAlign:'right', fontFamily:'var(--mono)' }}>{it.qty}</td>
                        <td style={{ padding:'5px 8px', textAlign:'right', fontFamily:'var(--mono)' }}>{fmt(it.price)}</td>
                        <td style={{ padding:'5px 8px', textAlign:'right', fontFamily:'var(--mono)', fontWeight:600 }}>{fmt(it.qty*it.price)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                <div style={{ borderTop:'2px solid var(--border)', paddingTop:10, fontSize:12 }}>
                  <div style={{ display:'flex', justifyContent:'space-between', marginBottom:4 }}><span>Subtotal</span><strong>{fmt(invoice.subtotal)}</strong></div>
                  <div style={{ display:'flex', justifyContent:'space-between', marginBottom:4, color:'var(--teal)' }}><span>Ditanggung BPJS</span><strong>- {fmt(invoice.coveredBPJS)}</strong></div>
                  <div style={{ display:'flex', justifyContent:'space-between', fontSize:14, fontWeight:700, borderTop:'1px solid var(--border)', paddingTop:8, marginTop:6 }}>
                    <span>TOTAL BAYAR</span><span style={{ color:'var(--teal)' }}>{fmt(invoice.netAmount)}</span>
                  </div>
                </div>
                <div style={{ textAlign:'center', marginTop:16, fontSize:10, color:'var(--muted)' }}>
                  Terima kasih atas kepercayaan Anda · RS Sejahtera Husada
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
