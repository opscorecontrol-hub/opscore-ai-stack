import React from 'react'
export default function Workflows() {
  return (
    <div>
      <h1 style={{ fontSize: 28, fontWeight: 700, marginBottom: 24, color: '#e4e4e7' }}>Workflows</h1>
      <div style={{ background: '#18181b', border: '1px solid #27272a', borderRadius: 8, padding: 24 }}>
        <p style={{ color: '#a1a1aa' }}>n8n workflow automation. Create and manage automated workflows for email, CRM, and webhooks.</p>
        <div style={{ marginTop: 16, padding: 16, background: '#0a0a0f', borderRadius: 6, border: '1px solid #27272a' }}>
          <p style={{ color: '#8b5cf6', fontSize: 14 }}>n8n API: <code>http://localhost:5678</code></p>
        </div>
      </div>
    </div>
  )
}
