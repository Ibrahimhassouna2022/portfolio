import { FaCode, FaServer, FaDatabase, FaTools } from 'react-icons/fa';
import { skills as skillsData } from '../../data/content';
import Reveal from '../Reveal/Reveal';

const icons = {
  Backend: FaServer,
  Frontend: FaCode,
  Database: FaDatabase,
  Tools: FaTools,
};

export default function Skills() {
  return (
    <section id="skills" className="container-site py-16 md:py-20">
      <Reveal className="text-center mb-10">
        <span className="section-label">Skills</span>
        <h2 className="display mt-2 text-3xl md:text-4xl font-bold text-[var(--ink)]">Technical Expertise</h2>
      </Reveal>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {skillsData.map(({ title, skills }, i) => {
          const Icon = icons[title] || FaCode;
          return (
            <Reveal key={title} delay={i * 0.08}>
              <article className="card-motion surface-card rounded-2xl p-6 h-full flex flex-col gap-5">
                <div className="w-11 h-11 rounded-xl bg-[var(--accent-soft)] text-[var(--accent-2)]
                  flex items-center justify-center">
                  <Icon size={18} />
                </div>
                <h3 className="display text-lg font-bold text-[var(--ink)]">{title}</h3>
                <div className="flex flex-col gap-3.5">
                  {skills.map((skill) => (
                    <div key={skill.name}>
                      <div className="flex justify-between text-sm mb-1.5">
                        <span className="font-medium text-[var(--ink)]">{skill.name}</span>
                        <span className="text-[var(--accent)] font-semibold">{skill.level}%</span>
                      </div>
                      <div className="h-1.5 rounded-full bg-black/5 overflow-hidden">
                        <div
                          className="skill-bar h-full rounded-full bg-[var(--accent)]"
                          style={{ width: `${skill.level}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </article>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
