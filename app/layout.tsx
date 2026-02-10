import type { Metadata } from 'next';
import { Inter, Playfair_Display } from 'next/font/google';
import './globals.css';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import PromoBar from '@/components/PromoBar';

const inter = Inter({ subsets: ['latin-ext'], variable: '--font-sans' });
const playfair = Playfair_Display({ subsets: ['latin-ext'], variable: '--font-serif' });

export const metadata: Metadata = {
  title: 'Școala de Beauty - by Gabriel Gheorghiță',
  description: 'Educație premium pentru cosmeticieni.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ro" className="scroll-smooth dark">
      <body className={`${inter.variable} ${playfair.variable} font-sans antialiased`}>
        <PromoBar />
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
