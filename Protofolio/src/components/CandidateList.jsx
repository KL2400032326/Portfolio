import React from 'react'

export default function CandidateList({ candidates }) {
  return (
    <div>
      <h4>Candidates</h4>
      <ul style={{ listStyle: 'none', padding: 0 }}>
        {candidates && candidates.length ? (
          candidates.map((c) => (
            <li key={c.id} style={{ padding: '8px 0', borderBottom: '1px solid rgba(255,255,255,0.04)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                  <strong>{c.name}</strong>
                  <div style={{ color: 'var(--muted)', fontSize: '0.9rem' }}>{c.id}</div>
                </div>
                <div style={{ color: 'var(--accent)', fontWeight: 700 }}>{c.votes ?? 0}</div>
              </div>
            </li>
          ))
        ) : (
          <li>No data yet</li>
        )}
      </ul>
    </div>
  )
}
