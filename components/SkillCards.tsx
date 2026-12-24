import { fallbackSkills } from '@/lib/site-data';

export default function SkillCards() {
  return (
    <ul className="grid gap-x-10 gap-y-6 sm:grid-cols-2 lg:grid-cols-3">
      {fallbackSkills.map((skill) => (
        <li key={skill.id} className="border-t border-indigo-400/25 pt-4">
          <h3 className="text-lg font-semibold text-white">{skill.name}</h3>
          <p className="mt-1 leading-relaxed text-slate-300">{skill.description}</p>
        </li>
      ))}
    </ul>
  );
}
