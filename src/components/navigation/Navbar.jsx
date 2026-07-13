import { useState, useRef, useEffect } from 'react';
import { NavLink } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { FiMenu, FiX, FiMoon, FiSun, FiChevronDown, FiUser } from 'react-icons/fi';
import {
  NAV_LINKS,
  EXPLORE_LINKS,
  ACCOUNT_LINKS,
  UTILITY_LINKS,
} from '../../constants/navigation.js';
import { siteConfig } from '../../config/site.config.js';
import { useScrollPosition } from '../../hooks/useScrollPosition.js';
import { useTheme } from '../../contexts/ThemeContext.jsx';

function NavItem({ to, label }) {
  return (
    <NavLink
      to={to}
      end={to === '/'}
      className={({ isActive }) =>
        `relative px-1 py-2 font-body text-sm font-medium transition-colors ${
          isActive ? 'text-kilimanjaro' : 'text-white/85 hover:text-white'
        } group`
      }
    >
      {({ isActive }) => (
        <>
          {label}
          <span
            className={`absolute -bottom-0.5 left-0 h-0.5 w-full origin-left scale-x-0 bg-kilimanjaro transition-transform duration-400 ease-signature group-hover:scale-x-100 ${
              isActive ? 'scale-x-100' : ''
            }`}
            aria-hidden="true"
          />
        </>
      )}
    </NavLink>
  );
}

/** NavDropdown — generic menu-button + panel, used for both "Chunguza" and "Akaunti". */
function NavDropdown({ label, icon: Icon, links }) {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const onClickOutside = (e) => {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false);
    };
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('mousedown', onClickOutside);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('mousedown', onClickOutside);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, []);

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-haspopup="true"
        className="flex items-center gap-1 py-2 font-body text-sm font-medium text-white/85 transition-colors hover:text-white"
      >
        {Icon && <Icon size={14} />}
        {label}
        <FiChevronDown
          size={14}
          className={`transition-transform duration-300 ${open ? 'rotate-180' : ''}`}
        />
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 8 }}
            transition={{ duration: 0.2 }}
            role="menu"
            className="absolute left-1/2 top-full mt-2 w-56 -translate-x-1/2 overflow-hidden rounded-lg border border-white/10 bg-union-700/98 py-2 shadow-raised backdrop-blur-glass"
          >
            {links.map((link) => (
              <NavLink
                key={link.path}
                to={link.path}
                role="menuitem"
                onClick={() => setOpen(false)}
                className={({ isActive }) =>
                  `block px-4 py-2.5 font-body text-sm ${
                    isActive
                      ? 'text-kilimanjaro'
                      : 'text-white/80 hover:bg-white/5 hover:text-white'
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function Navbar() {
  const scrolled = useScrollPosition(24);
  const [open, setOpen] = useState(false);
  const { theme, toggleTheme } = useTheme();

  const mobileLinks = [
    ...NAV_LINKS,
    ...EXPLORE_LINKS,
    ...ACCOUNT_LINKS,
    ...UTILITY_LINKS,
  ];

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-400 ease-signature ${
        scrolled ? 'bg-union-700/90 shadow-card backdrop-blur-glass' : 'bg-transparent'
      }`}
    >
      <nav
        aria-label="Uongozi mkuu / Primary"
        className="container-page flex h-18 items-center justify-between"
      >
        <NavLink
          to="/"
          className="flex items-center gap-2"
          aria-label={`${siteConfig.name} — Nyumbani`}
        >
          {/* LOGO PLACEHOLDER — replace this mark with the official
              TAHLISO / Muungano crest from public/images/logos/ */}
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-kilimanjaro font-display text-lg font-bold text-union">
            M
          </span>
          <span className="font-display text-lg font-semibold text-white">
            {siteConfig.name}
          </span>
        </NavLink>

        {/* Desktop links */}
        <div className="hidden items-center gap-6 xl:flex">
          {NAV_LINKS.map((link) => (
            <NavItem key={link.path} to={link.path} label={link.label} />
          ))}
          <NavDropdown label="Chunguza" links={EXPLORE_LINKS} />
          <NavDropdown label="Akaunti" icon={FiUser} links={ACCOUNT_LINKS} />
          {UTILITY_LINKS.map((link) => (
            <NavItem key={link.path} to={link.path} label={link.label} />
          ))}
        </div>

        <div className="hidden items-center gap-4 xl:flex">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={theme === 'light' ? 'Washa hali ya giza' : 'Washa hali ya mwanga'}
            className="relative flex h-10 w-10 items-center justify-center overflow-hidden rounded-full border border-white/20 text-white/80 transition-colors hover:border-kilimanjaro hover:text-kilimanjaro"
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={theme}
                initial={{ opacity: 0, rotate: -90, scale: 0.6 }}
                animate={{ opacity: 1, rotate: 0, scale: 1 }}
                exit={{ opacity: 0, rotate: 90, scale: 0.6 }}
                transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                className="absolute inset-0 flex items-center justify-center"
              >
                {theme === 'light' ? <FiMoon size={17} /> : <FiSun size={17} />}
              </motion.span>
            </AnimatePresence>
          </button>
        </div>

        {/* Mobile toggle */}
        <button
          type="button"
          className="flex h-10 w-10 items-center justify-center rounded-full text-white xl:hidden"
          aria-label={open ? 'Funga menyu' : 'Fungua menyu'}
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((o) => !o)}
        >
          {open ? <FiX size={24} /> : <FiMenu size={24} />}
        </button>
      </nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="overflow-hidden bg-union-700/98 backdrop-blur-glass xl:hidden"
          >
            <div className="container-page flex max-h-[70vh] flex-col gap-1 overflow-y-auto pb-6 pt-2">
              <button
                type="button"
                onClick={toggleTheme}
                className="mb-2 flex items-center justify-between rounded px-3 py-3 font-body text-base font-medium text-white/85"
              >
                Mandhari (Theme)
                <span className="flex items-center gap-1.5 text-sm text-kilimanjaro">
                  {theme === 'light' ? <FiMoon size={16} /> : <FiSun size={16} />}
                  {theme === 'light' ? 'Giza' : 'Mwanga'}
                </span>
              </button>
              {mobileLinks.map((link) => (
                <NavLink
                  key={link.path}
                  to={link.path}
                  end={link.path === '/'}
                  onClick={() => setOpen(false)}
                  className={({ isActive }) =>
                    `rounded px-3 py-3 font-body text-base font-medium ${
                      isActive ? 'text-kilimanjaro' : 'text-white/85'
                    }`
                  }
                >
                  {link.label}
                </NavLink>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
