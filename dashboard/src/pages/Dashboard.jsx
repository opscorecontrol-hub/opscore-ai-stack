import React, { useState, useEffect } from 'react'
import { Bot, Workflow, Database, MessageSquare, Activity, Cpu } from 'lucide-react'
import axios from 'axios'

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000'

export default function Dashboard() {
  const [stats, setStats] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    Promise.all([
      axios.get(`${API_URL}/api/health`).catch(() => null),
      axios.get(`${API_URL}/api/agents`).catch(() => null),
      axios.get(`${API_URL}/api/workflows`).catch(() => null),
    ]).then(([health, agents, workflows]) => {
      setStats({
        healthy: health?.data?.status === 'ok',
        agents: agents?.data?.length || 0,
        workflows: workflows?.data?.length || 0,
        uptime: health?.data?.uptime || 'N/A'
      })
    }).finally(() => setLoading(false))
  }, [])

  if (loading) return <div style={{ color: '#a1a1aa' }}>Loading dashboard...</div>

  const statCards = [
    { label: 'AI Agents', value: stats?.agents || 0, icon: Bot, color: '#6366f1' },
    { label: 'Workflows', value: stats?.workflows || 0, icon: Workflow, color: '#8b5cf6' },
    { label: 'Database', value: 'Supabase', icon: Database, color: '#10b981' },
    { label: 'Bot Gateway', value: 'OpenClaw', icon: MessageSquare, color: '#f59e0b' },
  ]

  return (
    <div>
      <h1 style={{ fontSize: 28, fontWeight: 700, marginBottom: 24, color: '#e4e4e7' }}>OpsCore Dashboard</h1>
      
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 16, marginBottom: 32 }}>
        {statCards.map(({ label, value, icon: Icon, color }) => (
          <div key={label} style={{
            background: '#18181b', border: '1px solid #27272a', borderRadius: 8, padding: 16,
            display: 'flex', alignItems: 'center', gap: 12
          }}>
            <div style={{ background: color + '20', padding: 12, borderRadius: 8 }}>
              <Icon size={24} color={color} />
            </div>
            <div>
              <div style={{ fontSize: 24, fontWeight: 700, color: '#e4e4e7' }}>{value}</div>
              <div style={{ fontSize: 13, color: '#a1a1aa' }}>{label}</div>
            </div>
          </div>
        ))}
      </div>

      <h2 style={{ fontSize: 18, fontWeight: 600, marginBottom: 16, color: '#e4e4e7' }}>Service Status</h2>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: 16 }}>
        {[
          { name: 'Paperclip AI', port: 3100, status: 'running' },
          { name: 'n8n Workflows', port: 5678, status: 'running' },
          { name: 'Supabase API', port: 8000, status: 'running' },
          { name: 'OpenClaw Gateway', port: 18789, status: 'running' },
        ].map(service => (
          <div key={service.name} style={{
            background: '#18181b', border: '1px solid #27272a', borderRadius: 8, padding: 16
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ fontWeight: 600, color: '#e4e4e7' }}>{service.name}</span>
              <span style={{
                background: '#10b98120', color: '#10b981', padding: '2px 8px', borderRadius: 4, fontSize: 11
              }}>{service.status}</span>
            </div>
            <div style={{ fontSize: 12, color: '#a1a1aa', marginTop: 4 }}>Port: {service.port}</div>
          </div>
        ))}
      </div>
    </div>
  )
}
