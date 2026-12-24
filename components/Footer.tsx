import { CONTACT } from '@/lib/site-data';

const links = [
  { label: CONTACT.email, href: `mailto:${CONTACT.email}` },
  { label: `WhatsApp ${CONTACT.phoneDisplay}`, href: `https://wa.me/${CONTACT.phoneIntl}` },
  { label: 'GitHub', href: CONTACT.github },
  { label: 'LinkedIn', href: CONTACT.linkedin },
];

export default function Footer() {
  return (
    <footer className="border-t border-indigo-400/15">
      <div className="wrap flex flex-col gap-6 py-10 md:flex-row md:items-center md:justify-between">
        <ul className="flex flex-col gap-x-6 gap-y-1 sm:flex-row sm:flex-wrap">
          {links.map(({ label, href }) => (
            <li key={href}>
              <a href={href} className="inline-block py-1.5 text-slate-200 hover:text-white">{label}</a>
            </li>
          ))}
        </ul>
        <p className="text-sm text-slate-400">© {new Date().getFullYear()} {CONTACT.name}</p>
      </div>
    </footer>
  );
}
