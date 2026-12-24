import Link from 'next/link';

const items = [
  { name: 'Portfolio', href: '/portfolio' },
  { name: 'Tentang', href: '/about' },
  { name: 'Kontak', href: '/contact' },
];

export default function Navbar() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-indigo-400/15 bg-dark-bg/95">
      <nav aria-label="Navigasi utama" className="wrap flex h-16 items-center justify-between gap-4">
        <Link href="/" className="py-2 text-lg font-bold text-white">
          Bagus<span className="hidden sm:inline"> Saputro</span>
        </Link>
        <ul className="flex gap-1 sm:gap-4">
          {items.map(({ name, href }) => (
            <li key={href}>
              <Link href={href} className="block px-2 py-2.5 text-slate-200 transition-colors hover:text-white">
                {name}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
