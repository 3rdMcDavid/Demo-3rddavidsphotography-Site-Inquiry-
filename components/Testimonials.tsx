'use client';
import { motion } from 'framer-motion';

const TESTIMONIALS = [
  { quote: "She made our whole family feel so comfortable. The photos are beyond anything we expected — we couldn't stop crying when the gallery came in.", name: 'The Martinez Family', session: 'Family Session' },
  { quote: "We booked Sarah for our wedding and it was the best decision we made. She disappeared into the background and captured moments we didn't even know were happening.", name: 'Jessica & Aaron', session: 'Wedding' },
  { quote: "Best decision I made for my senior portraits. She just gets it. I felt like myself the whole time, and the photos actually look like me.", name: 'Maya T.', session: 'Portrait Session' },
];

export default function Testimonials() {
  return (
    <section style={{ padding: '7rem 1.5rem', background: 'var(--color-warm-bg-alt)' }}>
      <div style={{ maxWidth: '64rem', margin: '0 auto' }}>
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-60px' }} transition={{ duration: 0.7 }} style={{ textAlign: 'center', marginBottom: '4rem' }}>
          <p style={{ color: 'var(--color-accent)', fontSize: '0.7rem', letterSpacing: '0.3em', textTransform: 'uppercase', marginBottom: '0.75rem' }}>Kind Words</p>
          <h2 className="font-heading" style={{ fontSize: 'clamp(2rem,4vw,3rem)', color: 'var(--color-text)', margin: 0 }}>What Clients Say</h2>
        </motion.div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '2rem' }}>
          {TESTIMONIALS.map((t, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-40px' }} transition={{ duration: 0.7, delay: i * 0.1 }} style={{ background: 'white', padding: '2rem' }}>
              <p className="font-heading" style={{ color: 'var(--color-accent)', fontSize: '2rem', lineHeight: 1, marginBottom: '1rem' }}>&ldquo;</p>
              <p style={{ color: 'var(--color-muted)', lineHeight: 1.7, marginBottom: '1.5rem', fontSize: '0.9rem' }}>{t.quote}</p>
              <div style={{ width: '1.5rem', height: '1px', background: 'rgba(160,120,80,0.4)', marginBottom: '1rem' }} />
              <p style={{ color: 'var(--color-text)', fontWeight: 600, fontSize: '0.875rem' }}>{t.name}</p>
              <p style={{ color: 'var(--color-accent)', fontSize: '0.7rem', letterSpacing: '0.1em', textTransform: 'uppercase', marginTop: '0.25rem' }}>{t.session}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
