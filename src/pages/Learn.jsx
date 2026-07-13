import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import {
  FiCheckCircle,
  FiBookOpen,
  FiAward,
  FiUsers,
  FiTarget,
  FiCheck,
} from 'react-icons/fi';
import PageWrapper from '../components/common/PageWrapper.jsx';
import Container from '../components/common/Container.jsx';
import SectionTitle from '../components/common/SectionTitle.jsx';
import RevealOnScroll from '../components/common/RevealOnScroll.jsx';
import GlassCard from '../components/common/GlassCard.jsx';
import Button from '../components/buttons/Button.jsx';
import UnionSeam from '../components/common/UnionSeam.jsx';
import MediaPlaceholder from '../components/common/MediaPlaceholder.jsx';
import BookmarkButton from '../components/common/BookmarkButton.jsx';
import { useProgress } from '../contexts/ProgressContext.jsx';
import { staggerContainer, fadeUp } from '../animations/variants.js';
import {
  learningObjectives,
  quickFacts,
  featuredEvents,
  unionBenefits,
  interestingFacts,
  keyPersonalities,
} from '../data/learnContent.js';

const LEARNING_CARDS = [
  {
    id: 'lesson-historia-msingi',
    icon: FiBookOpen,
    title: 'Historia ya Msingi',
    body: 'Anza na asili ya Tanganyika na Zanzibar kabla ya 1964.',
    to: '/ratiba',
  },
  {
    id: 'lesson-mchakato',
    icon: FiTarget,
    title: 'Mchakato wa Muungano',
    body: 'Fuatilia hatua zilizopelekea kutiwa saini kwa Hati ya Muungano.',
    to: '/ratiba',
  },
  {
    id: 'lesson-muundo-kikatiba',
    icon: FiUsers,
    title: 'Muundo wa Kikatiba',
    body: 'Jifunze jinsi Serikali ya Muungano na ya Zanzibar zinavyofanya kazi pamoja.',
    to: '/taasisi',
  },
  {
    id: 'lesson-urithi',
    icon: FiAward,
    title: 'Urithi wa Leo',
    body: 'Chunguza mafanikio na changamoto za miongo sita ya umoja.',
    to: '/rasilimali',
  },
];

function LearningCard({ card, index }) {
  const { progress, completeLesson } = useProgress();
  const done = progress.lessonsCompleted.includes(card.id);

  return (
    <RevealOnScroll delay={index * 0.08}>
      <div className="flex h-full flex-col rounded-lg border border-ink/10 bg-surface shadow-card transition-all duration-400 ease-signature hover:-translate-y-1 hover:border-kilimanjaro">
        <Link
          to={card.to}
          className="group flex flex-1 flex-col items-start gap-3 p-6 text-left focus-visible:outline-kilimanjaro"
        >
          <span className="flex h-11 w-11 items-center justify-center rounded bg-zanzibar/10 text-zanzibar transition-colors group-hover:bg-kilimanjaro/15 group-hover:text-kilimanjaro-700">
            <card.icon size={20} aria-hidden="true" />
          </span>
          <span className="font-display text-base font-semibold text-ink">
            {card.title}
          </span>
          <span className="font-body text-sm text-ink/60">{card.body}</span>
        </Link>
        <div className="flex items-center justify-between border-t border-ink/10 px-6 py-3">
          <button
            type="button"
            onClick={() => completeLesson(card.id)}
            disabled={done}
            className={`inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold uppercase tracking-wide ${
              done ? 'text-success' : 'text-zanzibar hover:text-zanzibar-700'
            }`}
          >
            <FiCheck size={13} /> {done ? 'Imekamilika' : 'Kamilisha Somo'}
          </button>
          <BookmarkButton
            item={{ id: card.id, type: 'lesson', title: card.title, path: card.to }}
          />
        </div>
      </div>
    </RevealOnScroll>
  );
}

export default function Learn() {
  return (
    <PageWrapper>
      {/* Hero Banner */}
      <section className="on-dark relative flex min-h-[60vh] items-center overflow-hidden bg-union-700">
        <div
          className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top_left,_var(--color-zanzibar)_0%,_transparent_55%)] opacity-40"
          aria-hidden="true"
        />
        <Container className="py-28">
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-4 font-mono text-caption uppercase tracking-widest text-kilimanjaro"
          >
            Jumba la Makumbusho la Kidijitali
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="max-w-2xl font-display text-heading-l font-semibold text-white"
          >
            Jifunze Historia ya Muungano kwa Kina
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="mt-4 max-w-xl text-white/70"
          >
            Chunguza matukio, watu, na maamuzi yaliyounda Jamhuri ya Muungano wa Tanzania
            — kwa njia inayovutia kama makumbusho ya kidijitali.
          </motion.p>
        </Container>
      </section>

      {/* Introduction + Learning Objectives */}
      <section className="section-y bg-ivory">
        <Container className="grid gap-14 lg:grid-cols-2">
          <RevealOnScroll>
            <SectionTitle
              eyebrow="Utangulizi"
              title="Kwa nini kujifunza kuhusu Muungano ni muhimu"
              subtitle="Kuelewa historia yetu ya pamoja kunatusaidia kuthamini umoja tulionao leo na kujenga kesho iliyo imara zaidi."
            />
          </RevealOnScroll>
          <RevealOnScroll delay={0.1}>
            <p className="mb-4 font-mono text-caption uppercase tracking-widest text-muted">
              Malengo ya Kujifunza
            </p>
            <motion.ul
              variants={staggerContainer(0.08)}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="space-y-3"
            >
              {learningObjectives.map((obj) => (
                <motion.li key={obj} variants={fadeUp} className="flex items-start gap-3">
                  <FiCheckCircle className="mt-0.5 shrink-0 text-zanzibar" size={18} />
                  <span className="text-sm text-ink/75">{obj}</span>
                </motion.li>
              ))}
            </motion.ul>
          </RevealOnScroll>
        </Container>
      </section>

      {/* Interactive Learning Cards */}
      <section className="section-y bg-surface">
        <Container>
          <SectionTitle
            eyebrow="Anza Hapa"
            title="Njia za Kujifunza"
            align="center"
            className="mb-14"
          />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {LEARNING_CARDS.map((card, i) => (
              <LearningCard key={card.title} card={card} index={i} />
            ))}
          </div>
        </Container>
      </section>

      {/* Quick Facts */}
      <section className="on-dark section-y bg-union-700">
        <Container>
          <SectionTitle
            eyebrow="Kwa Ufupi"
            title="Ukweli wa Haraka"
            align="center"
            tone="dark"
            className="mb-12"
          />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {quickFacts.map((fact) => (
              <GlassCard key={fact.id}>
                <p className="font-mono text-xs uppercase tracking-widest text-white/50">
                  {fact.label}
                </p>
                <p className="mt-2 font-display text-lg font-semibold text-kilimanjaro">
                  {fact.value}
                </p>
              </GlassCard>
            ))}
          </div>
        </Container>
      </section>

      {/* Featured Historical Events */}
      <section className="section-y bg-ivory">
        <Container>
          <SectionTitle
            eyebrow="Yaliyoangaziwa"
            title="Matukio Muhimu ya Kihistoria"
            subtitle="Vielelezo vitatu kutoka ratiba kamili ya wakati."
            className="mb-12"
          />
          <div className="grid gap-6 sm:grid-cols-3">
            {featuredEvents.map((event, i) => (
              <RevealOnScroll
                key={event.id}
                delay={i * 0.1}
                className="rounded-lg border border-ink/5 bg-surface p-6 shadow-card"
              >
                <p className="font-mono text-2xl font-semibold text-kilimanjaro-700">
                  {event.year}
                </p>
                <h3 className="mt-2 font-display text-base font-semibold text-ink">
                  {event.title}
                </h3>
                <p className="mt-2 text-sm text-ink/60">{event.summary}</p>
              </RevealOnScroll>
            ))}
          </div>
          <div className="mt-10 flex justify-center">
            <Button to="/ratiba" variant="secondary">
              Ona Ratiba Kamili
            </Button>
          </div>
        </Container>
      </section>

      {/* Union Benefits + Interesting Facts */}
      <section className="section-y bg-surface">
        <Container className="grid gap-14 lg:grid-cols-2">
          <RevealOnScroll>
            <SectionTitle eyebrow="Faida" title="Faida za Muungano" className="mb-6" />
            <ul className="space-y-3">
              {unionBenefits.map((b) => (
                <li key={b} className="flex items-start gap-3 text-sm text-ink/75">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-zanzibar" />
                  {b}
                </li>
              ))}
            </ul>
          </RevealOnScroll>
          <RevealOnScroll delay={0.1}>
            <SectionTitle
              eyebrow="Je, Ulijua?"
              title="Mambo ya Kuvutia"
              className="mb-6"
            />
            <ul className="space-y-3">
              {interestingFacts.map((f) => (
                <li key={f} className="flex items-start gap-3 text-sm text-ink/75">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-kilimanjaro" />
                  {f}
                </li>
              ))}
            </ul>
          </RevealOnScroll>
        </Container>
      </section>

      {/* Key Personalities */}
      <section className="section-y bg-ivory">
        <Container>
          <SectionTitle
            eyebrow="Watu Muhimu"
            title="Viongozi wa Muungano"
            align="center"
            className="mb-12"
          />
          <div className="mx-auto grid max-w-2xl gap-6 sm:grid-cols-2">
            {keyPersonalities.map((person, i) => (
              <RevealOnScroll key={person.id} delay={i * 0.1} className="text-center">
                <MediaPlaceholder
                  src={person.image}
                  alt={person.name}
                  expectedPath={person.expectedPath}
                  aspect="aspect-square"
                  className="rounded-full"
                  imgClassName="rounded-full"
                />
                <p className="mt-4 font-display text-base font-semibold text-ink">
                  {person.name}
                </p>
                <p className="mt-1 text-xs text-muted">{person.role}</p>
              </RevealOnScroll>
            ))}
          </div>
        </Container>
      </section>

      {/* Call To Action */}
      <section className="section-y bg-kilimanjaro-50 text-center dark:bg-union-800">
        <Container className="max-w-xl">
          <h2 className="font-display text-heading-l font-semibold text-ink">
            Endelea na Safari ya Kujifunza
          </h2>
          <p className="mt-4 text-ink/70">
            Chunguza ratiba kamili, picha, na video za kihistoria kuendeleza uelewa wako.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Button to="/ratiba" variant="primary" size="lg">
              Ratiba ya Wakati
            </Button>
            <Button to="/picha" variant="secondary" size="lg">
              Ghala la Picha
            </Button>
          </div>
          <div className="mx-auto mt-10 max-w-xs">
            <UnionSeam />
          </div>
        </Container>
      </section>
    </PageWrapper>
  );
}
