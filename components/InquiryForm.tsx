'use client';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const inputStyle: React.CSSProperties = { width: '100%', background: 'white', border: '1px solid rgba(160,120,80,0.25)', color: 'var(--color-text)', padding: '0.75rem 1rem', fontSize: '0.875rem', outline: 'none', fontFamily: 'inherit', boxSizing: 'border-box', transition: 'border-color 0.2s' };
const labelStyle: React.CSSProperties = { display: 'block', color: 'var(--color-accent)', fontSize: '0.7rem', letterSpacing: '0.15em', textTransform: 'uppercase', marginBottom: '0.5rem' };

const fieldVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: (i: number) => ({ opacity: 1, y: 0, transition: { duration: 0.5, delay: i * 0.07 } }),
};

export default function InquiryForm() {
  const [form, setForm] = useState({ name: '', phone: '', email: '', event_type: '', event_date: '', how_they_heard: '' });
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  const set = (key: string) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => setForm(f => ({ ...f, [key]: e.target.value }));

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitting(true);
    setError('');
    try {
      const res = await fetch('/api/inquiries', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(form) });
      if (!res.ok) throw new Error('failed');
      setSubmitted(true);
    } catch {
      setError('Something went wrong. Please try again.');
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section id="inquire" style={{ padding: '7rem 1.5rem', background: 'white' }}>
      <div style={{ maxWidth: '36rem', margin: '0 auto' }}>
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-60px' }} transition={{ duration: 0.7 }} style={{ textAlign: 'center', marginBottom: '3.5rem' }}>
          <p style={{ color: 'var(--color-accent)', fontSize: '0.7rem', letterSpacing: '0.3em', textTransform: 'uppercase', marginBottom: '0.75rem' }}>Let&apos;s Connect</p>
          <h2 className="font-heading" style={{ fontSize: 'clamp(2rem,4vw,3rem)', color: 'var(--color-text)', marginBottom: '1rem' }}>Book a Session</h2>
          <p style={{ color: 'var(--color-muted)', fontSize: '0.9rem' }}>Fill out the form below and you&apos;ll hear from me within 24 hours.</p>
        </motion.div>
        <AnimatePresence mode="wait">
          {submitted ? (
            <motion.div key="success" initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.5 }} style={{ textAlign: 'center', padding: '4rem 2rem', background: 'var(--color-warm-bg)' }}>
              <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: 'spring', delay: 0.1 }} style={{ width: '3.5rem', height: '3.5rem', borderRadius: '50%', background: 'var(--color-accent)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1.5rem' }}>
                <span style={{ color: 'white', fontSize: '1.5rem' }}>✓</span>
              </motion.div>
              <h3 className="font-heading" style={{ fontSize: '1.5rem', color: 'var(--color-text)', marginBottom: '0.75rem' }}>You&apos;re all set, {form.name.split(' ')[0]}.</h3>
              <p style={{ color: 'var(--color-muted)', fontSize: '0.9rem', lineHeight: 1.6 }}>Check your phone — I just sent you a confirmation text.<br />I&apos;ll be in touch within 24 hours.</p>
            </motion.div>
          ) : (
            <motion.form key="form" onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
              {[
                { field: 'name', label: 'Your Name', type: 'text', placeholder: 'Full name', i: 0 },
                { field: 'phone', label: 'Phone Number', type: 'tel', placeholder: '+1 (555) 000-0000', i: 1 },
                { field: 'email', label: 'Email Address', type: 'email', placeholder: 'you@email.com', i: 2 },
              ].map(({ field, label, type, placeholder, i }) => (
                <motion.div key={field} custom={i} variants={fieldVariants} initial="hidden" whileInView="visible" viewport={{ once: true }}>
                  <label style={labelStyle}>{label}</label>
                  <input type={type} placeholder={placeholder} value={(form as Record<string, string>)[field]} onChange={set(field)} required style={inputStyle} />
                </motion.div>
              ))}
              <motion.div custom={3} variants={fieldVariants} initial="hidden" whileInView="visible" viewport={{ once: true }}>
                <label style={labelStyle}>Session Type</label>
                <select value={form.event_type} onChange={set('event_type')} required style={inputStyle}>
                  <option value="">Select a session type</option>
                  {['Portrait', 'Family', 'Wedding', 'Newborn'].map(t => <option key={t} value={t}>{t}</option>)}
                </select>
              </motion.div>
              <motion.div custom={4} variants={fieldVariants} initial="hidden" whileInView="visible" viewport={{ once: true }}>
                <label style={labelStyle}>Ideal Date</label>
                <input type="date" value={form.event_date} onChange={set('event_date')} required style={inputStyle} />
              </motion.div>
              <motion.div custom={5} variants={fieldVariants} initial="hidden" whileInView="visible" viewport={{ once: true }}>
                <label style={labelStyle}>How Did You Find Me?</label>
                <select value={form.how_they_heard} onChange={set('how_they_heard')} required style={inputStyle}>
                  <option value="">Select one</option>
                  {['Google', 'Instagram', 'Referral', 'Other'].map(h => <option key={h} value={h}>{h}</option>)}
                </select>
              </motion.div>
              {error && <p style={{ color: '#ef4444', fontSize: '0.875rem', textAlign: 'center' }}>{error}</p>}
              <motion.div custom={6} variants={fieldVariants} initial="hidden" whileInView="visible" viewport={{ once: true }}>
                <motion.button type="submit" disabled={submitting} whileHover={{ scale: submitting ? 1 : 1.01 }} whileTap={{ scale: 0.99 }} style={{ width: '100%', background: 'var(--color-text)', color: 'white', fontSize: '0.75rem', letterSpacing: '0.2em', textTransform: 'uppercase', padding: '1rem', border: 'none', cursor: submitting ? 'not-allowed' : 'pointer', opacity: submitting ? 0.6 : 1, fontFamily: 'inherit', transition: 'background 0.3s' }}>
                  {submitting ? 'Sending…' : 'Send My Inquiry'}
                </motion.button>
              </motion.div>
            </motion.form>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
