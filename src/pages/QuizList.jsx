import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { FiClock, FiHelpCircle, FiArrowRight } from 'react-icons/fi';
import PageWrapper from '../components/common/PageWrapper.jsx';
import Container from '../components/common/Container.jsx';
import SectionTitle from '../components/common/SectionTitle.jsx';
import FilterChips from '../components/common/FilterChips.jsx';
import RevealOnScroll from '../components/common/RevealOnScroll.jsx';
import EmptyState from '../components/common/EmptyState.jsx';
import { quizzes, QUIZ_CATEGORIES, DIFFICULTIES } from '../data/quizQuestions.js';
import { useProgress } from '../contexts/ProgressContext.jsx';

const CATEGORY_FILTERS = [{ value: 'all', label: 'Zote' }, ...QUIZ_CATEGORIES];
const DIFFICULTY_LABEL = Object.fromEntries(DIFFICULTIES.map((d) => [d.value, d.label]));

export default function QuizList() {
  const [category, setCategory] = useState('all');
  const { progress } = useProgress();

  const filtered = useMemo(
    () => quizzes.filter((q) => category === 'all' || q.category === category),
    [category]
  );

  const bestResultFor = (quizId) => {
    const results = progress.quizResults.filter((r) => r.quizId === quizId);
    if (results.length === 0) return null;
    return results.reduce(
      (best, r) => (r.percentage > best.percentage ? r : best),
      results[0]
    );
  };

  return (
    <PageWrapper>
      <section className="section-y bg-ivory pt-32">
        <Container className="max-w-3xl text-center">
          <SectionTitle
            eyebrow="Majaribio"
            title="Pima Uelewa Wako"
            subtitle="Chagua jaribio kulingana na mada unayotaka kujipima — na pata alama (XP) kwa kila jaribio."
            align="center"
            className="mx-auto"
          />
        </Container>
      </section>

      <section className="section-y bg-surface pt-0">
        <Container>
          <FilterChips
            options={CATEGORY_FILTERS}
            active={category}
            onChange={setCategory}
            className="mb-10"
          />

          {filtered.length === 0 ? (
            <EmptyState
              icon={FiHelpCircle}
              title="Hakuna Jaribio Katika Kundi Hili"
              message="Chagua kundi lingine kuona majaribio yaliyopo."
            />
          ) : (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {filtered.map((quiz, i) => {
                const best = bestResultFor(quiz.id);
                return (
                  <RevealOnScroll
                    key={quiz.id}
                    delay={i * 0.06}
                    className="flex flex-col rounded-lg border border-ink/5 bg-ivory p-6 shadow-card"
                  >
                    <div className="flex items-center justify-between">
                      <span className="rounded-pill bg-union/10 px-3 py-1 font-mono text-[11px] uppercase tracking-wide text-union">
                        {DIFFICULTY_LABEL[quiz.difficulty]}
                      </span>
                      <span className="flex items-center gap-1 font-mono text-[11px] text-muted">
                        <FiHelpCircle size={12} /> {quiz.questions.length} maswali
                      </span>
                    </div>
                    <h3 className="mt-4 font-display text-lg font-semibold text-ink">
                      {quiz.title}
                    </h3>
                    <p className="mt-2 flex-1 text-sm text-ink/60">{quiz.description}</p>

                    <div className="mt-4 flex items-center gap-1.5 font-mono text-[11px] text-muted">
                      <FiClock size={12} /> {quiz.timePerQuestion}s / swali
                    </div>

                    {best && (
                      <p className="mt-2 font-mono text-[11px] uppercase tracking-wide text-zanzibar-700">
                        Alama bora: {best.percentage}% {best.passed ? '✓' : ''}
                      </p>
                    )}

                    <Link
                      to={`/jaribio/${quiz.id}`}
                      className="mt-5 inline-flex items-center justify-center gap-2 rounded-pill bg-kilimanjaro px-5 py-2.5 font-body text-sm font-semibold text-union transition-colors hover:bg-kilimanjaro-400"
                    >
                      Anza Jaribio <FiArrowRight size={14} />
                    </Link>
                  </RevealOnScroll>
                );
              })}
            </div>
          )}
        </Container>
      </section>
    </PageWrapper>
  );
}
