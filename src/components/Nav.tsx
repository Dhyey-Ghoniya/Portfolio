import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { navigation, profile } from '../data';

export default function Nav() {
  const [active, setActive] = useState('');
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const sections = navigation
      .map((item) => document.getElementById(item.id))
      .filter((section): section is HTMLElement => section !== null);

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: '-38% 0px -55% 0px', threshold: 0 },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKey);
    };
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="nav-wrap">
      <AnimatePresence>
        {menuOpen ? (
          <motion.div
            className="mobile-menu"
            initial={{ opacity: 0, clipPath: 'circle(0% at 92% 6%)' }}
            animate={{ opacity: 1, clipPath: 'circle(140% at 92% 6%)' }}
            exit={{ opacity: 0, clipPath: 'circle(0% at 92% 6%)' }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="mobile-menu-inner">
              <p className="mobile-menu-label mono">// navigate</p>
              <nav className="mobile-links" aria-label="Mobile navigation">
                {navigation.map((item, index) => (
                  <motion.a
                    key={item.id}
                    href={`#${item.id}`}
                    onClick={closeMenu}
                    initial={{ opacity: 0, y: 26 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.12 + index * 0.055, duration: 0.45 }}
                  >
                    <span className="mobile-link-index">0{index + 1}</span>
                    {item.label}
                    <ArrowUpRight size={24} strokeWidth={1.5} />
                  </motion.a>
                ))}
              </nav>
              <motion.div
                className="mobile-menu-foot"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
              >
                <span className="status-dot" />
                {profile.availability}
                <a href={`mailto:${profile.email}`}>{profile.email}</a>
              </motion.div>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>

      <nav className="nav" aria-label="Main navigation">
        <a href="#home" className="logo" onClick={closeMenu} aria-label={`${profile.name} — home`}>
          <span className="logo-mark">{profile.initials.slice(0, 1)}</span>
          <span className="logo-text">
            aarav<span>.dev</span>
          </span>
        </a>

        <div className="nav-links">
          {navigation.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className={active === item.id ? 'active' : ''}
            >
              {item.label}
            </a>
          ))}
        </div>

        <div className="nav-actions">
          <a href="#contact" className="nav-cta">
            Let&apos;s talk
            <ArrowUpRight size={15} />
          </a>
          <button
            type="button"
            className="menu-btn"
            onClick={() => setMenuOpen((open) => !open)}
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </nav>
    </header>
  );
}
