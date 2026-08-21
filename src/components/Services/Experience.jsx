import { useState } from 'react';
import { FaChevronLeft, FaChevronRight, FaQuoteLeft } from 'react-icons/fa';
import { experiences, testimonials } from '../../data/content';
import Reveal from '../Reveal/Reveal';

export default function Experience() {
  const [index, setIndex] = useState(0);
  const current = testimonials[index];

  return (
    <section id="experience" className="container-site py-16 md:py-20">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        <Reveal direction="left" className="flex flex-col gap-8">
          <div>
            <span className="section-label">Experience</span>
            <h2 className="display mt-2 text-3xl md:text-4xl font-bold text-[var(--ink)]">Career Path</h2>
          </div>

          <div className="relative flex flex-col gap-5">
            <span className="absolute left-[7px] top-2 bottom-2 w-px bg-[var(--accent)]/25" />
            {experiences.map((item) => (
              <div key={`${item.year}-${item.title}`} className="grid grid-cols-[16px_1fr] gap-4">
                <div className="pt-2">
                  <span className="block w-3.5 h-3.5 rounded-full bg-[var(--accent)] ring-4 ring-[var(--accent-soft)]" />
                </div>
                <div className="card-motion surface-card rounded-2xl p-5">
                  <p className="text-xs font-bold text-[var(--accent)] mb-1">{item.year}</p>
                  <h3 className="font-bold text-[var(--ink)]">{item.title}</h3>
                  <p className="text-sm text-[var(--muted)] mt-2 leading-relaxed">{item.des}</p>
                </div>
              </div>
            ))}
          </div>
        </Reveal>

        <Reveal direction="right" delay={0.12} className="flex flex-col gap-8">
          <div>
            <span className="section-label">Testimonials</span>
            <h2 className="display mt-2 text-3xl md:text-4xl font-bold text-[var(--ink)]">What People Say</h2>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setIndex((i) => (i === 0 ? testimonials.length - 1 : i - 1))}
              className="icon-btn w-10 h-10 rounded-full border border-black/10 bg-white flex items-center justify-center"
              aria-label="Previous"
            >
              <FaChevronLeft size={13} />
            </button>

            <article key={index} className="anim-rise flex-1 surface-card rounded-2xl p-6">
              <FaQuoteLeft className="text-[var(--accent)] mb-4" size={20} />
              <p className="text-[var(--muted)] leading-relaxed min-h-[110px]">{current.text}</p>
              <div className="mt-5 pt-4 border-t border-black/5 flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-[var(--accent-soft)] text-[var(--accent-2)]
                  font-bold flex items-center justify-center">
                  {current.name.charAt(0)}
                </div>
                <div>
                  <p className="font-bold text-[var(--ink)]">{current.name}</p>
                  <p className="text-sm text-[var(--muted)]">{current.role}</p>
                </div>
              </div>
            </article>

            <button
              type="button"
              onClick={() => setIndex((i) => (i === testimonials.length - 1 ? 0 : i + 1))}
              className="icon-btn w-10 h-10 rounded-full border border-black/10 bg-white flex items-center justify-center"
              aria-label="Next"
            >
              <FaChevronRight size={13} />
            </button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
