import { FaArrowRight, FaCode, FaExternalLinkAlt } from 'react-icons/fa';
import { projects, site } from '../../data/content';
import Reveal from '../Reveal/Reveal';

export default function Projects() {
  return (
    <section id="projects" className="container-site py-16 md:py-20">
      <Reveal className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
        <div>
          <span className="section-label">Projects</span>
          <h2 className="display mt-2 text-3xl md:text-4xl font-bold text-[var(--ink)]">Selected Work</h2>
        </div>
        <a
          href={site.github}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-2 text-sm font-semibold text-[var(--accent)] hover:gap-3"
        >
          See GitHub <FaArrowRight size={12} />
        </a>
      </Reveal>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {projects.map((project, i) => (
          <Reveal key={project.title} delay={i * 0.08}>
            <article className="card-motion group surface-card rounded-2xl overflow-hidden h-full flex flex-col">
              <div className="overflow-hidden h-40">
                <img src={project.image} alt={project.title} className="img-zoom w-full h-full object-cover" />
              </div>
              <div className="p-5 flex flex-col gap-3 flex-1">
                <h3 className="display text-lg font-bold text-[var(--ink)]">{project.title}</h3>
                <p className="text-sm text-[var(--muted)] leading-relaxed">{project.desc}</p>
                <div className="flex flex-wrap gap-1.5">
                  {project.tech.map((tag) => (
                    <span
                      key={tag}
                      className="text-[11px] font-semibold px-2.5 py-1 rounded-full bg-[var(--accent-soft)] text-[var(--accent-2)]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <div className="flex gap-2 mt-auto pt-2">
                  <a
                    href={project.github}
                    aria-label="Code"
                    className="icon-btn w-9 h-9 rounded-full border border-black/10 bg-white
                      flex items-center justify-center text-[var(--ink)]"
                  >
                    <FaCode size={13} />
                  </a>
                  <a
                    href={project.live}
                    aria-label="Live"
                    className="icon-btn w-9 h-9 rounded-full border border-black/10 bg-white
                      flex items-center justify-center text-[var(--ink)]"
                  >
                    <FaExternalLinkAlt size={12} />
                  </a>
                </div>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
