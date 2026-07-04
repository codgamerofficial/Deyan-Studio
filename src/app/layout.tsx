import type { Metadata } from 'next';
import { Space_Grotesk, IBM_Plex_Sans, IBM_Plex_Mono } from 'next/font/google';
import './globals.css';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import CustomCursor from '@/components/CustomCursor';

const spaceGrotesk = Space_Grotesk({
  variable: '--font-display',
  subsets: ['latin'],
  weight: ['500', '600', '700'],
});

const ibmPlexSans = IBM_Plex_Sans({
  variable: '--font-body',
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
});

const ibmPlexMono = IBM_Plex_Mono({
  variable: '--font-mono',
  subsets: ['latin'],
  weight: ['400', '500'],
});

export const metadata: Metadata = {
  title: 'Deyan Studio | Structural & Architectural Consultancy',
  description: 'Deyan Studio is a structural & architectural engineering consultancy, offering advanced RCC & steel design, PMC, and R&D services across India.',
  keywords: 'structural engineering, architecture, PMC, structural stability audit, building design, steel intensive archery academy, Jamshedpur residential complex, IOCL, West Bengal, Bhubaneswar',
  openGraph: {
    title: 'Deyan Studio | Structural & Architectural Consultancy',
    description: 'Award-winning structural engineering, architectural design, project management, and structural R&D consultancy.',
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
    <html lang="en" className={`${spaceGrotesk.variable} ${ibmPlexSans.variable} ${ibmPlexMono.variable} scroll-smooth`}>
      <body className="bg-white text-ink antialiased flex flex-col min-h-screen relative">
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
