import type { Metadata } from 'next';
import { Cormorant_Garamond, Plus_Jakarta_Sans } from 'next/font/google';
import './globals.css';

const sans = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-sans',
});

const serif = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['600', '700'],
  variable: '--font-serif',
});

export const metadata: Metadata = {
  title: 'Jasa Pendirian PT, CV, SBUJK & Konsultan Legalitas | Izin Amanah',
  description:
    'Konsultan legalitas usaha Tangerang & Jabodetabek. Jasa pendirian PT, CV, PT PMA, SBUJK, SBUJPTL, IUJP, ISO, HAKI, PKP, dan Virtual Office. Bayar DP atau setelah berkas jadi.',
  keywords: [
    'jasa pendirian PT',
    'jasa pendirian CV',
    'konsultan legalitas usaha Tangerang',
    'pengurusan SBUJK',
    'pengurusan SBUJPTL',
    'IUJP',
    'pendirian PT PMA',
    'virtual office Jabodetabek',
    'pengurusan PKP',
    'Izin Amanah',
  ],
  robots: { index: true, follow: true },
  icons: {
    icon: 'https://www.izinamanah.com/wp-content/uploads/2022/01/fav-logo-1.png',
  },
  openGraph: {
    type: 'website',
    title: 'Jasa Pendirian PT, CV, SBUJK & Konsultan Legalitas | Izin Amanah',
    description:
      'Pendampingan legalitas usaha lengkap: PT, CV, PMA, SBUJK, ISO, HAKI, PKP & Virtual Office. Harga transparan.',
    url: 'https://www.izinamanah.com/',
    images: ['https://www.izinamanah.com/wp-content/uploads/2022/01/layanan-tentang-kami.jpg'],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id" className={`${sans.variable} ${serif.variable}`}>
      <body>{children}</body>
    </html>
  );
}
