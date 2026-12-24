import type { Metadata, Viewport } from 'next';
import './globals.css';
import Script from 'next/script';
import Footer from '@/components/Footer';
import Navbar from '@/components/Navbar';

const GA_ID = process.env.NEXT_PUBLIC_GA_ID || 'G-KT1YECNHQY';

export const metadata: Metadata = {
  metadataBase: new URL('https://muhbagussaputro.my.id/'),
  title: {
    template: '%s | Muh Bagus Saputro - Full Stack Developer',
    default: 'Muh Bagus Saputro - Full Stack Developer',
  },
  description: 'Portfolio Muh Bagus Saputro, seorang Full Stack Developer yang berpengalaman dalam React, Next.js, Laravel, Kotlin dan pengembangan aplikasi modern.',
  keywords: ['developer', 'full stack', 'react', 'next.js', 'laravel', 'portfolio', 'web developer', 'mobile developer'],
  authors: [{ name: 'Muh Bagus Saputro' }],
  openGraph: {
    type: 'website',
    locale: 'id_ID',
    url: 'https://muhbagussaputro.my.id/',
    title: 'Muh Bagus Saputro - Full Stack Developer',
    description: 'Portfolio Muh Bagus Saputro, seorang Full Stack Developer',
    siteName: 'Muh Bagus Saputro',
    images: ['/images/og-image.jpg'],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Muh Bagus Saputro - Full Stack Developer',
    description: 'Portfolio Muh Bagus Saputro, seorang Full Stack Developer',
    images: ['/images/og-image.jpg'],
  },
};

export const viewport: Viewport = {
  themeColor: '#030014',
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id">
      <body className="bg-dark-bg min-h-screen antialiased">
        <Script
          src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`}
          strategy="lazyOnload"
        />
        <Script id="google-analytics" strategy="lazyOnload">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', '${GA_ID}');
          `}
        </Script>
        <Navbar />
        <main className="min-h-screen">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
