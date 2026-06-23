import { useState, useMemo } from 'react'
import { prescriptions } from '../data/mock'

const STOCK_ITEMS = [
  { name:'Metformin 500mg',     category:'Antidiabetik',   stock:320, min:100, expiry:'2027-03-15', status:'ok' },
  { name:'Glibenclamide 5mg',   category:'Antidiabetik',   stock:180, min:60,  expiry:'2026-12-01', status:'ok' },
  { name:'Amlodipine 5mg',      category:'Antihipertensi', stock:8,   min:50,  expiry:'2027-06-30', status:'low' },
  { name:'Aspirin 80mg',        category:'Antiplatelet',   stock:0,   min:60,  expiry:'-',          status:'empty' },
  { name:'Omeprazole 20mg',     category:'Antasida',       stock:200, min:80,  expiry:'2026-09-20', status:'ok' },
  { name:'Atorvastatin 20mg',   category:'Antilipid',      stock:90,  min:40,  expiry:'2027-01-10', status:'ok' },
  { name:'Lisinopril 5mg',      category:'Antihipertensi', stock:120, min:50,  expiry:'2026-11-28', status:'warning' },
  { name:'Sitagliptin 100mg',   category:'Antidiabetik',   stock:60,  min:30,  expiry:'2026-08-05', status:'warning' },
  { name:'Amoxicillin 500mg',   category:'Antibiotik',     stock:35,  min:80,  expiry:'2026-07-15', status:'low' },
  { name:'Paracetamol 500mg',   category:'Analgetik',      stock:450, min:100, expiry:'2027-05-20', status:'ok' },
  { name:'Captopril 25mg',      category:'Antihipertensi', stock:75,  min:50,  expiry:'2026-10-10', status:'ok' },
  { name:'Metformin 850mg',     category:'Antidiabetik',   stock:240, min:80,  expiry:'2027-02-28', status:'ok' },
]

const CATEGORIES = ['Semua Kategori', ...new Set(STOCK_ITEMS.map(i => i.category))]

export default function PharmacyPage() {
  const [activeTab, setActiveTab] = useState('queue')
  const [selectedRx, setSelectedRx] = useState(prescriptions[0])
  const [done, setDone] = useState(false)

  // Stock filters
  const [stockSearch, setStockSearch] = useState('')
  const [stockCategory, setStockCategory] = useState('Semua Kategori')
  const [stockStatus, setStockStatus] = useState('Semua Status')

  // Reorder modal
  const [reorderItem, setReorderItem] = useState(null)
  const [reorderQty, setReorderQty] = useState('')
  const [reorderSent, setReorderSent] = useState(false)

  const markDone = () => {
    setDone(true)
    setTimeout(() => { setDone(false); setSelectedRx(null) }, 2000)
  }

  const pendingCount = prescriptions.filter(p => p.status !== 'dispensed').length

  const filteredStock = useMemo(() => {
    return STOCK_ITEMS.filter(item => {
      const matchSearch = !stockSearch || item.name.toLowerCase().includes(stockSearch.toLowerCase())
      const matchCat = stockCategory === 'Semua Kategori' || item.category === stockCategory
      const matchStatus = stockStatus === 'Semua Status' ||
        (stockStatus === 'Stok Tipis' && item.status === 'low') ||
        (stockStatus === 'Habis' && item.status === 'empty') ||
        (stockStatus === 'Perhatian' && item.status === 'warning')
      return matchSearch && matchCat && matchStatus
    })
  }, [stockSearch, stockCategory, stockStatus])

  const lowCount = STOCK_ITEMS.filter(i => i.status === 'low' || i.status === 'empty').length
  const expiryWarning = STOCK_ITEMS.filter(i => {
    if (i.expiry === '-') return false
    const d = new Date(i.expiry)
    const diff = (d - new Date()) / (1000*60*60*24)
    return diff < 90
  }).length

  const submitReorder = () => {
    setReorderSent(true)
    setTimeout(() => { setReorderSent(false); setReorderItem(null); setReorderQty('') }, 2000)
  }

  return (
    <div style={{ height:'100%', display:'flex', flexDirection:'column' }}>
      <div className="page-header">
        <div>
          <div className="page-title">Instalasi Farmasi</div>
          <div className="page-sub">Senin, 23 Juni 2026 · Apotek Rawat Jalan</div>
        </div>
        <div className="header-actions">
          <span className="badge badge-amber">{pendingCount} Pending</span>
          <span className="badge badge-green">12 Selesai</span>
          {lowCount > 0 && <span className="badge badge-red">⚠ {lowCount} Stok Kritis</span>}
          <button className="btn btn-primary btn-sm">+ Resep Manual</button>
        </div>
      </div>

      <div className="page-body">
        <div className="tab-bar">
          {[['queue','📋 Antrian Resep'],['stock','📦 Stok Obat'],['dispensing','⚗️ Riwayat Dispensing']].map(([id,label]) => (
            <button key={id} className={`tab-pill ${activeTab===id?'active':''}`} onClick={() => setActiveTab(id)}>{label}</button>
          ))}
        </div>

        {/* ANTRIAN RESEP */}
        {activeTab === 'queue' && (
          <div className="grid-lr">
            <div className="card">
              <div className="card-header"><span className="card-title">Daftar Resep Masuk</span><span className="badge badge-amber">{pendingCount} pending</span></div>
              <div className="card-body" style={{ display:'flex', flexDirection:'column', gap:8 }}>
                {prescriptions.map(rx => (
                  <div key={rx.id} onClick={() => setSelectedRx(rx)}
                    style={{ padding:'11px 12px', borderRadius:'var(--r)', border:`1px solid ${selectedRx?.id===rx.id?'#A7C4BB':'var(--border)'}`, background:selectedRx?.id===rx.id?'var(--teal-light)':'var(--white)', cursor:'pointer', transition:'all 0.12s' }}>
                    <div style={{ display:'flex', justifyContent:'space-between', alignItems:'flex-start', marginBottom:5 }}>
                      <span style={{ fontSize:11.5, fontWeight:600, fontFamily:'var(--mono)' }}>{rx.id}</span>
                      <span className={`badge ${rx.status==='processing'?'badge-teal':rx.status==='dispensed'?'badge-green':'badge-amber'}`}>
                        {rx.status==='processing'?'Diproses':rx.status==='dispensed'?'Selesai':'Menunggu'}
                      </span>
                    </div>
                    <div style={{ fontSize:12, fontWeight:500 }}>{rx.patient}</div>
                    <div style={{ fontSize:10, color:'var(--muted)', marginTop:2 }}>{rx.doctor} · {rx.itemCount} item · {rx.insurance}</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="card">
              {selectedRx ? (
                <>
                  <div className="card-header">
                    <div>
                      <div className="card-title">Detail Resep: {selectedRx.id}</div>
                      <div className="card-sub">{selectedRx.patient} · {selectedRx.insurance}</div>
                    </div>
                    <button className="btn btn-primary btn-sm" onClick={markDone} disabled={done}>
                      {done ? '✓ Selesai!' : 'Konfirmasi Dispensing'}
                    </button>
                  </div>
                  <div className="card-body">
                    <div className="alert alert-info mb-3" style={{ fontSize:11 }}>
                      <span>ℹ️</span><span>Drug interaction check: <strong>Tidak ditemukan interaksi berbahaya</strong></span>
                    </div>
                    <table className="data-table" style={{ marginBottom:12 }}>
                      <thead><tr><th>Nama Obat</th><th>Dosis</th><th>Qty</th><th>Stok</th><th>Status</th></tr></thead>
                      <tbody>
                        {selectedRx.items.map((item, i) => (
                          <tr key={i}>
                            <td><div className="td-name">{item.name}</div><div className="td-meta">{item.dosage}</div></td>
                            <td style={{ fontFamily:'var(--mono)', fontSize:11 }}>{item.dosage.split(' ')[0]}</td>
                            <td style={{ fontFamily:'var(--mono)', fontWeight:500 }}>{item.qty}</td>
                            <td>
                              <span style={{ fontFamily:'var(--mono)', fontWeight:500, color:item.stockStatus==='ok'?'var(--teal)':item.stockStatus==='low'?'var(--amber)':'var(--red)' }}>
                                {item.stockStatus==='empty'?'Habis':item.stock+' tab'}
                              </span>
                            </td>
                            <td>
                              <span className={`badge ${item.stockStatus==='ok'?'badge-green':item.stockStatus==='low'?'badge-amber':'badge-red'}`}>
                                {item.stockStatus==='ok'?'Tersedia':item.stockStatus==='low'?'Tipis':'Habis'}
                              </span>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>

                    {selectedRx.items.some(i=>i.stockStatus==='low') && (
                      <div className="alert alert-warning" style={{ fontSize:11, marginBottom:10 }}>
                        <span>⚠️</span>
                        <span>Stok <strong>{selectedRx.items.find(i=>i.stockStatus==='low')?.name}</strong> sangat tipis. Segera reorder ke gudang.</span>
                      </div>
                    )}
                    {selectedRx.items.some(i=>i.stockStatus==='empty') && (
                      <div className="alert alert-danger" style={{ fontSize:11, marginBottom:10 }}>
                        <span>🚫</span>
                        <span>Stok <strong>{selectedRx.items.find(i=>i.stockStatus==='empty')?.name}</strong> habis. Hubungi dokter untuk substitusi.</span>
                      </div>
                    )}
                    <div style={{ display:'flex', gap:8 }}>
                      <button className="btn btn-secondary btn-sm" style={{ flex:1 }}>🖨️ Cetak Label</button>
                      <button className="btn btn-secondary btn-sm" style={{ flex:1 }}>📲 Notifikasi Pasien</button>
                    </div>
                  </div>
                </>
              ) : (
                <div style={{ display:'flex', alignItems:'center', justifyContent:'center', height:200, color:'var(--muted)', fontSize:12 }}>
                  Pilih resep untuk melihat detail
                </div>
              )}
            </div>
          </div>
        )}

        {/* STOK OBAT */}
        {activeTab === 'stock' && (
          <div className="card">
            <div className="card-header">
              <span className="card-title">Manajemen Stok Obat</span>
              <div style={{ display:'flex', gap:8 }}>
                <button className="btn btn-secondary btn-sm">📊 Laporan Stok</button>
                <button className="btn btn-primary btn-sm">+ Penerimaan Obat</button>
              </div>
            </div>

            {(lowCount > 0 || expiryWarning > 0) && (
              <div style={{ padding:'10px 14px', background:'#FFFBEB', borderBottom:'1px solid #FDE68A', display:'flex', gap:16, fontSize:11 }}>
                {lowCount > 0 && <span style={{ color:'var(--red)' }}>⚠ <strong>{lowCount}</strong> item stok kritis (habis/tipis) — perlu reorder segera</span>}
                {expiryWarning > 0 && <span style={{ color:'var(--amber)' }}>📅 <strong>{expiryWarning}</strong> item mendekati kadaluarsa (&lt;90 hari)</span>}
              </div>
            )}

            <div style={{ padding:'10px 14px', borderBottom:'1px solid var(--border)', display:'flex', gap:8, flexWrap:'wrap' }}>
              <input className="form-input" placeholder="Cari nama obat..." style={{ maxWidth:260 }}
                value={stockSearch} onChange={e => setStockSearch(e.target.value)} />
              <select className="form-input" style={{ maxWidth:180 }} value={stockCategory} onChange={e => setStockCategory(e.target.value)}>
                {CATEGORIES.map(c => <option key={c}>{c}</option>)}
              </select>
              <select className="form-input" style={{ maxWidth:150 }} value={stockStatus} onChange={e => setStockStatus(e.target.value)}>
                <option>Semua Status</option>
                <option>Stok Tipis</option>
                <option>Habis</option>
                <option>Perhatian</option>
              </select>
              {(stockSearch || stockCategory !== 'Semua Kategori' || stockStatus !== 'Semua Status') && (
                <button className="btn btn-secondary btn-sm" onClick={() => { setStockSearch(''); setStockCategory('Semua Kategori'); setStockStatus('Semua Status') }}>
                  ✕ Reset
                </button>
              )}
              <span style={{ marginLeft:'auto', alignSelf:'center', fontSize:11, color:'var(--muted)' }}>{filteredStock.length} dari {STOCK_ITEMS.length} item</span>
            </div>

            <table className="data-table">
              <thead>
                <tr><th>Nama Obat</th><th>Kategori</th><th>Stok</th><th>Min. Stok</th><th>Kadaluarsa</th><th>Status</th><th>Aksi</th></tr>
              </thead>
              <tbody>
                {filteredStock.length === 0 ? (
                  <tr><td colSpan={7} style={{ textAlign:'center', color:'var(--muted)', padding:'32px 0' }}>Tidak ada item yang cocok dengan filter</td></tr>
                ) : filteredStock.map(item => {
                  const expiryDate = item.expiry !== '-' ? new Date(item.expiry) : null
                  const daysToExpiry = expiryDate ? Math.round((expiryDate - new Date()) / (1000*60*60*24)) : null
                  const nearExpiry = daysToExpiry !== null && daysToExpiry < 90
                  return (
                    <tr key={item.name} style={{ background:item.status==='empty'?'#FEF2F299':item.status==='low'?'#FFFBEB99':'transparent' }}>
                      <td><div className="td-name">{item.name}</div></td>
                      <td><span className="badge badge-gray">{item.category}</span></td>
                      <td style={{ fontFamily:'var(--mono)', fontWeight:600, color:item.status==='empty'?'var(--red)':item.status==='low'?'var(--amber)':'var(--teal)' }}>
                        {item.stock}
                        {item.stock < item.min && item.stock > 0 && <span style={{ fontSize:9, color:'var(--amber)', marginLeft:4 }}>↓ dibawah min</span>}
                      </td>
                      <td style={{ fontFamily:'var(--mono)', color:'var(--muted)' }}>{item.min}</td>
                      <td style={{ fontSize:11, color: nearExpiry ? 'var(--amber)' : 'var(--muted)' }}>
                        {item.expiry}
                        {nearExpiry && <span style={{ fontSize:9, marginLeft:4 }}>⚠ {daysToExpiry}hr</span>}
                      </td>
                      <td>
                        <span className={`badge ${item.status==='ok'?'badge-green':item.status==='low'?'badge-amber':item.status==='warning'?'badge-amber':'badge-red'}`}>
                          {item.status==='ok'?'Normal':item.status==='low'?'Tipis':item.status==='warning'?'Perhatian':'Habis'}
                        </span>
                      </td>
                      <td>
                        <div style={{ display:'flex', gap:4 }}>
                          <button className="btn btn-secondary btn-xs">Rincian</button>
                          {(item.status==='low'||item.status==='empty'||item.status==='warning') && (
                            <button className="btn btn-primary btn-xs" onClick={() => { setReorderItem(item); setReorderQty(String(item.min * 3)) }}>Reorder</button>
                          )}
                        </div>
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        )}

        {/* RIWAYAT */}
        {activeTab === 'dispensing' && (
          <div className="card">
            <div className="card-header">
              <span className="card-title">Riwayat Dispensing Hari Ini</span>
              <button className="btn btn-secondary btn-sm">Export Excel</button>
            </div>
            <table className="data-table">
              <thead><tr><th>No Resep</th><th>Pasien</th><th>Apoteker</th><th>Waktu</th><th>Status</th></tr></thead>
              <tbody>
                {[
                  { id:'RES-2026-0885', patient:'Ahmad Ghazali',    apoteker:'Putri Rahayu, S.Farm', time:'08:12', status:'done' },
                  { id:'RES-2026-0886', patient:'Rina Wahyudi',     apoteker:'Putri Rahayu, S.Farm', time:'08:35', status:'done' },
                  { id:'RES-2026-0887', patient:'Gunawan Setiawan', apoteker:'Putri Rahayu, S.Farm', time:'08:55', status:'done' },
                  { id:'RES-2026-0888', patient:'Endah Kusuma',     apoteker:'Putri Rahayu, S.Farm', time:'09:18', status:'done' },
                ].map(r => (
                  <tr key={r.id}>
                    <td style={{ fontFamily:'var(--mono)', fontSize:11 }}>{r.id}</td>
                    <td><div className="td-name">{r.patient}</div></td>
                    <td style={{ fontSize:11 }}>{r.apoteker}</td>
                    <td style={{ fontSize:11, color:'var(--muted)' }}>{r.time} WIB</td>
                    <td><span className="badge badge-green">Selesai</span></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* Modal Reorder */}
        {reorderItem && (
          <div style={{ position:'fixed', inset:0, background:'rgba(0,0,0,0.5)', zIndex:100, display:'flex', alignItems:'center', justifyContent:'center' }}>
            <div className="card" style={{ width:400 }}>
              <div className="card-header">
                <span className="card-title">Form Reorder Obat</span>
                <button className="btn btn-secondary btn-sm" onClick={() => setReorderItem(null)}>✕</button>
              </div>
              <div className="card-body">
                {reorderSent ? (
                  <div style={{ textAlign:'center', padding:'20px 0' }}>
                    <div style={{ fontSize:40, marginBottom:12 }}>✅</div>
                    <p style={{ fontWeight:600 }}>Permintaan Reorder Terkirim!</p>
                    <p style={{ fontSize:12, color:'var(--muted)', marginTop:4 }}>Gudang akan memproses dalam 1-2 jam</p>
                  </div>
                ) : (
                  <>
                    <div className="alert alert-warning mb-3" style={{ fontSize:11 }}>
                      ⚠️ Stok {reorderItem.name} saat ini: <strong style={{ color:'var(--red)' }}>{reorderItem.stock} {reorderItem.stock===0?'(Habis)':'(Tipis)'}</strong> · Min: {reorderItem.min}
                    </div>
                    {[
                      { label:'Nama Obat', value:reorderItem.name, readOnly:true },
                      { label:'Kategori', value:reorderItem.category, readOnly:true },
                    ].map(f => (
                      <div key={f.label} className="form-group mb-3">
                        <label className="form-label">{f.label}</label>
                        <input className="form-input disabled" value={f.value} readOnly />
                      </div>
                    ))}
                    <div className="form-group mb-3">
                      <label className="form-label">Jumlah Permintaan (tab/unit)</label>
                      <input className="form-input" type="number" value={reorderQty} onChange={e=>setReorderQty(e.target.value)} min={1} />
                      <span className="form-hint">Minimum reorder: {reorderItem.min * 2} unit</span>
                    </div>
                    <div className="form-group mb-3">
                      <label className="form-label">Catatan (opsional)</label>
                      <textarea className="form-input" rows={2} placeholder="Alasan atau catatan khusus reorder..." />
                    </div>
                    <div style={{ display:'flex', gap:8 }}>
                      <button className="btn btn-secondary" style={{ flex:1 }} onClick={() => setReorderItem(null)}>Batal</button>
                      <button className="btn btn-primary" style={{ flex:1 }} onClick={submitReorder}>📤 Kirim ke Gudang</button>
                    </div>
                  </>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
