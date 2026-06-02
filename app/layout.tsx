import type { Metadata } from 'next';
import { Playfair_Display, Inter } from 'next/font/google';
import './globals.css';

const playfair = Playfair_Display({ subsets: ['latin'], variable: '--font-heading', display: 'swap' });
const inter = Inter({ subsets: ['latin'], variable: '--font-body', display: 'swap' });

export const metadata: Metadata = {
  title: '3rdDavids Photography',
  description: 'Portraits, weddings, and family sessions — Dallas, TX',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${playfair.variable} ${inter.variable}`}>
      <body className="antialiased" style={{ fontFamily: 'var(--font-body), sans-serif', margin: 0, background: '#f5ede0', color: '#2d1f0e' }}>{children}</body>
    </html>
  );
}
