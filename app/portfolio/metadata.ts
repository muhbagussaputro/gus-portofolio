import { Metadata } from 'next';

const description = 'Daftar proyek Muh Bagus Saputro: e-commerce, POS, fintech, CRM, AI, messaging, edukasi, website, dan game.';

export const metadata: Metadata = {
  title: 'Portfolio',
  description,
  openGraph: { title: 'Portfolio', description, type: 'website', locale: 'id_ID', images: ['/images/og-image.jpg'] },
};
