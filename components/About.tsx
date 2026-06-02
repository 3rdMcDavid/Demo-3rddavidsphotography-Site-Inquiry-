'use client';
import { motion } from 'framer-motion';
import Image from 'next/image';

export default function About() {
  return (
    <section style={{ padding: '7rem 1.5rem', background: 'var(--color-warm-bg)' }}>
      <div style={{ maxWidth: '64rem', margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '4rem', alignItems: 'center' }}>
        <motion.div initial={{ opacity: 0, x: -40 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, margin: '-80px' }} transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }} style={{ overflow: 'hidden' }}>
          <Image src="https://images.unsplash.com/photo-1554048612-b6a482bc67e5?w=800&q=80" alt="Photographer Sarah" width={600} height={750} style={{ width: '100%', height: 'auto', objectFit: 'cover', display: 'block' }} />
        </motion.div>
        <motion.div initial={{ opacity: 0, x: 40 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, margin: '-80px' }} transition={{ duration: 0.8, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}>
          <p style={{ color: 'var(--color-accent)', fontSize: '0.7rem', letterSpacing: '0.3em', textTransform: 'uppercase', marginBottom: '1rem' }}>About</p>
          <h2 className="font-heading" style={{ fontSize: 'clamp(1.75rem,3vw,2.5rem)', color: 'var(--color-text)', lineHeight: 1.2, marginBottom: '1.5rem' }}>Hi, I&apos;m Sarah.</h2>
          <div style={{ width: '2.5rem', height: '1px', background: 'var(--color-accent)', marginBottom: '2rem' }} />
          <p style={{ color: 'var(--color-muted)', lineHeight: 1.8, marginBottom: '1.25rem', fontSize: '0.95rem' }}>I&apos;m a portrait and wedding photographer based in Dallas. I believe the best photos happen when people forget a camera is there — when a family is just being a family, when a couple is lost in each other.</p>
          <p style={{ color: 'var(--color-muted)', lineHeight: 1.8, marginBottom: '2rem', fontSize: '0.95rem' }}>Whether it&apos;s a Sunday afternoon in the park or the biggest day of your life, I&apos;m here to make it feel natural, unhurried, and entirely yours.</p>
          <a href="#inquire" style={{ color: 'var(--color-accent)', fontSize: '0.8rem', letterSpacing: '0.15em', textTransform: 'uppercase', borderBottom: '1px solid var(--color-accent)', paddingBottom: '2px', textDecoration: 'none' }}>Let&apos;s work together →</a>
        </motion.div>
      </div>
    </section>
  );
}
