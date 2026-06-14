import React from 'react'
export default function Bots() {
  return (
    <div>
      <h1 style={{ fontSize: 28, fontWeight: 700, marginBottom: 24, color: '#e4e4e7' }}>Bot Gateway</h1>
      <div style={{ background: '#18181b', border: '1px solid #27272a', borderRadius: 8, padding: 24 }}>
        <p style={{ color: '#a1a1aa' }}>OpenClaw bot gateway. Manage Telegram and WhatsApp bots.</p>
        <div style={{ marginTop: 16, padding: 16, background: '#0a0a0f', borderRadius: 6, border: '1px solid #27272a' }}>
          <p style={{ color: '#f59e0b', fontSize: 14 }}>OpenClaw Gateway: <code>http://localhost:18789</code></p>
        </div>
      </div>
    </div>
  )
}
