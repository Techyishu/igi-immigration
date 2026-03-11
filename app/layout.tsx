import type { Metadata } from 'next';
import { Outfit, DM_Sans } from 'next/font/google';
import './globals.css';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

const outfit = Outfit({
  subsets: ['latin'],
  variable: '--font-outfit',
  weight: ['400', '500', '600', '700', '800'],
  display: 'swap',
});

const dmSans = DM_Sans({
  subsets: ['latin'],
  variable: '--font-dm-sans',
  weight: ['400', '500', '600'],
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'IGI Immigration | IELTS, PTE Coaching & Visa Consultancy in Kurukshetra',
  description:
    'Expert IELTS, PTE Coaching & Immigration Consultancy in Kurukshetra. 95% success rate, 500+ students placed, 10+ countries. Book your free counselling session today.',
  keywords: 'IELTS coaching Kurukshetra, PTE coaching, immigration consultancy, visa services, IGI Immigration',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${outfit.variable} ${dmSans.variable}`}>
      <body className="antialiased font-body">
        <Navbar />
        <main className="pt-16">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
