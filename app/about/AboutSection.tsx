import Link from 'next/link';
import SkillCards from '@/components/SkillCards';
import { fallbackProfile } from '@/lib/site-data';

// Ringkasan "Tentang" di beranda. Riwayat lengkap ada di /about.
export default function AboutSection() {
  return (
    <section id="about" className="wrap scroll-mt-20 py-14 md:py-20">
      <h2 className="section-title">Tentang saya</h2>
      <p className="mb-10 mt-4 max-w-3xl text-lg leading-relaxed text-slate-300">{fallbackProfile.summary}</p>
      <SkillCards />
      <Link href="/about" className="button button-outline mt-10">Pendidikan dan pengalaman</Link>
    </section>
  );
}
