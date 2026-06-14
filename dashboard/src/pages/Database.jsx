import React from 'react'
export default function Database() {
  return (
    <div>
      <h1 style={{ fontSize: 28, fontWeight: 700, marginBottom: 24, color: '#e4e4e7' }}>Database</h1>
      <div style={{ background: '#18181b', border: '1px solid #27272a', borderRadius: 8, padding: 24 }}>
        <p style={{ color: '#a1a1aa' }}>Supabase self-hosted database. Manage tables, auth, and storage.</p>
        <div style={{ marginTop: 16, padding: 16, background: '#0a0a0f', borderRadius: 6, border: '1px solid #27272a' }}>
          <p style={{ color: '#10b981', fontSize: 14 }}>Supabase API: <code>http://localhost:8000</code></p>
        </div>
      </div>
    </div>
  )
}
