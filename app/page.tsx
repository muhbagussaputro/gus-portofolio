import type { Metadata } from 'next';
import Link from 'next/link';
import HeroSection from '@/app/(home)/HeroSection';
import AboutSection from '@/app/about/AboutSection';
import PortfolioSection from '@/app/portfolio/PortfolioSection';

const title = 'Muh Bagus Saputro - Full Stack Developer';
const description =
  'Portfolio Muh Bagus Saputro, Full Stack & Mobile Developer: POS, ERP, e-commerce, CRM, dan otomasi berbasis AI.';

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  openGraph: { title, description, images: ['/images/og-image.jpg'] },
};

export default function Home() {
  return (
    <>
      <HeroSection />
      <PortfolioSection />
      <AboutSection />
      <section id="contact" className="wrap scroll-mt-20 pb-20 pt-6">
        <h2 className="section-title">Punya proyek atau peluang kerja sama?</h2>
        <Link href="/contact" className="button button-primary mt-6">Hubungi saya</Link>
      </section>
    </>
  );
}
