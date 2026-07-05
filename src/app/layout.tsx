import type { Metadata } from 'next';
import { Cormorant_Garamond, Plus_Jakarta_Sans, IBM_Plex_Mono } from 'next/font/google';
import './globals.css';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import CustomCursor from '@/components/CustomCursor';

const cormorant = Cormorant_Garamond({
  variable: '--font-display',
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  style: ['normal', 'italic'],
});

const plusJakarta = Plus_Jakarta_Sans({
  variable: '--font-body',
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
});

const ibmPlexMono = IBM_Plex_Mono({
  variable: '--font-mono',
  subsets: ['latin'],
  weight: ['400', '500'],
});

export const metadata: Metadata = {
  title: 'Deyan Studio | Interior Architecture & Structural Consultancy',
  description: 'Deyan Studio is a premium interior design and structural architecture consultancy, engineering spaces for the long span with luxury aesthetics.',
  keywords: 'interior design, structural engineering, architecture, luxury interior designer, modular kitchen, commercial workspace design, West Bengal, Bhubaneswar',
  openGraph: {
    title: 'Deyan Studio | Interior Architecture & Structural Engineering',
    description: 'Award-winning interior architecture and structural engineering consultancy.',
    type: 'website',
    locale: 'en_IN',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${cormorant.variable} ${plusJakarta.variable} ${ibmPlexMono.variable} scroll-smooth`}>
      <body className="bg-background text-foreground antialiased flex flex-col min-h-screen relative transition-colors duration-500">
        <CustomCursor />
        <Navbar />
        <main className="flex-grow pt-20">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
