import {
  FaArrowRight,
  FaUser,
  FaEnvelope,
  FaCompass,
  FaBriefcase,
  FaPhone,
  FaLanguage,
  FaWhatsapp,
} from 'react-icons/fa';
import ibrahimImg from '../../assets/ibrahim-formal.png';
import { site } from '../../data/content';
import Reveal from '../Reveal/Reveal';

const info = [
  { icon: FaUser, label: 'Name', value: site.name },
  { icon: FaEnvelope, label: 'Email', value: site.email, href: `mailto:${site.email}` },
  { icon: FaWhatsapp, label: 'WhatsApp', value: `+${site.whatsapp}`, href: site.whatsappLink },
  { icon: FaPhone, label: 'Phone', value: site.phone, href: `tel:${site.phone}` },
  { icon: FaCompass, label: 'Location', value: site.location },
  { icon: FaBriefcase, label: 'Status', value: site.freelance },
  { icon: FaLanguage, label: 'Languages', value: site.languages },
];

export default function About() {
  return (
    <section id="about" className="container-site py-16 md:py-20">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <Reveal direction="left" className="relative flex justify-center">
          <div className="absolute inset-8 rounded-[2rem] bg-[var(--accent)]/10 blur-2xl" />
          <div className="photo-motion group relative w-full max-w-md aspect-[4/5] rounded-[2rem] overflow-hidden
            surface-card">
            <img src={ibrahimImg} alt={site.name} className="img-zoom w-full h-full object-cover object-top" />
          </div>
        </Reveal>

        <Reveal direction="right" delay={0.12} className="flex flex-col gap-5">
          <span className="section-label">About Me</span>
          <h2 className="display text-3xl md:text-4xl font-bold tracking-tight text-[var(--ink)] leading-tight">
            {site.aboutTitle}
          </h2>
          <p className="text-[var(--muted)] leading-relaxed">{site.aboutText}</p>
          <p className="text-sm text-[var(--muted)]">{site.education}</p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
            {info.map(({ icon: Icon, label, value, href }) => (
              <div key={label} className="flex gap-3 items-start">
                <div className="mt-0.5 w-9 h-9 rounded-xl bg-[var(--accent-soft)] text-[var(--accent-2)]
                  flex items-center justify-center shrink-0">
                  <Icon size={14} />
                </div>
                <div>
                  <p className="text-xs text-[var(--muted)]">{label}</p>
                  {href ? (
                    <a
                      href={href}
                      target={href.startsWith('http') ? '_blank' : undefined}
                      rel={href.startsWith('http') ? 'noreferrer' : undefined}
                      className="text-sm font-semibold text-[var(--ink)] break-all hover:text-[var(--accent)]"
                    >
                      {value}
                    </a>
                  ) : (
                    <p className="text-sm font-semibold text-[var(--ink)] break-all">{value}</p>
                  )}
                </div>
              </div>
            ))}
          </div>

          <a href="#contact" className="btn-primary mt-2 w-fit inline-flex items-center gap-2 rounded-full px-6 py-3 font-semibold">
            Let&apos;s Talk <FaArrowRight size={14} />
          </a>
        </Reveal>
      </div>
    </section>
  );
}
