import { useState } from 'react'
import { USERS } from '../data/mock'

const DEMO_ROLES = [
  { key: 'admin',      label: 'Admin Pendaftaran', icon: '👩‍💼', color: '#185FA5' },
  { key: 'doctor',     label: 'Dokter Sp.PD',      icon: '🩺', color: '#534AB7' },
  { key: 'pharmacist', label: 'Apoteker',           icon: '💊', color: '#3B6D11' },
  { key: 'cashier',    label: 'Kasir & Billing',    icon: '🧾', color: '#BA7517' },
  { key: 'manager',    label: 'Manajemen RS',        icon: '📊', color: '#A32D2D' },
]

export default function LoginPage({ onLogin }) {
  const [nip, setNip] = useState('')
  const [pass, setPass] = useState('')
  const [err, setErr] = useState('')
  const [loading, setLoading] = useState(false)

  const handleLogin = (e) => {
    e.preventDefault()
    if (!nip || !pass) { setErr('NIP dan kata sandi wajib diisi.'); return }
    setLoading(true)
    setTimeout(() => { setLoading(false); setErr('NIP atau kata sandi salah.') }, 800)
  }

  const demoLogin = (roleKey) => {
    setLoading(true)
    setTimeout(() => { setLoading(false); onLogin({ role: roleKey, ...USERS[roleKey] }) }, 400)
  }

  return (
    <div style={{ display:'flex', height:'100vh', background:'#F7F9FC', fontFamily:'var(--font)' }}>
      {/* Left branding panel */}
      <div style={{ width:'42%', background:'linear-gradient(145deg, #0F6E56 0%, #0b5c47 60%, #083d2f 100%)', display:'flex', flexDirection:'column', padding:'48px', color:'white', position:'relative', overflow:'hidden' }}>
        {/* BG decoration */}
        <div style={{ position:'absolute', top:-80, right:-80, width:300, height:300, borderRadius:'50%', background:'rgba(255,255,255,0.06)' }} />
        <div style={{ position:'absolute', bottom:-60, left:-60, width:250, height:250, borderRadius:'50%', background:'rgba(255,255,255,0.04)' }} />

        <div style={{ display:'flex', alignItems:'center', gap:12, marginBottom:'auto' }}>
          <div style={{ width:44, height:44, background:'rgba(255,255,255,0.15)', borderRadius:12, display:'flex', alignItems:'center', justifyContent:'center', fontSize:20, fontWeight:800 }}>RS</div>
          <div>
            <div style={{ fontSize:18, fontWeight:700 }}>SIMRS</div>
            <div style={{ fontSize:12, opacity:0.7 }}>RS Sejahtera Husada</div>
          </div>
        </div>

        <div style={{ flex:1, display:'flex', flexDirection:'column', justifyContent:'center', gap:24 }}>
          <div>
            <div style={{ fontSize:30, fontWeight:700, lineHeight:1.25, marginBottom:12 }}>
              Sistem Informasi<br/>Manajemen Rumah Sakit
            </div>
            <div style={{ fontSize:14, opacity:0.75, lineHeight:1.7 }}>
              Platform digital terintegrasi untuk mengelola seluruh operasional klinis dan administratif rumah sakit secara efisien.
            </div>
          </div>

          <div style={{ display:'flex', flexDirection:'column', gap:10 }}>
            {[
              { icon:'🏥', text:'12 Modul Terintegrasi' },
              { icon:'🔗', text:'Integrasi BPJS, SatuSehat & Dukcapil' },
              { icon:'📊', text:'Dashboard Analitik Real-time' },
              { icon:'🔒', text:'Keamanan Data HIPAA & UU PDP' },
            ].map(f => (
              <div key={f.text} style={{ display:'flex', alignItems:'center', gap:10, fontSize:13, opacity:0.85 }}>
                <span style={{ fontSize:16 }}>{f.icon}</span>
                {f.text}
              </div>
            ))}
          </div>
        </div>

        <div style={{ marginTop:'auto', fontSize:11, opacity:0.5 }}>
          v1.0.0 · Portfolio Project — Dino / PT. Adytia Putra Teknik
        </div>
      </div>

      {/* Right login panel */}
      <div style={{ flex:1, display:'flex', alignItems:'center', justifyContent:'center', padding:40 }}>
        <div style={{ width:'100%', maxWidth:420 }}>
          <div style={{ marginBottom:32 }}>
            <h2 style={{ fontSize:22, fontWeight:700, color:'#111827', marginBottom:6 }}>Selamat Datang</h2>
            <p style={{ fontSize:13, color:'#6B7280' }}>Masuk dengan akun yang diberikan administrator</p>
          </div>

          <form onSubmit={handleLogin} style={{ marginBottom:24 }}>
            <div style={{ marginBottom:14 }}>
              <label style={{ display:'block', fontSize:11.5, fontWeight:500, color:'#111827', marginBottom:5 }}>NIP / ID Karyawan</label>
              <input className="form-input" placeholder="Contoh: 19900125 001" value={nip} onChange={e => { setNip(e.target.value); setErr('') }} />
            </div>
            <div style={{ marginBottom:6 }}>
              <label style={{ display:'block', fontSize:11.5, fontWeight:500, color:'#111827', marginBottom:5 }}>Kata Sandi</label>
              <input className="form-input" type="password" placeholder="••••••••" value={pass} onChange={e => { setPass(e.target.value); setErr('') }} />
            </div>
            {err && <div className="alert alert-danger" style={{ marginTop:10, fontSize:11 }}><span>⚠</span><span>{err}</span></div>}
            <button type="submit" className="btn btn-primary w-full" style={{ marginTop:16, padding:'10px 0', fontSize:13, justifyContent:'center' }} disabled={loading}>
              {loading ? 'Memproses...' : 'Masuk ke Sistem'}
            </button>
          </form>

          {/* Demo quick login */}
          <div>
            <div style={{ display:'flex', alignItems:'center', gap:10, marginBottom:14 }}>
              <div style={{ flex:1, height:1, background:'#E5E7EB' }} />
              <span style={{ fontSize:11, color:'#9CA3AF', whiteSpace:'nowrap' }}>Demo — Pilih Role</span>
              <div style={{ flex:1, height:1, background:'#E5E7EB' }} />
            </div>
            <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:8 }}>
              {DEMO_ROLES.map(r => (
                <button key={r.key} onClick={() => demoLogin(r.key)} disabled={loading} style={{ display:'flex', alignItems:'center', gap:8, padding:'9px 12px', border:'1px solid #E5E7EB', borderRadius:8, background:'white', cursor:'pointer', fontSize:11.5, fontWeight:500, color:'#374151', transition:'all 0.12s' }}
                  onMouseEnter={e => { e.currentTarget.style.borderColor = r.color; e.currentTarget.style.background = '#fafbfd'; }}
                  onMouseLeave={e => { e.currentTarget.style.borderColor = '#E5E7EB'; e.currentTarget.style.background = 'white'; }}>
                  <span style={{ fontSize:16 }}>{r.icon}</span>
                  <span>{r.label}</span>
                </button>
              ))}
              <button onClick={() => demoLogin('manager')} disabled={loading} style={{ display:'flex', alignItems:'center', gap:8, padding:'9px 12px', border:'1px solid #E5E7EB', borderRadius:8, background:'white', cursor:'pointer', fontSize:11.5, fontWeight:500, color:'#374151', gridColumn:'1/-1', transition:'all 0.12s' }}
                onMouseEnter={e => { e.currentTarget.style.borderColor = '#A32D2D'; e.currentTarget.style.background = '#fafbfd'; }}
                onMouseLeave={e => { e.currentTarget.style.borderColor = '#E5E7EB'; e.currentTarget.style.background = 'white'; }}>
                <span style={{ fontSize:16 }}>📊</span>
                <span>Manajemen RS (Dashboard Analitik)</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
