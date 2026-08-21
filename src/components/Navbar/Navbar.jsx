import { useEffect, useState } from 'react';
import { FaBars, FaTimes } from 'react-icons/fa';
import Logo from '../Logo/Logo';

const links = [
  { href: '#home', label: 'Home' },
  { href: '#about', label: 'About' },
  { href: '#skills', label: 'Skills' },
  { href: '#projects', label: 'Projects' },
  { href: '#experience', label: 'Experience' },
  { href: '#contact', label: 'Contact' },
];

export default function NavBar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className={`site-header anim-rise ${scrolled ? 'shadow-sm' : ''}`}>
      <div className="container-site flex items-center justify-between min-h-[72px] px-5 sm:px-8 md:px-10">
        <a href="#home" className="inline-flex items-center hover:opacity-90 transition-opacity" aria-label="Home">
          <Logo size={42} />
        </a>

        <nav className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {links.map((l) => (
              <li key={l.href}>
                <a href={l.href} className="nav-link">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <a href="#contact" className="hidden sm:inline-flex btn-primary rounded-full px-5 py-2.5 text-sm font-semibold">
            Hire Me
          </a>
          <button
            type="button"
            className="lg:hidden p-2.5 rounded-full border border-black/10"
            onClick={() => setOpen((v) => !v)}
            aria-label="Menu"
          >
            {open ? <FaTimes /> : <FaBars />}
          </button>
        </div>
      </div>

      {open && (
        <div className="lg:hidden border-t border-black/5 bg-white/90">
          <ul className="container-site px-5 py-4 flex flex-col gap-1">
            {links.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="block px-3 py-2.5 rounded-xl text-[var(--muted)] hover:bg-[var(--accent-soft)] hover:text-[var(--accent-2)]"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </header>
  );
}
