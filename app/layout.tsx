import type { Metadata } from 'next';
import { Sora, Cormorant_Garamond } from 'next/font/google';
import './globals.css';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import PromoBar from '@/components/PromoBar';

const sora = Sora({ subsets: ['latin-ext'], variable: '--font-sans', weight: ['400', '500', '600', '700'] });
const cormorant = Cormorant_Garamond({ subsets: ['latin-ext'], variable: '--font-serif', weight: ['500', '600', '700'] });

export const metadata: Metadata = {
  title: 'Școala de Beauty - by Gabriel Gheorghiță',
  description: 'Educație premium pentru cosmeticieni.',
  icons: {
    icon: '/logo_v1_scoala_de_beauty.png',
    shortcut: '/logo_v1_scoala_de_beauty.png',
    apple: '/logo_v1_scoala_de_beauty.png',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ro" className="scroll-smooth dark">
      <body className={`${sora.variable} ${cormorant.variable} font-sans antialiased`}>
        <PromoBar />
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
