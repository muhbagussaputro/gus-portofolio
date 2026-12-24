import Link from 'next/link';
import ProjectCard from '@/components/ProjectCard';
import CategoryFilter from '@/app/portfolio/CategoryFilter';
import { CATEGORIES, featuredProjects, otherProjects, projects } from '@/lib/projects';

export { metadata } from './metadata';

const groups = CATEGORIES.map(({ id, label }) => {
  const items = otherProjects.filter((project) => project.category === id);
  const withImage = items.filter((project) => project.image);
  const withoutImage = items.filter((project) => !project.image);

  return {
    id,
    label,
    count: items.length,
    content: (
      <div className="space-y-5">
        {withImage.length > 0 && (
          <div className="grid gap-5 md:grid-cols-2">
            {withImage.map((project) => (
              <ProjectCard key={project.slug} project={project} large />
            ))}
          </div>
        )}
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {withoutImage.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>
      </div>
    ),
  };
});

export default function PortfolioPage() {
  return (
    <div className="wrap pb-20 pt-28 md:pt-32">
      <h1 className="page-title">Portfolio</h1>
      <p className="mt-4 max-w-2xl text-lg leading-relaxed text-slate-300">
        Total {projects.length} proyek. {featuredProjects.length} proyek unggulan ada di{' '}
        <Link href="/#portfolio" className="text-indigo-300 underline underline-offset-4 hover:text-white">beranda</Link>
        , sisanya di bawah ini.
      </p>
      <CategoryFilter groups={groups} />
    </div>
  );
}
