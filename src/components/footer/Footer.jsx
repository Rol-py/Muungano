import {
  FiFacebook,
  FiTwitter,
  FiInstagram,
  FiYoutube,
  FiMail,
  FiPhone,
  FiMapPin,
} from 'react-icons/fi';
import { ALL_LINKS, FOOTER_LEGAL_LINKS } from '../../constants/navigation.js';
import { siteConfig } from '../../config/site.config.js';
import Container from '../common/Container.jsx';
import UnionSeam from '../common/UnionSeam.jsx';

const SOCIAL_ICONS = [
  { Icon: FiFacebook, href: siteConfig.social.facebook, label: 'Facebook' },
  { Icon: FiTwitter, href: siteConfig.social.twitter, label: 'Twitter / X' },
  { Icon: FiInstagram, href: siteConfig.social.instagram, label: 'Instagram' },
  { Icon: FiYoutube, href: siteConfig.social.youtube, label: 'YouTube' },
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="on-dark relative bg-union-700 pt-16 text-white/80">
      <UnionSeam className="absolute -top-3 left-0" />

      <Container>
        <div className="grid grid-cols-1 gap-12 pb-14 sm:grid-cols-2 lg:grid-cols-4">
          {/* About */}
          <div>
            <p className="font-display text-xl font-semibold text-white">
              {siteConfig.name}
            </p>
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-white/60">
              {siteConfig.description}
            </p>
          </div>

          {/* Quick links */}
          <div>
            <p className="font-mono text-caption uppercase tracking-widest text-white/50">
              Viungo Muhimu
            </p>
            <ul className="mt-4 columns-2 gap-4 space-y-2">
              {ALL_LINKS.map((link) => (
                <li key={link.path} className="break-inside-avoid">
                  <a
                    href={link.path}
                    className="text-sm text-white/70 hover:text-kilimanjaro"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <p className="font-mono text-caption uppercase tracking-widest text-white/50">
              Mawasiliano
            </p>
            <ul className="mt-4 space-y-3 text-sm text-white/70">
              <li className="flex items-start gap-2">
                <FiMail className="mt-0.5 shrink-0" aria-hidden="true" />
                <span>{siteConfig.contact.email}</span>
              </li>
              <li className="flex items-start gap-2">
                <FiPhone className="mt-0.5 shrink-0" aria-hidden="true" />
                <span>{siteConfig.contact.phone}</span>
              </li>
              <li className="flex items-start gap-2">
                <FiMapPin className="mt-0.5 shrink-0" aria-hidden="true" />
                <span>{siteConfig.contact.address}</span>
              </li>
            </ul>
          </div>

          {/* Newsletter placeholder */}
          <div>
            <p className="font-mono text-caption uppercase tracking-widest text-white/50">
              Pata Habari Mpya
            </p>
            <p className="mt-4 text-sm text-white/60">
              Jisajili kupata taarifa kuhusu maudhui mapya ya kihistoria.
            </p>
            {/* NEWSLETTER PLACEHOLDER — wire up to an actual mailing
                service in a later prompt; kept static for now. */}
            <form
              className="mt-4 flex overflow-hidden rounded-pill border border-white/20"
              onSubmit={(e) => e.preventDefault()}
            >
              <label htmlFor="newsletter-email" className="sr-only">
                Barua pepe
              </label>
              <input
                id="newsletter-email"
                type="email"
                placeholder="barua-pepe@mfano.com"
                className="w-full bg-transparent px-4 py-2.5 text-sm text-white placeholder:text-white/40 focus:outline-none"
              />
              <button
                type="submit"
                className="shrink-0 bg-kilimanjaro px-4 py-2.5 text-sm font-semibold text-union transition-colors hover:bg-kilimanjaro-400"
              >
                Tuma
              </button>
            </form>
            <div className="mt-6 flex gap-3">
              {SOCIAL_ICONS.map(({ Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 transition-colors hover:border-kilimanjaro hover:text-kilimanjaro"
                >
                  <Icon size={16} aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="flex flex-col items-center justify-between gap-4 border-t border-white/10 py-6 text-xs text-white/50 sm:flex-row">
          <p>
            &copy; {year} {siteConfig.name}. Haki zote zimehifadhiwa.
          </p>
          <div className="flex flex-wrap justify-center gap-5">
            {FOOTER_LEGAL_LINKS.map((link) => (
              <a key={link.path} href={link.path} className="hover:text-kilimanjaro">
                {link.label}
              </a>
            ))}
          </div>
        </div>
      </Container>
    </footer>
  );
}
