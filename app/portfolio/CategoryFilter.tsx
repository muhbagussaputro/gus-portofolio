'use client';

import { useEffect, useState, type ReactNode } from 'react';

interface Group {
  id: string;
  label: string;
  count: number;
  content: ReactNode;
}

const ALL = 'semua';

// Semua proyek sudah ada di HTML; filter hanya menyembunyikan grup lain.
export default function CategoryFilter({ groups }: { groups: Group[] }) {
  const [selected, setSelected] = useState(ALL);

  useEffect(() => {
    const syncFromHash = () => {
      const id = window.location.hash.slice(1);
      setSelected(groups.some((group) => group.id === id) ? id : ALL);
    };
    syncFromHash();
    window.addEventListener('hashchange', syncFromHash);
    return () => window.removeEventListener('hashchange', syncFromHash);
  }, [groups]);

  const choose = (id: string) => {
    setSelected(id);
    window.history.replaceState(null, '', id === ALL ? window.location.pathname : `#${id}`);
  };

  const total = groups.reduce((sum, group) => sum + group.count, 0);
  const options = [{ id: ALL, label: 'Semua', count: total }, ...groups];

  return (
    <>
      <div role="group" aria-label="Filter kategori" className="mt-10 flex flex-wrap gap-2">
        {options.map(({ id, label, count }) => (
          <button
            key={id}
            type="button"
            aria-pressed={selected === id}
            onClick={() => choose(id)}
            className={`min-h-11 rounded-full border px-4 text-sm font-medium transition-colors ${
              selected === id
                ? 'border-indigo-500 bg-indigo-600 text-white'
                : 'border-indigo-400/30 text-slate-200 hover:border-indigo-300'
            }`}
          >
            {label} ({count})
          </button>
        ))}
      </div>

      {groups.map(({ id, label, content }) => (
        <section key={id} id={id} hidden={selected !== ALL && selected !== id} className="scroll-mt-24 pt-12">
          <h2 className="mb-5 text-2xl font-semibold text-white">{label}</h2>
          {content}
        </section>
      ))}
    </>
  );
}
