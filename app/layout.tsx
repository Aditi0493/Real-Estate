import { Inter } from 'next/font/google';
import './globals.css';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { ReactNode } from 'react';

const inter = Inter({ subsets: ['latin'] });

export const metadata = {
  title: 'Kanti Real Estate Solutions - Your Trusted Real Estate Partner',
  description:
    'Find your dream property with confidence. Trusted Real Estate Partner in Residential, Commercial, and Agricultural Properties.',
  keywords: 'real estate, property, residential plots, commercial spaces, agricultural land, apartments',
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <Navbar />
        <main className="min-h-screen">{children}</main>
        <Footer />
      </body>
    </html>
  );
}

