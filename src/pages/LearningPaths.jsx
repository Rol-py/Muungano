import { Link } from 'react-router-dom';
import { FiArrowRight, FiCheckCircle } from 'react-icons/fi';
import PageWrapper from '../components/common/PageWrapper.jsx';
import Container from '../components/common/Container.jsx';
import SectionTitle from '../components/common/SectionTitle.jsx';
import RevealOnScroll from '../components/common/RevealOnScroll.jsx';
import { learningPaths } from '../data/learningPaths.js';

export default function LearningPaths() {
  return (
    <PageWrapper>
      <section className="section-y bg-ivory pt-32">
        <Container className="max-w-3xl text-center">
          <SectionTitle
            eyebrow="Njia za Kujifunza"
            title="Chagua Njia Yako"
            subtitle="Mfuatano uliopangwa wa maudhui kukusaidia kujifunza kwa mpangilio bora."
            align="center"
            className="mx-auto"
          />
        </Container>
      </section>

      <section className="section-y bg-surface pt-0">
        <Container className="mx-auto max-w-3xl space-y-8">
          {learningPaths.map((path, pi) => (
            <RevealOnScroll
              key={path.id}
              delay={pi * 0.08}
              className="rounded-xl border border-ink/5 bg-ivory p-6 shadow-card sm:p-8"
            >
              <h3 className="font-display text-lg font-semibold text-ink">
                {path.title}
              </h3>
              <p className="mt-1 font-mono text-[11px] uppercase tracking-wide text-muted">
                {path.titleEn}
              </p>
              <p className="mt-3 text-sm text-ink/70">{path.description}</p>

              <ol className="mt-6 space-y-3">
                {path.steps.map((step, i) => (
                  <li key={step.path}>
                    <Link
                      to={step.path}
                      className="flex items-center gap-3 rounded-lg border border-ink/10 bg-surface px-4 py-3 text-sm font-medium text-ink transition-colors hover:border-kilimanjaro"
                    >
                      <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-zanzibar/10 font-mono text-xs text-zanzibar">
                        {i + 1}
                      </span>
                      <span className="flex-1">{step.label}</span>
                      <FiArrowRight size={14} className="shrink-0 text-muted" />
                    </Link>
                  </li>
                ))}
              </ol>
              <p className="mt-4 flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wide text-success">
                <FiCheckCircle size={12} /> Hatua {path.steps.length} zilizopangwa
              </p>
            </RevealOnScroll>
          ))}
        </Container>
      </section>
    </PageWrapper>
  );
}
