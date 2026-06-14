import React from 'react'
export default function Settings({ user }) {
  return (
    <div>
      <h1 style={{ fontSize: 28, fontWeight: 700, marginBottom: 24, color: '#e4e4e7' }}>Settings</h1>
      <div style={{ background: '#18181b', border: '1px solid #27272a', borderRadius: 8, padding: 24 }}>
        <div style={{ fontSize: 14, lineHeight: 2, color: '#e4e4e7' }}>
          <div><span style={{ color: '#a1a1aa' }}>Email:</span> {user?.email}</div>
          <div><span style={{ color: '#a1a1aa' }}>Role:</span> {user?.role || 'admin'}</div>
        </div>
      </div>
    </div>
  )
}
