import Link from 'next/link';
import ProjectCard from '@/components/ProjectCard';
import { CATEGORIES, featuredProjects, otherProjects } from '@/lib/projects';

export default function PortfolioSection() {
  return (
    <section id="portfolio" className="wrap scroll-mt-20 py-14 md:py-20">
      <h2 className="section-title">Proyek unggulan</h2>
      <div className="mt-8 grid gap-5 md:grid-cols-2">
        {featuredProjects.map((project) => (
          <ProjectCard key={project.slug} project={project} large />
        ))}
      </div>

      <h2 className="mt-16 text-2xl font-semibold text-white">{otherProjects.length} proyek lainnya</h2>
      <ul className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {CATEGORIES.map(({ id, label }) => (
          <li key={id}>
            <Link
              href={`/portfolio#${id}`}
              prefetch={false}
              className="flex items-center justify-between rounded-lg border border-indigo-400/20 px-4 py-3 text-slate-200 transition-colors hover:border-indigo-400/60 hover:text-white"
            >
              {label}
              <span className="text-indigo-300">{otherProjects.filter((p) => p.category === id).length}</span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
