import { db } from '@/lib/db';
import AdminTable from '@/components/AdminTable';

export const dynamic = 'force-dynamic';

export default function AdminPage() {
  const inquiries = db.getAllInquiries();
  const newCount = inquiries.filter(i => i.status === 'new').length;
  return (
    <div style={{ minHeight: '100vh', background: '#020617', color: '#f1f5f9', padding: '2rem' }}>
      <div style={{ maxWidth: '72rem', margin: '0 auto' }}>
        <div style={{ marginBottom: '2rem' }}>
          <p style={{ color: '#64748b', fontSize: '0.7rem', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: '0.25rem' }}>3rdDavids Photography</p>
          <h1 style={{ fontSize: '1.5rem', fontWeight: 700, color: '#f1f5f9', margin: '0 0 0.25rem' }}>Inquiry Dashboard</h1>
          <p style={{ color: '#64748b', fontSize: '0.875rem', margin: 0 }}>{newCount} new · {inquiries.length} total</p>
        </div>
        <div style={{ background: '#0f172a', borderRadius: '0.75rem', padding: '1.5rem' }}>
          <AdminTable initialInquiries={inquiries} />
        </div>
        <p style={{ color: '#1e293b', fontSize: '0.75rem', textAlign: 'center', marginTop: '2rem' }}>
          Refresh the page to load new submissions · <a href="/" style={{ color: '#334155', textDecoration: 'underline' }}>View public site</a>
        </p>
      </div>
    </div>
  );
}
