import Hero from '@/components/Hero';
import Gallery from '@/components/Gallery';
import About from '@/components/About';
import Packages from '@/components/Packages';
import Testimonials from '@/components/Testimonials';
import InquiryForm from '@/components/InquiryForm';

export default function Home() {
  return (
    <main>
      <Hero />
      <Gallery />
      <About />
      <Packages />
      <Testimonials />
      <InquiryForm />
      <footer style={{ background: 'var(--color-text)', color: 'rgba(255,255,255,0.4)', padding: '2rem 1.5rem', textAlign: 'center', fontSize: '0.7rem', letterSpacing: '0.1em', textTransform: 'uppercase' }}>
        © 2026 3rdDavids Photography · Dallas, TX
      </footer>
    </main>
  );
}
