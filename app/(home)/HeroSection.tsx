import Image from 'next/image';
import Link from 'next/link';
import { Github, Linkedin, Mail } from 'lucide-react';
import { CONTACT, fallbackProfile } from '@/lib/site-data';

const socials = [
  { label: 'GitHub', href: CONTACT.github, icon: Github },
  { label: 'LinkedIn', href: CONTACT.linkedin, icon: Linkedin },
  { label: 'Email', href: `mailto:${CONTACT.email}`, icon: Mail },
];

export default function HeroSection() {
  return (
    <section id="home" className="wrap grid items-center gap-10 pb-16 pt-28 md:grid-cols-[1.4fr_1fr] md:pb-24 md:pt-36">
      <div>
        <h1 className="text-5xl font-bold leading-[1.05] tracking-tight text-white sm:text-6xl lg:text-7xl">
          Muh <span className="gradient-text">Bagus Saputro</span>
        </h1>
        <p className="mt-5 text-xl text-white">{fallbackProfile.headline}</p>
        <p className="mt-3 max-w-xl text-lg leading-relaxed text-slate-300">
          Saya membangun aplikasi web dan mobile: POS, ERP, e-commerce, CRM, sampai otomasi berbasis AI.
        </p>

        <div className="mt-8 flex flex-wrap gap-3">
          <Link href="/portfolio" className="button button-primary">Lihat semua proyek</Link>
          <Link href="/contact" className="button button-outline">Hubungi saya</Link>
        </div>

        <ul className="mt-8 flex gap-2">
          {socials.map(({ label, href, icon: Icon }) => (
            <li key={label}>
              <a
                href={href}
                aria-label={label}
                {...(href.startsWith('http') && { target: '_blank', rel: 'noopener noreferrer' })}
                className="flex h-11 w-11 items-center justify-center rounded-full border border-indigo-400/25 text-slate-200 transition-colors hover:border-indigo-300 hover:text-white"
              >
                <Icon size={20} aria-hidden="true" />
              </a>
            </li>
          ))}
        </ul>
      </div>

      <Image
        src="/images/profil-hero.webp"
        alt="Foto Muh Bagus Saputro"
        width={710}
        height={800}
        preload
        sizes="(max-width: 767px) 260px, 380px"
        className="order-first w-44 rounded-2xl md:order-none md:w-full md:max-w-[380px] md:justify-self-end"
      />
    </section>
  );
}
