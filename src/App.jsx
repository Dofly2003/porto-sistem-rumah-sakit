import { useState } from 'react'
import LoginPage from './pages/LoginPage'
import AppShell from './layouts/AppShell'

export default function App() {
  const [user, setUser] = useState(null)
  const [page, setPage] = useState('registration')

  if (!user) return <LoginPage onLogin={(u) => setUser(u)} />
  return <AppShell user={user} page={page} onNavigate={setPage} onLogout={() => setUser(null)} />
}
