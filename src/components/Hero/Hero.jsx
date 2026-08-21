import { FaArrowRight, FaDownload, FaGithub, FaLinkedin, FaRegEnvelope } from 'react-icons/fa';
import ibrahimImg from '../../assets/ibrahim-formal.png';
import { site } from '../../data/content';

export default function Hero() {
  return (
    <section id="home" className="container-site py-14 md:py-20">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
        <div className="flex flex-col gap-6">
          <div className="anim-rise inline-flex items-center gap-2 w-fit rounded-full bg-[var(--accent-soft)] px-3.5 py-1.5">
            <span className="live-dot w-2 h-2 rounded-full bg-[var(--accent)]" />
            <span className="text-xs font-semibold text-[var(--accent-2)] tracking-wide">
              Available for opportunities
            </span>
          </div>

          <h1 className="anim-rise d1 display text-4xl sm:text-5xl md:text-6xl font-extrabold leading-[1.05] tracking-tight text-[var(--ink)]">
            {site.firstName} Hassouna
            <span className="block mt-2 text-[var(--accent)]">{site.role}</span>
          </h1>

          <p className="anim-rise d2 text-[var(--muted)] text-base md:text-lg max-w-xl leading-relaxed">
            {site.heroText}
          </p>

          <div className="anim-rise d3 flex flex-wrap gap-3">
            <a href="#projects" className="btn-primary inline-flex items-center gap-2 rounded-full px-6 py-3 font-semibold">
              View Projects <FaArrowRight size={14} />
            </a>
            <a
              href={site.cvUrl}
              download
              target="_blank"
              rel="noreferrer"
              className="btn-ghost inline-flex items-center gap-2 rounded-full px-6 py-3 font-semibold"
            >
              Download CV <FaDownload size={14} />
            </a>
          </div>

          <div className="anim-rise d4 flex items-center gap-3 pt-1">
            {[
              { href: site.github, icon: FaGithub, label: 'GitHub' },
              { href: site.linkedin, icon: FaLinkedin, label: 'LinkedIn' },
              { href: `mailto:${site.email}`, icon: FaRegEnvelope, label: 'Email' },
            ].map(({ href, icon: Icon, label }) => (
              <a
                key={label}
                href={href}
                target={href.startsWith('http') ? '_blank' : undefined}
                rel={href.startsWith('http') ? 'noreferrer' : undefined}
                aria-label={label}
                className="icon-btn w-11 h-11 rounded-full border border-black/10 bg-white text-[var(--ink)]
                  flex items-center justify-center shadow-sm"
              >
                <Icon size={16} />
              </a>
            ))}
          </div>
        </div>

        <div className="anim-pop d2 relative flex flex-col items-center">
          <div className="absolute w-72 h-72 md:w-96 md:h-96 rounded-full bg-[var(--accent)]/15 blur-3xl anim-float" />
          <div className="photo-motion relative group w-64 h-64 md:w-80 md:h-80 rounded-[2rem] overflow-hidden
            border border-white bg-white">
            <img src={ibrahimImg} alt={site.name} className="img-zoom w-full h-full object-cover object-top" />
          </div>

          <div className="anim-rise d5 relative z-10 -mt-6 w-full max-w-md grid grid-cols-3 gap-2
            surface-card rounded-2xl p-4">
            {[
              { value: site.stats.years, label: 'Years' },
              { value: site.stats.projects, label: 'Projects' },
              { value: site.stats.clients, label: 'Clients' },
            ].map((s) => (
              <div key={s.label} className="text-center">
                <p className="display text-xl md:text-2xl font-bold text-[var(--ink)]">{s.value}</p>
                <p className="text-[11px] text-[var(--muted)] mt-0.5">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
