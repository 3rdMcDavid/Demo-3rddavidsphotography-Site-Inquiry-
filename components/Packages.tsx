'use client';
import { motion } from 'framer-motion';

const PACKAGES = [
  { name: 'Portrait Session', price: '$250', inclusions: ['1 hour · 1 location', '30 fully edited photos', 'Online gallery delivery', 'Print release included'], turnaround: '7 days', cta: 'Book Portrait', featured: false },
  { name: 'Family Session', price: '$375', inclusions: ['90 minutes · outdoor location', '50 fully edited photos', 'Online gallery delivery', 'Up to 8 family members'], turnaround: '7 days', cta: 'Book Family', featured: true },
  { name: 'Wedding', price: '$1,800', inclusions: ['Full day coverage', '2 photographers', '400+ edited photos', 'Engagement session included'], turnaround: '3 weeks', cta: 'Book Wedding', featured: false },
];

export default function Packages() {
  return (
    <section style={{ padding: '7rem 1.5rem', background: 'white' }}>
      <div style={{ maxWidth: '64rem', margin: '0 auto' }}>
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-60px' }} transition={{ duration: 0.7 }} style={{ textAlign: 'center', marginBottom: '4rem' }}>
          <p style={{ color: 'var(--color-accent)', fontSize: '0.7rem', letterSpacing: '0.3em', textTransform: 'uppercase', marginBottom: '0.75rem' }}>Investment</p>
          <h2 className="font-heading" style={{ fontSize: 'clamp(2rem,4vw,3rem)', color: 'var(--color-text)', margin: 0 }}>Sessions &amp; Packages</h2>
        </motion.div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1.5rem' }}>
          {PACKAGES.map((pkg, i) => (
            <motion.div key={pkg.name} initial={{ opacity: 0, y: 32 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-40px' }} transition={{ duration: 0.6, delay: i * 0.12 }} style={{ padding: '2rem', display: 'flex', flexDirection: 'column', background: pkg.featured ? 'var(--color-text)' : 'var(--color-warm-bg)', color: pkg.featured ? 'white' : 'var(--color-text)' }}>
              <p style={{ fontSize: '0.7rem', letterSpacing: '0.2em', textTransform: 'uppercase', marginBottom: '0.5rem', color: pkg.featured ? '#fde68a' : 'var(--color-accent)' }}>{pkg.name}</p>
              <p className="font-heading" style={{ fontSize: '2.5rem', marginBottom: '0.25rem', color: pkg.featured ? 'white' : 'var(--color-text)' }}>{pkg.price}</p>
              <p style={{ fontSize: '0.75rem', marginBottom: '1.5rem', color: pkg.featured ? 'rgba(255,255,255,0.5)' : 'var(--color-muted)' }}>{pkg.turnaround} delivery</p>
              <div style={{ width: '2rem', height: '1px', marginBottom: '1.5rem', background: pkg.featured ? 'rgba(253,230,138,0.3)' : 'rgba(160,120,80,0.3)' }} />
              <ul style={{ listStyle: 'none', padding: 0, margin: '0 0 2rem 0', flex: 1 }}>
                {pkg.inclusions.map(item => (
                  <li key={item} style={{ fontSize: '0.875rem', display: 'flex', gap: '0.5rem', marginBottom: '0.625rem', color: pkg.featured ? 'rgba(255,255,255,0.8)' : 'var(--color-muted)' }}>
                    <span style={{ color: pkg.featured ? '#fde68a' : 'var(--color-accent)' }}>—</span>{item}
                  </li>
                ))}
              </ul>
              <a href="#inquire" style={{ textAlign: 'center', fontSize: '0.75rem', letterSpacing: '0.2em', textTransform: 'uppercase', padding: '0.75rem', border: `1px solid ${pkg.featured ? 'rgba(255,255,255,0.4)' : 'var(--color-accent)'}`, color: pkg.featured ? 'white' : 'var(--color-accent)', textDecoration: 'none', display: 'block', transition: 'all 0.2s' }}>{pkg.cta}</a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
