import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { AuthProvider } from '@/lib/authContext';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'Sistem Pakar Identifikasi Jenis Kulit Wajah | Certainty Factor',
  description:
    'Aplikasi sistem pakar dermatologi untuk mengidentifikasi 5 jenis kulit wajah (Normal, Berminyak, Kering, Kombinasi, Sensitif) berbasis metode Certainty Factor (CF).',
  keywords: ['sistem pakar', 'jenis kulit wajah', 'certainty factor', 'skincare', 'diagnosa kulit'],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" className="h-full scroll-smooth" suppressHydrationWarning>
      <body
        className={`${inter.className} min-h-full flex flex-col bg-[#faf8f5] text-[#362723] antialiased`}
        suppressHydrationWarning
      >
        <AuthProvider>
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
        </AuthProvider>
      </body>
    </html>
  );
}
