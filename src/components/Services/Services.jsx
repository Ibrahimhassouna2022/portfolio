import { FaGlobe, FaServer, FaPenNib, FaDatabase } from 'react-icons/fa';
import { services as servicesData } from '../../data/content';
import Reveal from '../Reveal/Reveal';

const icons = [FaGlobe, FaServer, FaPenNib, FaDatabase];

export default function Services() {
  return (
    <section id="services" className="container-site py-16 md:py-20">
      <Reveal className="text-center mb-10">
        <span className="section-label">Services</span>
        <h2 className="display mt-2 text-3xl md:text-4xl font-bold text-[var(--ink)]">What I Can Build</h2>
      </Reveal>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {servicesData.map(({ title, desc }, i) => {
          const Icon = icons[i] || FaGlobe;
          return (
            <Reveal key={title} delay={i * 0.08}>
              <article className="card-motion surface-card rounded-2xl p-6 h-full flex flex-col gap-4 text-left">
                <div className="w-11 h-11 rounded-xl bg-[var(--accent-soft)] text-[var(--accent-2)]
                  flex items-center justify-center">
                  <Icon size={18} />
                </div>
                <h3 className="display text-lg font-bold text-[var(--ink)]">{title}</h3>
                <p className="text-sm text-[var(--muted)] leading-relaxed">{desc}</p>
              </article>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
