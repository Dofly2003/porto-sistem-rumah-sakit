import { useState, useEffect } from 'react'
import { queues } from '../data/mock'

const POLIES = ['Poli Interna', 'Poli Umum', 'Poli Bedah', 'Poli Anak', 'Poli Obgyn']

export default function QueueDisplay() {
  const [currentIdx, setCurrentIdx] = useState(0)
  const [calling, setCalling] = useState(false)
  const [history, setHistory] = useState([
    { no:'A-009', name:'Retno Wulandari', poly:'Poli Interna', time:'08:55' },
    { no:'A-010', name:'Suparman',         poly:'Poli Interna', time:'09:05' },
    { no:'A-011', name:'Ahmad Ghazali',   poly:'Poli Umum',    time:'09:20' },
  ])
  const [autoCall, setAutoCall] = useState(false)
  const [displayMode, setDisplayMode] = useState('admin')

  const queue = [
    { no:'A-012', name:'Budi Santoso',   poly:'Poli Interna', insurance:'BPJS Kls II', counter:'Loket 1' },
    { no:'A-013', name:'Siti Rahayu',    poly:'Poli Interna', insurance:'BPJS Kls I',  counter:'Loket 1' },
    { no:'A-014', name:'Hendra Wijaya',  poly:'Poli Umum',    insurance:'Umum',         counter:'Loket 2' },
    { no:'A-015', name:'Dewi Lestari',   poly:'Poli Interna', insurance:'BPJS Kls II', counter:'Loket 1' },
    { no:'A-016', name:'Ahmad Ghazali',  poly:'Poli Umum',    insurance:'BPJS Kls III',counter:'Loket 2' },
    { no:'A-017', name:'Rina Susanti',   poly:'Poli Bedah',   insurance:'Umum',         counter:'Loket 3' },
    { no:'A-018', name:'Bambang Eko',    poly:'Poli Anak',    insurance:'BPJS Kls I',  counter:'Loket 2' },
    { no:'A-019', name:'Maya Fitrianti', poly:'Poli Obgyn',   insurance:'BPJS Kls II', counter:'Loket 3' },
  ]

  const current = queue[currentIdx]
  const waiting = queue.slice(currentIdx + 1, currentIdx + 6)
  const now = new Date().toLocaleTimeString('id-ID', { hour:'2-digit', minute:'2-digit' })

  const callNext = () => {
    if (currentIdx >= queue.length - 1) return
    setCalling(true)
    setHistory(h => [{ no: current.no, name: current.name, poly: current.poly, time: now }, ...h.slice(0, 9)])
    setTimeout(() => {
      setCurrentIdx(i => i + 1)
      setCalling(false)
    }, 1500)
  }

  useEffect(() => {
    if (!autoCall) return
    const t = setInterval(() => { if (currentIdx < queue.length - 1) callNext() }, 8000)
    return () => clearInterval(t)
  }, [autoCall, currentIdx])

  const counterGroups = {
    'Loket 1': queue.filter(q => q.counter === 'Loket 1').slice(0, 3),
    'Loket 2': queue.filter(q => q.counter === 'Loket 2').slice(0, 3),
    'Loket 3': queue.filter(q => q.counter === 'Loket 3').slice(0, 3),
  }

  if (displayMode === 'tv') {
    return (
      <div style={{ height:'100%', background:'#0a1628', color:'#fff', display:'flex', flexDirection:'column', overflow:'hidden' }}>
        <div style={{ background:'#0F6E56', padding:'12px 24px', display:'flex', justifyContent:'space-between', alignItems:'center' }}>
          <div style={{ display:'flex', alignItems:'center', gap:12 }}>
            <div style={{ width:36, height:36, background:'#fff', borderRadius:8, display:'flex', alignItems:'center', justifyContent:'center', fontWeight:900, color:'#0F6E56', fontSize:14 }}>RS</div>
            <div>
              <div style={{ fontWeight:700, fontSize:16 }}>RS Sejahtera Husada</div>
              <div style={{ fontSize:11, opacity:0.85 }}>Sistem Antrian Rawat Jalan</div>
            </div>
          </div>
          <div style={{ fontSize:28, fontWeight:700, fontFamily:'monospace' }}>{now}</div>
          <button onClick={() => setDisplayMode('admin')} style={{ background:'rgba(255,255,255,0.2)', border:'none', color:'#fff', padding:'6px 14px', borderRadius:6, cursor:'pointer', fontSize:12 }}>Admin ▼</button>
        </div>

        <div style={{ flex:1, display:'grid', gridTemplateColumns:'1fr 1fr', gap:0 }}>
          <div style={{ display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center', padding:32, borderRight:'1px solid #1e2d45' }}>
            <div style={{ fontSize:13, letterSpacing:'0.15em', color:'#94A3B8', marginBottom:12, textTransform:'uppercase' }}>Sedang Dipanggil</div>
            <div style={{ fontSize:14, color:'#94A3B8', marginBottom:8 }}>{current?.counter}</div>
            <div style={{ fontSize:120, fontWeight:900, color: calling ? '#BA7517' : '#0F6E56', lineHeight:1, transition:'color 0.3s', fontFamily:'monospace' }}>
              {current?.no}
            </div>
            <div style={{ fontSize:22, marginTop:16, color:'#e2e8f0', fontWeight:500 }}>{current?.name}</div>
            <div style={{ fontSize:16, color:'#94A3B8', marginTop:6 }}>{current?.poly}</div>
            {calling && <div style={{ marginTop:20, fontSize:13, color:'#BA7517', letterSpacing:'0.1em' }}>🔊 MEMANGGIL...</div>}
          </div>

          <div style={{ padding:'24px 28px', display:'flex', flexDirection:'column', gap:16 }}>
            <div style={{ fontSize:13, letterSpacing:'0.1em', color:'#94A3B8', textTransform:'uppercase', marginBottom:4 }}>Antrian Berikutnya</div>
            {waiting.map((q, i) => (
              <div key={q.no} style={{ display:'flex', alignItems:'center', gap:16, padding:'14px 18px', background:'#12213a', borderRadius:10, border:'1px solid #1e2d45' }}>
                <div style={{ fontSize:32, fontWeight:800, color: i === 0 ? '#e2e8f0' : '#475569', fontFamily:'monospace', minWidth:90 }}>{q.no}</div>
                <div>
                  <div style={{ fontSize:16, color: i === 0 ? '#e2e8f0' : '#64748B', fontWeight:500 }}>{q.name}</div>
                  <div style={{ fontSize:12, color:'#475569', marginTop:2 }}>{q.poly} · {q.counter}</div>
                </div>
              </div>
            ))}

            <div style={{ marginTop:'auto' }}>
              <div style={{ fontSize:12, color:'#475569', marginBottom:10, textTransform:'uppercase', letterSpacing:'0.08em' }}>Total Hari Ini</div>
              <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr 1fr', gap:10 }}>
                {[['Terdaftar', queue.length + history.length, '#185FA5'],['Dipanggil', history.length, '#0F6E56'],['Menunggu', queue.length - currentIdx - 1, '#BA7517']].map(([l,v,c]) => (
                  <div key={l} style={{ textAlign:'center', padding:'10px', background:'#12213a', borderRadius:8 }}>
                    <div style={{ fontSize:28, fontWeight:700, color:c, fontFamily:'monospace' }}>{v}</div>
                    <div style={{ fontSize:11, color:'#475569', marginTop:3 }}>{l}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div style={{ height:'100%', display:'flex', flexDirection:'column' }}>
      <div className="page-header">
        <div>
          <div className="page-title">Antrian Display</div>
          <div className="page-sub">Senin, 23 Juni 2026 · {queue.length - currentIdx - 1} pasien menunggu</div>
        </div>
        <div className="header-actions">
          <button className={`btn btn-sm ${autoCall ? 'btn-primary' : 'btn-secondary'}`} onClick={() => setAutoCall(a => !a)}>
            {autoCall ? '⏸ Hentikan Auto-Call' : '▶ Auto-Call'}
          </button>
          <button className="btn btn-secondary btn-sm" onClick={() => setDisplayMode('tv')}>📺 Tampilan TV</button>
        </div>
      </div>

      <div className="page-body">
        <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr 1fr', gap:14, marginBottom:14 }}>
          {[
            { label:'Terdaftar Hari Ini', value: queue.length + history.length, color:'var(--blue)', sub:'Total pasien terdaftar' },
            { label:'Sudah Dipanggil',    value: history.length,                 color:'var(--teal)', sub:`Terakhir: ${history[0]?.no ?? '-'}` },
            { label:'Menunggu',           value: Math.max(0, queue.length - currentIdx - 1), color:'var(--amber)', sub:'Estimasi tunggu ~15 mnt' },
          ].map(s => (
            <div key={s.label} className="stat-card">
              <div className="stat-value" style={{ color:s.color }}>{s.value}</div>
              <div className="stat-label">{s.label}</div>
              <div className="stat-delta neutral">{s.sub}</div>
            </div>
          ))}
        </div>

        <div className="grid-lr">
          <div style={{ display:'flex', flexDirection:'column', gap:14 }}>
            <div className="card">
              <div className="card-header"><span className="card-title">Nomor Saat Ini</span></div>
              <div className="card-body" style={{ textAlign:'center', padding:'20px 0' }}>
                <div style={{ fontSize:11, color:'var(--muted)', textTransform:'uppercase', letterSpacing:'0.1em', marginBottom:8 }}>{current?.counter}</div>
                <div style={{ fontSize:80, fontWeight:900, color: calling ? 'var(--amber)' : 'var(--teal)', lineHeight:1, fontFamily:'var(--mono)', transition:'color 0.3s' }}>{current?.no}</div>
                <div style={{ fontSize:18, fontWeight:600, marginTop:12 }}>{current?.name}</div>
                <div style={{ fontSize:12, color:'var(--muted)', marginTop:4 }}>{current?.poly} · {current?.insurance}</div>
                {calling && <div style={{ marginTop:12, fontSize:12, color:'var(--amber)', fontWeight:600 }}>🔊 Memanggil nomor...</div>}
                <button className="btn btn-primary" style={{ marginTop:20, padding:'10px 32px', fontSize:14 }} onClick={callNext} disabled={calling || currentIdx >= queue.length - 1}>
                  {calling ? 'Memanggil...' : '▶ Panggil Berikutnya'}
                </button>
              </div>
            </div>

            <div className="card">
              <div className="card-header"><span className="card-title">Riwayat Terpanggil</span></div>
              <div className="card-body" style={{ padding:0 }}>
                {history.slice(0, 5).map((h, i) => (
                  <div key={i} style={{ display:'flex', alignItems:'center', gap:12, padding:'8px 14px', borderBottom:'1px solid var(--border)' }}>
                    <span style={{ fontFamily:'var(--mono)', fontWeight:700, fontSize:14, color:'var(--muted)', minWidth:60 }}>{h.no}</span>
                    <span style={{ flex:1, fontSize:12 }}>{h.name}</span>
                    <span style={{ fontSize:10, color:'var(--muted)' }}>{h.time}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div style={{ display:'flex', flexDirection:'column', gap:14 }}>
            <div className="card">
              <div className="card-header"><span className="card-title">Antrian Berikutnya</span><span className="badge badge-amber">{Math.max(0, queue.length - currentIdx - 1)} menunggu</span></div>
              <div className="card-body" style={{ padding:0 }}>
                {waiting.map((q, i) => (
                  <div key={q.no} style={{ display:'flex', alignItems:'center', gap:12, padding:'10px 14px', borderBottom:'1px solid var(--border)', background: i === 0 ? 'var(--teal-light)' : 'transparent' }}>
                    <span style={{ fontFamily:'var(--mono)', fontWeight:700, fontSize:16, color: i === 0 ? 'var(--teal)' : 'var(--text)', minWidth:64 }}>{q.no}</span>
                    <div style={{ flex:1 }}>
                      <div style={{ fontSize:12, fontWeight:500 }}>{q.name}</div>
                      <div style={{ fontSize:10, color:'var(--muted)', marginTop:2 }}>{q.poly} · {q.insurance}</div>
                    </div>
                    <span style={{ fontSize:10, color:'var(--muted)' }}>{q.counter}</span>
                    {i === 0 && <span className="badge badge-teal">Next</span>}
                  </div>
                ))}
              </div>
            </div>

            <div className="card">
              <div className="card-header"><span className="card-title">Status per Loket</span></div>
              <div className="card-body" style={{ display:'grid', gridTemplateColumns:'1fr 1fr 1fr', gap:10 }}>
                {Object.entries(counterGroups).map(([counter, items]) => (
                  <div key={counter} style={{ background:'var(--light)', borderRadius:'var(--r-lg)', padding:'12px', textAlign:'center' }}>
                    <div style={{ fontSize:11, fontWeight:700, marginBottom:8, color:'var(--text)' }}>{counter}</div>
                    {items.map(q => (
                      <div key={q.no} style={{ fontSize:11, padding:'3px 0', color:'var(--muted)', borderBottom:'1px solid var(--border)' }}>{q.no}</div>
                    ))}
                  </div>
                ))}
              </div>
            </div>

            <div className="card">
              <div className="card-header"><span className="card-title">Distribusi per Poli</span></div>
              <div className="card-body">
                {POLIES.map(p => {
                  const count = queue.filter(q => q.poly === p).length
                  return (
                    <div key={p} style={{ display:'flex', alignItems:'center', gap:10, marginBottom:8 }}>
                      <span style={{ fontSize:11, minWidth:100, color:'var(--muted)' }}>{p}</span>
                      <div style={{ flex:1, height:8, background:'var(--light)', borderRadius:4, overflow:'hidden' }}>
                        <div style={{ height:'100%', width:`${(count / queue.length) * 100}%`, background:'var(--teal)', borderRadius:4 }} />
                      </div>
                      <span style={{ fontSize:11, minWidth:24, textAlign:'right', fontFamily:'var(--mono)', fontWeight:600 }}>{count}</span>
                    </div>
                  )
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
