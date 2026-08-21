import { FaGithub, FaLinkedin, FaRegEnvelope } from 'react-icons/fa';
import { site } from '../../data/content';
import Logo from '../Logo/Logo';

const socials = [
  { href: site.github, icon: FaGithub, label: 'GitHub' },
  { href: site.linkedin, icon: FaLinkedin, label: 'LinkedIn' },
  { href: `mailto:${site.email}`, icon: FaRegEnvelope, label: 'Email' },
];

export default function Footer() {
  return (
    <footer className="mt-8 border-t border-black/5 bg-white/60">
      <div className="container-site px-5 sm:px-8 md:px-10 py-10 flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="text-center md:text-left flex flex-col md:flex-row items-center gap-3">
          <Logo size={44} />
          <div>
            <p className="text-sm font-semibold text-[var(--ink)]">{site.name}</p>
            <p className="text-sm text-[var(--muted)] mt-0.5">
              Full-Stack Developer · Laravel · React · APIs
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          {socials.map(({ href, icon: Icon, label }) => (
            <a
              key={label}
              href={href}
              target={href.startsWith('http') ? '_blank' : undefined}
              rel={href.startsWith('http') ? 'noreferrer' : undefined}
              aria-label={label}
              className="icon-btn w-10 h-10 rounded-full border border-black/10 bg-white
                flex items-center justify-center text-[var(--ink)]"
            >
              <Icon size={15} />
            </a>
          ))}
        </div>
      </div>
      <div className="border-t border-black/5 py-4 text-center text-sm text-[var(--muted)]">
        © {new Date().getFullYear()} {site.name}. Built for professional opportunities.
      </div>
    </footer>
  );
}
