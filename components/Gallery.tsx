'use client';
import { motion } from 'framer-motion';
import Image from 'next/image';

const PHOTOS = [
  { src: 'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=600&q=80', alt: 'Portrait session', h: 480 },
  { src: 'https://images.unsplash.com/photo-1511895426328-dc8714191011?w=600&q=80', alt: 'Family outdoor', h: 380 },
  { src: 'https://images.unsplash.com/photo-1519225421980-715cb0215aed?w=600&q=80', alt: 'Wedding ceremony', h: 420 },
  { src: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=600&q=80', alt: 'Close-up portrait', h: 500 },
  { src: 'https://images.unsplash.com/photo-1504703395950-b89145a5425b?w=600&q=80', alt: 'Outdoor portrait', h: 360 },
  { src: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=600&q=80', alt: 'Portrait in nature', h: 460 },
  { src: 'https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?w=600&q=80', alt: 'Couple session', h: 380 },
  { src: 'https://images.unsplash.com/photo-1529333166437-7750a6dd5a70?w=600&q=80', alt: 'Family with kids', h: 400 },
  { src: 'https://images.unsplash.com/photo-1474552226712-ac0f0961a954?w=600&q=80', alt: 'Wedding portrait', h: 440 },
];

export default function Gallery() {
  return (
    <section style={{ padding: '7rem 1.5rem', background: 'white' }}>
      <div style={{ maxWidth: '72rem', margin: '0 auto' }}>
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-60px' }} transition={{ duration: 0.7 }} style={{ textAlign: 'center', marginBottom: '4rem' }}>
          <p style={{ color: 'var(--color-accent)', fontSize: '0.7rem', letterSpacing: '0.3em', textTransform: 'uppercase', marginBottom: '0.75rem' }}>Portfolio</p>
          <h2 className="font-heading" style={{ fontSize: 'clamp(2rem,4vw,3rem)', color: 'var(--color-text)', margin: 0 }}>The Work</h2>
        </motion.div>
        <div style={{ columns: '2 200px', gap: '1rem' }}>
          {PHOTOS.map((photo, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-30px' }} transition={{ duration: 0.6, delay: (i % 3) * 0.1 }} style={{ marginBottom: '1rem', breakInside: 'avoid', overflow: 'hidden' }}>
              <Image src={photo.src} alt={photo.alt} width={600} height={photo.h} style={{ width: '100%', height: 'auto', objectFit: 'cover', display: 'block', transition: 'transform 0.7s' }} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
