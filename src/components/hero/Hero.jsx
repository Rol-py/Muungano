import { motion } from 'framer-motion';
import Container from '../common/Container.jsx';
import GlassCard from '../common/GlassCard.jsx';
import Button from '../buttons/Button.jsx';
import ScrollIndicator from '../common/ScrollIndicator.jsx';
import UnionSeam from '../common/UnionSeam.jsx';
import { siteConfig } from '../../config/site.config.js';

export default function Hero() {
  return (
    <section
      className="on-dark relative flex min-h-screen items-center overflow-hidden bg-union-700"
      aria-label="Utangulizi / Hero"
    >
      {/*
        HERO BACKGROUND.
        Gradient fallback renders immediately; the real photograph fades in
        on top of it once loaded, so there's never a blank flash and a
        broken image can never leave the hero empty.
      */}
      <div
        className="absolute inset-0 -z-20 bg-[radial-gradient(ellipse_at_top_right,_var(--color-zanzibar)_0%,_transparent_55%),radial-gradient(ellipse_at_bottom_left,_var(--color-union)_0%,_var(--color-union-dark)_60%)]"
        aria-hidden="true"
      />
      <motion.img
        src="/images/historical/hero-union-1964.jpg"
        alt="Sherehe za kihistoria za Muungano wa Tanganyika na Zanzibar"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        loading="eager"
        fetchpriority="high"
        onError={(e) => {
          // Missing/broken file: hide the <img> and quietly keep the
          // gradient fallback visible instead of a broken-image icon.
          e.currentTarget.style.display = 'none';
          console.warn('Hero image missing at /images/historical/hero-union-1964.jpg — showing gradient fallback.');
        }}
        className="absolute inset-0 -z-20 h-full w-full object-cover"
      />
      {/* Dark overlay — keeps text legible over the photo */}
      <div className="absolute inset-0 -z-10 bg-union-800/40" aria-hidden="true" />

      {/* Ambient floating glass shapes */}
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <motion.div
          className="absolute -right-16 top-24 h-72 w-72 rounded-full bg-zanzibar/20 blur-3xl"
          animate={{ y: [0, 30, 0] }}
          transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
        />
        <motion.div
          className="absolute -left-10 bottom-10 h-80 w-80 rounded-full bg-kilimanjaro/10 blur-3xl"
          animate={{ y: [0, -24, 0] }}
          transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
        />
      </div>

      <Container className="relative z-10 grid gap-14 pt-28 pb-20 lg:grid-cols-[1.15fr_0.85fr] lg:items-center">
        <div>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-5 inline-flex items-center gap-2 rounded-pill border border-white/20 px-4 py-1.5 font-mono text-xs uppercase tracking-widest text-kilimanjaro"
          >
            26 Aprili 1964 — Tangazo la Muungano
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="font-display text-heading-xl font-semibold text-white"
          >
            Historia moja.
            <br />
            <span className="text-kilimanjaro">Taifa moja.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="mt-6 max-w-xl font-body text-lg leading-relaxed text-white/75"
          >
            {siteConfig.description} MuunganoAI inaleta pamoja historia ya Tanganyika na
            Zanzibar kwenye jukwaa moja la kidijitali — lililoundwa kwa ajili ya kizazi
            kinachojenga kesho kwa teknolojia.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="mt-9 flex flex-wrap items-center gap-4"
          >
            <Button to="/ratiba" variant="primary" size="lg">
              Anza Safari ya Historia
            </Button>
            <Button to="/kuhusu" variant="outline" size="lg">
              Kuhusu Muungano
            </Button>
          </motion.div>

          <div className="mt-10 max-w-md">
            <UnionSeam className="opacity-60" />
          </div>
        </div>

        {/* Floating glass stat cards */}
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-1">
          <GlassCard className="animate-float">
            <p className="font-mono text-3xl font-semibold text-kilimanjaro">1964</p>
            <p className="mt-1 text-sm text-white/70">Mwaka Muungano ulipozaliwa</p>
          </GlassCard>
          <GlassCard className="animate-float [animation-delay:1.5s]">
            <p className="font-mono text-3xl font-semibold text-kilimanjaro">2</p>
            <p className="mt-1 text-sm text-white/70">Mataifa yaliyoungana kuwa moja</p>
          </GlassCard>
        </div>
      </Container>

      <div className="absolute inset-x-0 bottom-8 z-10 flex justify-center">
        <ScrollIndicator targetId="about-muungano" />
      </div>
    </section>
  );
}
