import { useState } from 'react'
import RegistrationPage from '../pages/RegistrationPage'
import DoctorDashboard from '../pages/DoctorDashboard'
import PharmacyPage from '../pages/PharmacyPage'
import BillingPage from '../pages/BillingPage'
import AnalyticsDashboard from '../pages/AnalyticsDashboard'
import QueueDisplay from '../pages/QueueDisplay'
import SchedulePage from '../pages/SchedulePage'
import InpatientPage from '../pages/InpatientPage'
import IGDPage from '../pages/IGDPage'
import LabPage from '../pages/LabPage'
import RadiologyPage from '../pages/RadiologyPage'
import BPJSClaimPage from '../pages/BPJSClaimPage'
import SIRSPage from '../pages/SIRSPage'

const NAV = [
  {
    section: 'Pendaftaran',
    items: [
      { id: 'registration', label: 'Registrasi Pasien', roles: ['admin'], icon: '📝' },
      { id: 'queue',        label: 'Antrian Display',   roles: ['admin'], icon: '📺' },
      { id: 'schedule',     label: 'Jadwal Dokter',     roles: ['admin'], icon: '📅' },
    ],
  },
  {
    section: 'Pelayanan',
    items: [
      { id: 'doctor',    label: 'Rawat Jalan / RME', roles: ['doctor'],           icon: '🩺' },
      { id: 'inpatient', label: 'Rawat Inap',         roles: ['doctor', 'admin'], icon: '🛏️' },
      { id: 'igd',       label: 'IGD',                roles: ['doctor', 'admin'], icon: '🚨' },
    ],
  },
  {
    section: 'Penunjang',
    items: [
      { id: 'lab',       label: 'Laboratorium', roles: ['doctor', 'admin'], icon: '🧪' },
      { id: 'pharmacy',  label: 'Farmasi',      roles: ['pharmacist'],      icon: '💊' },
      { id: 'radiology', label: 'Radiologi',    roles: ['doctor', 'admin'], icon: '📸' },
    ],
  },
  {
    section: 'Keuangan',
    items: [
      { id: 'billing',   label: 'Kasir & Billing', roles: ['cashier'], icon: '💳' },
      { id: 'bpjsclaim', label: 'Klaim BPJS',      roles: ['cashier'], icon: '🏥' },
    ],
  },
  {
    section: 'Laporan',
    items: [
      { id: 'analytics', label: 'Dashboard Analitik', roles: ['manager', 'doctor', 'admin'], icon: '📊' },
      { id: 'sirs',      label: 'SIRS Kemenkes',      roles: ['manager'],                    icon: '🏛️' },
    ],
  },
]

const PAGE_MAP = {
  registration: RegistrationPage,
  queue:        QueueDisplay,
  schedule:     SchedulePage,
  doctor:       DoctorDashboard,
  inpatient:    InpatientPage,
  igd:          IGDPage,
  lab:          LabPage,
  pharmacy:     PharmacyPage,
  radiology:    RadiologyPage,
  billing:      BillingPage,
  bpjsclaim:    BPJSClaimPage,
  analytics:    AnalyticsDashboard,
  sirs:         SIRSPage,
}

const ROLE_DEFAULT_PAGE = {
  admin:      'registration',
  doctor:     'doctor',
  pharmacist: 'pharmacy',
  cashier:    'billing',
  manager:    'analytics',
}

const DEPT_LABEL = {
  admin:      'Front Office',
  doctor:     'Poli Interna',
  pharmacist: 'Instalasi Farmasi',
  cashier:    'Kasir Rawat Jalan',
  manager:    'Direksi',
}

const NOTIFS = [
  { id:1, type:'critical', text:'Lab kritis: HbA1c 12.4% — Budi Santoso',     time:'08:30', read:false },
  { id:2, type:'warning',  text:'Stok Amlodipine 5mg sangat tipis (8 tab)',     time:'08:15', read:false },
  { id:3, type:'info',     text:'Klaim BPJS ditolak: Ahmad Ghazali (K-1-03-I)', time:'07:55', read:true  },
  { id:4, type:'info',     text:'Pasien baru IGD ESI-1: Pak Joko Widodo',       time:'08:15', read:true  },
]

const NOTIF_COLOR = { critical:'var(--red)', warning:'var(--amber)', info:'var(--blue)' }

export function Toast({ message, type = 'success', onClose }) {
  const colors = { success:'var(--teal)', error:'var(--red)', warning:'var(--amber)', info:'var(--blue)' }
  const icons  = { success:'✓', error:'✕', warning:'⚠', info:'ℹ' }
  return (
    <div style={{ position:'fixed', bottom:24, right:24, zIndex:9999, background:'var(--white)', border:`1px solid ${colors[type]}44`, borderLeft:`4px solid ${colors[type]}`, borderRadius:'var(--r-lg)', padding:'12px 16px', boxShadow:'var(--shadow-lg)', display:'flex', alignItems:'center', gap:10, minWidth:280, maxWidth:380, animation:'slideIn 0.2s ease' }}>
      <span style={{ width:22, height:22, borderRadius:'50%', background:colors[type], color:'#fff', display:'flex', alignItems:'center', justifyContent:'center', fontSize:12, fontWeight:700, flexShrink:0 }}>{icons[type]}</span>
      <span style={{ flex:1, fontSize:12 }}>{message}</span>
      <button onClick={onClose} style={{ background:'none', border:'none', cursor:'pointer', color:'var(--muted)', fontSize:14, padding:2, lineHeight:1 }}>✕</button>
    </div>
  )
}

export default function AppShell({ user, page, onNavigate, onLogout }) {
  const [notifOpen, setNotifOpen] = useState(false)
  const [notifs, setNotifs] = useState(NOTIFS)
  const [toast, setToast] = useState(null)

  const showToast = (message, type = 'success') => {
    setToast({ message, type })
    setTimeout(() => setToast(null), 3500)
  }

  const unread = notifs.filter(n => !n.read).length
  const markAllRead = () => setNotifs(n => n.map(x => ({ ...x, read:true })))
  const markRead = (id) => setNotifs(n => n.map(x => x.id===id ? { ...x, read:true } : x))

  const PageComponent = PAGE_MAP[page] || ComingSoon
  const activeColor = user.color || '#0F6E56'

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div className="sidebar-logo">
          <div className="logo-icon">RS</div>
          <div>
            <div className="logo-name">SIMRS</div>
            <div className="logo-sub">RS Sejahtera Husada</div>
          </div>
        </div>

        <nav style={{ flex: 1, paddingTop: 6 }}>
          {NAV.map(group => (
            <div key={group.section}>
              <div className="nav-section">{group.section}</div>
              {group.items.map(item => {
                const canSee = item.roles.includes(user.role) || user.role === 'admin'
                const isActive = page === item.id
                return (
                  <button
                    key={item.id}
                    className={`nav-item${isActive ? ' active' : ''}`}
                    style={{ opacity: canSee ? 1 : 0.35, cursor: canSee ? 'pointer' : 'default' }}
                    onClick={() => canSee && onNavigate(item.id)}
                  >
                    <span style={{ fontSize:13, marginRight:2 }}>{item.icon}</span>
                    {item.label}
                  </button>
                )
              })}
            </div>
          ))}
        </nav>

        <div className="sidebar-footer">
          <div style={{ padding:'0 10px 8px', position:'relative' }}>
            <button
              onClick={() => { setNotifOpen(o => !o); if (!notifOpen) {} }}
              style={{ width:'100%', display:'flex', alignItems:'center', gap:8, padding:'8px 10px', borderRadius:'var(--r)', border:'1px solid var(--border)', background:'var(--light)', cursor:'pointer', fontSize:12, color:'var(--text)' }}>
              <span style={{ fontSize:14 }}>🔔</span>
              <span style={{ flex:1, textAlign:'left' }}>Notifikasi</span>
              {unread > 0 && <span style={{ background:'var(--red)', color:'#fff', borderRadius:10, padding:'1px 6px', fontSize:10, fontWeight:700 }}>{unread}</span>}
            </button>

            {notifOpen && (
              <div style={{ position:'absolute', bottom:'calc(100% + 8px)', left:10, right:10, background:'var(--white)', border:'1px solid var(--border)', borderRadius:'var(--r-lg)', boxShadow:'var(--shadow-lg)', zIndex:200 }}>
                <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', padding:'10px 12px', borderBottom:'1px solid var(--border)' }}>
                  <span style={{ fontSize:12, fontWeight:600 }}>Notifikasi</span>
                  <button onClick={markAllRead} style={{ fontSize:10, color:'var(--teal)', background:'none', border:'none', cursor:'pointer' }}>Tandai semua dibaca</button>
                </div>
                {notifs.map(n => (
                  <div key={n.id} onClick={() => markRead(n.id)} style={{ display:'flex', gap:8, padding:'9px 12px', borderBottom:'1px solid var(--border)', background:n.read?'transparent':'var(--light)', cursor:'pointer' }}>
                    <span style={{ width:6, height:6, borderRadius:'50%', background:NOTIF_COLOR[n.type], marginTop:5, flexShrink:0 }} />
                    <div style={{ flex:1 }}>
                      <div style={{ fontSize:11, lineHeight:1.4 }}>{n.text}</div>
                      <div style={{ fontSize:10, color:'var(--muted)', marginTop:2 }}>{n.time} WIB</div>
                    </div>
                    {!n.read && <span style={{ width:6, height:6, borderRadius:'50%', background:NOTIF_COLOR[n.type], marginTop:5, flexShrink:0 }} />}
                  </div>
                ))}
                <div style={{ padding:'8px 12px', textAlign:'center' }}>
                  <button style={{ fontSize:11, color:'var(--teal)', background:'none', border:'none', cursor:'pointer' }}>Lihat semua notifikasi</button>
                </div>
              </div>
            )}
          </div>

          <div className="user-card">
            <div className="avatar" style={{ width:28, height:28, fontSize:10, background:activeColor }}>
              {user.avatar}
            </div>
            <div style={{ flex:1, minWidth:0 }}>
              <div className="user-name" style={{ whiteSpace:'nowrap', overflow:'hidden', textOverflow:'ellipsis' }}>{user.name}</div>
              <div className="user-role">{DEPT_LABEL[user.role]}</div>
            </div>
            <button
              onClick={onLogout}
              title="Keluar"
              style={{ background:'none', border:'none', cursor:'pointer', padding:4, color:'#9CA3AF', fontSize:14, borderRadius:5 }}
              onMouseEnter={e => e.currentTarget.style.color='#374151'}
              onMouseLeave={e => e.currentTarget.style.color='#9CA3AF'}
            >
              ⎋
            </button>
          </div>
        </div>
      </aside>

      <div className="main-content">
        <PageComponent user={user} onNavigate={onNavigate} showToast={showToast} />
      </div>

      {toast && <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />}
    </div>
  )
}

function ComingSoon() {
  return (
    <div style={{ display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center', height:'100%', gap:12, color:'#9CA3AF' }}>
      <span style={{ fontSize:48 }}>🚧</span>
      <p style={{ fontSize:14, fontWeight:600, color:'#374151' }}>Halaman Dalam Pengembangan</p>
      <p style={{ fontSize:12 }}>Modul ini akan tersedia di fase berikutnya</p>
    </div>
  )
}
