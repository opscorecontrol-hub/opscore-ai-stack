import React from 'react'
import { Link, useLocation } from 'react-router-dom'
import { LayoutDashboard, Bot, Workflow, Database, MessageSquare, Settings, LogOut, Brain } from 'lucide-react'

const navItems = [
  { path: '/', icon: LayoutDashboard, label: 'Dashboard' },
  { path: '/agents', icon: Bot, label: 'AI Agents' },
  { path: '/workflows', icon: Workflow, label: 'Workflows' },
  { path: '/database', icon: Database, label: 'Database' },
  { path: '/bots', icon: MessageSquare, label: 'Bot Gateway' },
  { path: '/settings', icon: Settings, label: 'Settings' },
]

export default function Sidebar({ user, onLogout }) {
  const location = useLocation()

  return (
    <div style={{
      width: 240, background: '#18181b', borderRight: '1px solid #27272a',
      minHeight: '100vh', position: 'fixed', left: 0, top: 0, zIndex: 50
    }}>
      <div style={{ padding: '20px 16px', borderBottom: '1px solid #27272a' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <Brain size={24} color="#6366f1" />
          <span style={{ fontWeight: 700, fontSize: 16, color: '#e4e4e7' }}>OpsCore</span>
        </div>
        <div style={{ fontSize: 12, color: '#a1a1aa', marginTop: 4 }}>{user?.email}</div>
      </div>
      <nav style={{ padding: '12px 8px' }}>
        {navItems.map(({ path, icon: Icon, label }) => (
          <Link key={path} to={path} style={{
            display: 'flex', alignItems: 'center', gap: 10, padding: '10px 12px',
            borderRadius: 6, textDecoration: 'none',
            color: location.pathname === path ? '#e4e4e7' : '#a1a1aa',
            background: location.pathname === path ? '#27272a' : 'transparent',
            marginBottom: 2, fontSize: 14
          }}>
            <Icon size={18} />
            {label}
          </Link>
        ))}
      </nav>
      <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, padding: 12, borderTop: '1px solid #27272a' }}>
        <button onClick={onLogout} style={{
          display: 'flex', alignItems: 'center', gap: 8, background: 'none', border: 'none',
          color: '#a1a1aa', cursor: 'pointer', padding: '8px 12px', width: '100%', borderRadius: 6, fontSize: 14
        }}>
          <LogOut size={18} /> Logout
        </button>
      </div>
    </div>
  )
}
