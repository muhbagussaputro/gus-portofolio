import SkillCards from '@/components/SkillCards';
import { fallbackEducation, fallbackExperience, fallbackProfile } from '@/lib/site-data';

export { metadata } from './metadata';

const formatMonth = (date: string) =>
  new Date(date).toLocaleDateString('id-ID', { month: 'long', year: 'numeric', timeZone: 'UTC' });

interface TimelineEntry {
  id: string;
  title: string;
  subtitle: string;
  start: string;
  end: string | null;
  description: string | null;
}

const experience: TimelineEntry[] = fallbackExperience.map((item) => ({
  id: item.id,
  title: item.title,
  subtitle: [item.company, item.location].filter(Boolean).join(', '),
  start: item.start_date,
  end: item.end_date,
  description: item.description,
}));

const education: TimelineEntry[] = fallbackEducation.map((item) => ({
  id: item.id,
  title: item.institution,
  subtitle: [item.degree, item.field_of_study].filter(Boolean).join(', '),
  start: item.start_date,
  end: item.end_date,
  description: item.description,
}));

function Timeline({ heading, entries }: { heading: string; entries: TimelineEntry[] }) {
  return (
    <section className="pt-16">
      <h2 className="section-title">{heading}</h2>
      <ol className="mt-6">
        {entries.map((entry) => (
          <li key={entry.id} className="grid gap-x-8 gap-y-1 border-t border-indigo-400/20 py-6 md:grid-cols-[14rem_1fr]">
            <p className="text-slate-400">
              {formatMonth(entry.start)} – {entry.end ? formatMonth(entry.end) : 'sekarang'}
            </p>
            <div>
              <h3 className="text-lg font-semibold text-white">{entry.title}</h3>
              <p className="text-indigo-300">{entry.subtitle}</p>
              <p className="mt-2 max-w-2xl leading-relaxed text-slate-300">{entry.description}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}

export default function AboutPage() {
  return (
    <div className="wrap pb-20 pt-28 md:pt-32">
      <h1 className="page-title">Tentang saya</h1>
      <p className="mb-12 mt-4 max-w-3xl text-lg leading-relaxed text-slate-300">{fallbackProfile.summary}</p>
      <SkillCards />
      <Timeline heading="Pengalaman" entries={experience} />
      <Timeline heading="Pendidikan" entries={education} />
    </div>
  );
}
