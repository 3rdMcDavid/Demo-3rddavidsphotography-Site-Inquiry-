'use client';
import { useState } from 'react';
import type { Inquiry } from '@/lib/types';

export default function AdminTable({ initialInquiries }: { initialInquiries: Inquiry[] }) {
  const [inquiries, setInquiries] = useState(initialInquiries);

  async function markContacted(id: number) {
    await fetch(`/api/inquiries/${id}`, { method: 'PATCH' });
    setInquiries(prev => prev.map(inq => inq.id === id ? { ...inq, status: 'contacted' as const } : inq));
  }

  return (
    <div style={{ overflowX: 'auto' }}>
      <table style={{ width: '100%', fontSize: '0.875rem', borderCollapse: 'collapse' }}>
        <thead>
          <tr style={{ borderBottom: '1px solid #334155' }}>
            {['Name', 'Event', 'Date', 'Source', 'Submitted', 'Status', ''].map(h => (
              <th key={h} style={{ textAlign: 'left', color: '#94a3b8', fontSize: '0.7rem', textTransform: 'uppercase', letterSpacing: '0.08em', paddingBottom: '0.75rem', paddingRight: '1rem', fontWeight: 500 }}>{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {inquiries.map(inq => (
            <tr key={inq.id} style={{ borderBottom: '1px solid #1e293b' }}>
              <td style={{ padding: '1rem 1rem 1rem 0' }}>
                <p style={{ color: '#f1f5f9', fontWeight: 600, margin: 0 }}>{inq.name}</p>
                <p style={{ color: '#64748b', fontSize: '0.75rem', margin: '2px 0 0' }}>{inq.phone}</p>
              </td>
              <td style={{ padding: '1rem 1rem 1rem 0', color: '#cbd5e1' }}>{inq.event_type}</td>
              <td style={{ padding: '1rem 1rem 1rem 0', color: '#cbd5e1' }}>{inq.event_date}</td>
              <td style={{ padding: '1rem 1rem 1rem 0', color: '#cbd5e1' }}>{inq.how_they_heard}</td>
              <td style={{ padding: '1rem 1rem 1rem 0', color: '#64748b', fontSize: '0.75rem' }}>
                {new Date(inq.created_at).toLocaleDateString('en-US', { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' })}
              </td>
              <td style={{ padding: '1rem 1rem 1rem 0' }}>
                <span style={{ fontSize: '0.75rem', padding: '0.25rem 0.625rem', borderRadius: '9999px', fontWeight: 500, background: inq.status === 'new' ? 'rgba(251,191,36,0.15)' : 'rgba(74,222,128,0.15)', color: inq.status === 'new' ? '#fbbf24' : '#4ade80' }}>
                  {inq.status === 'new' ? 'New' : 'Contacted'}
                </span>
              </td>
              <td style={{ padding: '1rem 0' }}>
                {inq.status === 'new' && (
                  <button onClick={() => markContacted(inq.id)} style={{ fontSize: '0.75rem', color: '#94a3b8', border: '1px solid #334155', borderRadius: '4px', padding: '0.375rem 0.75rem', background: 'transparent', cursor: 'pointer', whiteSpace: 'nowrap', fontFamily: 'inherit' }}>
                    Mark Contacted
                  </button>
                )}
              </td>
            </tr>
          ))}
          {inquiries.length === 0 && (
            <tr><td colSpan={7} style={{ textAlign: 'center', padding: '3rem', color: '#64748b', fontSize: '0.875rem' }}>No inquiries yet.</td></tr>
          )}
        </tbody>
      </table>
    </div>
  );
}
