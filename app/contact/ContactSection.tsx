'use client';

import { useState } from 'react';
import { Mail, MessageCircle } from 'lucide-react';
import { CONTACT } from '@/lib/site-data';

const inputClass =
  'w-full p-3 bg-[#0a0a29]/80 border border-indigo-500/30 rounded-md text-white placeholder:text-white/40 focus:outline-none focus:ring-2 focus:ring-indigo-500/50';

const infoCards = [
  { label: 'Email', value: CONTACT.email, href: `mailto:${CONTACT.email}` },
  { label: 'WhatsApp', value: CONTACT.phoneDisplay, href: `https://wa.me/${CONTACT.phoneIntl}` },
  { label: 'Lokasi', value: CONTACT.location },
];

export default function ContactSection() {
  const [name, setName] = useState('');
  const [message, setMessage] = useState('');

  // Pesan dibuka di WhatsApp atau aplikasi email pengunjung, jadi terkirim
  // langsung dari akun mereka tanpa bergantung pada backend.
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const submitter = (e.nativeEvent as SubmitEvent).submitter as HTMLButtonElement | null;
    const text = `Halo Bagus, saya ${name.trim()}.\n\n${message.trim()}`;

    if (submitter?.value === 'email') {
      const subject = encodeURIComponent(`Pesan dari ${name.trim()} lewat portfolio`);
      window.location.href = `mailto:${CONTACT.email}?subject=${subject}&body=${encodeURIComponent(text)}`;
      return;
    }

    window.open(
      `https://wa.me/${CONTACT.phoneIntl}?text=${encodeURIComponent(text)}`,
      '_blank',
      'noopener,noreferrer'
    );
  };

  return (
    <section id="contact" className="wrap pb-20 pt-28 md:pt-32">
      <div className="grid grid-cols-1 gap-12 lg:grid-cols-2">
        <div>
          <h1 className="page-title">Mari terhubung</h1>
          <p className="mb-8 mt-4 text-lg leading-relaxed text-slate-300">
            Punya proyek, peluang kerja sama, atau pertanyaan? Hubungi saya lewat kanal yang paling nyaman untuk Anda.
          </p>

          <div className="grid grid-cols-1 gap-4 mb-8">
            {infoCards.map(({ label, value, href }) => (
              <div key={label} className="p-4 rounded-lg bg-[#0a0a29]/80 border border-indigo-500/20">
                <p className="text-indigo-300 font-medium mb-1">{label}</p>
                {href ? (
                  <a href={href} className="text-white/80 hover:text-white break-words">{value}</a>
                ) : (
                  <p className="text-white/80">{value}</p>
                )}
              </div>
            ))}
          </div>
        </div>

        <div>
          <form onSubmit={handleSubmit} className="bg-[#0a0a29]/60 p-6 md:p-8 rounded-xl border border-indigo-500/20">
            <label htmlFor="contact-name" className="block text-white mb-2 text-sm">Nama</label>
            <input
              id="contact-name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              autoComplete="name"
              placeholder="Masukkan nama Anda"
              className={`${inputClass} mb-6`}
            />

            <label htmlFor="contact-message" className="block text-white mb-2 text-sm">Pesan</label>
            <textarea
              id="contact-message"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              required
              rows={5}
              placeholder="Ceritakan kebutuhan Anda..."
              className={`${inputClass} resize-none mb-6`}
            />

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <button
                type="submit"
                value="whatsapp"
                className="button button-primary"
              >
                <MessageCircle size={18} /> Lanjut ke WhatsApp
              </button>
              <button
                type="submit"
                value="email"
                className="button button-outline"
              >
                <Mail size={18} /> Lanjut ke Email
              </button>
            </div>
            <p className="mt-4 text-sm text-white/60">
              Pesan akan terbuka di aplikasi Anda. Tekan kirim di sana untuk mengirimnya.
            </p>
          </form>
        </div>
      </div>
    </section>
  );
}
