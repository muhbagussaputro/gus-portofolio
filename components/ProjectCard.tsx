import Image from 'next/image';
import { ArrowUpRight } from 'lucide-react';
import ProjectIcon from '@/components/ProjectIcon';
import type { Project } from '@/lib/projects';

const KIND_LABEL = { kantor: 'Proyek kantor', klien: 'Proyek klien' } as const;

interface ProjectCardProps {
  project: Project;
  // `large` menampilkan visual lebar di atas teks; tanpa itu cukup ikon kecil.
  large?: boolean;
  headingLevel?: 'h2' | 'h3';
}

export default function ProjectCard({ project, large = false, headingLevel: Heading = 'h3' }: ProjectCardProps) {
  const { slug, title, description, role, kind, tech, url, image, icon } = project;
  const meta = [role, kind && KIND_LABEL[kind]].filter(Boolean).join(' · ');

  return (
    <article
      id={slug}
      className="relative flex h-full scroll-mt-24 flex-col overflow-hidden rounded-xl border border-indigo-400/20 bg-dark-card transition-colors hover:border-indigo-400/60"
    >
      {large && (
        <div className="relative aspect-[16/10] border-b border-indigo-400/15">
          {image ? (
            <Image
              src={image}
              alt={`Halaman depan ${title}`}
              fill
              sizes="(max-width: 767px) 100vw, 560px"
              className="object-cover object-top"
            />
          ) : (
            <div className="project-visual flex h-full items-center justify-center text-indigo-200">
              <ProjectIcon name={icon} size={72} />
            </div>
          )}
        </div>
      )}

      <div className="flex flex-1 flex-col p-5 sm:p-6">
        {!large && (
          <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-lg bg-indigo-500/15 text-indigo-200">
            <ProjectIcon name={icon} />
          </div>
        )}
        <Heading className="text-lg font-semibold leading-snug text-white">
          {url ? (
            <a
              href={url}
              target="_blank"
              rel="noopener noreferrer"
              className="after:absolute after:inset-0 focus-visible:outline-none focus-visible:after:rounded-xl focus-visible:after:ring-2 focus-visible:after:ring-inset focus-visible:after:ring-indigo-300"
            >
              {title}
            </a>
          ) : (
            title
          )}
        </Heading>
        {meta && <p className="mt-1 text-sm text-indigo-300">{meta}</p>}
        <p className="mt-3 leading-relaxed text-slate-300">{description}</p>

        <div className="mt-auto flex flex-wrap items-end justify-between gap-x-4 gap-y-2 pt-4">
          <p className="text-sm text-slate-400">{tech.join(', ')}</p>
          {url && (
            <span className="inline-flex items-center gap-1 text-sm font-medium text-indigo-300" aria-hidden="true">
              Buka situs <ArrowUpRight size={16} />
            </span>
          )}
        </div>
      </div>
    </article>
  );
}
