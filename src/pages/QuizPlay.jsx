import { useEffect, useMemo, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { FiClock, FiHelpCircle, FiArrowRight, FiArrowLeft } from 'react-icons/fi';
import PageWrapper from '../components/common/PageWrapper.jsx';
import Container from '../components/common/Container.jsx';
import QuizProgressBar from '../components/quiz/QuizProgressBar.jsx';
import ChoiceQuestion from '../components/quiz/ChoiceQuestion.jsx';
import TrueFalseQuestion from '../components/quiz/TrueFalseQuestion.jsx';
import MatchQuestion from '../components/quiz/MatchQuestion.jsx';
import QuizResultSummary from '../components/quiz/QuizResultSummary.jsx';
import Confetti from '../components/quiz/Confetti.jsx';
import Button from '../components/buttons/Button.jsx';
import { quizzes } from '../data/quizQuestions.js';
import { useProgress } from '../contexts/ProgressContext.jsx';
import { useNotifications } from '../contexts/NotificationContext.jsx';

function isCorrect(question, response) {
  if (!response) return false;
  if (question.type === 'true-false') return response.value === question.correctAnswer;
  if (question.type === 'match') {
    return question.pairs.every((p) => response.matches?.[p.left] === p.right);
  }
  // multiple-choice, timeline, image
  return response.index === question.correctIndex;
}

export default function QuizPlay() {
  const { quizId } = useParams();
  const quiz = useMemo(() => quizzes.find((q) => q.id === quizId), [quizId]);
  const { recordQuizResult } = useProgress();
  const { notify } = useNotifications();

  const [currentIndex, setCurrentIndex] = useState(0);
  const [responses, setResponses] = useState({});
  const [revealed, setRevealed] = useState(false);
  const [showHint, setShowHint] = useState(false);
  const [timeLeft, setTimeLeft] = useState(quiz?.timePerQuestion ?? 30);
  const [finished, setFinished] = useState(false);
  const [reviewing, setReviewing] = useState(false);
  const [result, setResult] = useState(null);

  const question = quiz?.questions[currentIndex];

  useEffect(() => {
    setTimeLeft(quiz?.timePerQuestion ?? 30);
    setShowHint(false);
  }, [currentIndex, quiz]);

  useEffect(() => {
    if (revealed || finished || !quiz) return undefined;
    if (timeLeft <= 0) {
      setRevealed(true);
      return undefined;
    }
    const t = setTimeout(() => setTimeLeft((s) => s - 1), 1000);
    return () => clearTimeout(t);
  }, [timeLeft, revealed, finished, quiz]);

  if (!quiz) {
    return (
      <PageWrapper className="section-y pt-32 text-center">
        <Container>
          <p className="text-ink/70">Jaribio halikupatikana.</p>
          <Link to="/jaribio" className="mt-4 inline-block text-zanzibar hover:underline">
            Rudi kwenye Majaribio
          </Link>
        </Container>
      </PageWrapper>
    );
  }

  function updateResponse(patch) {
    setResponses((prev) => ({
      ...prev,
      [question.id]: { ...prev[question.id], ...patch },
    }));
  }

  function handleSubmitAnswer() {
    setRevealed(true);
  }

  function handleNext() {
    if (currentIndex < quiz.questions.length - 1) {
      setCurrentIndex((i) => i + 1);
      setRevealed(false);
      return;
    }

    // Finish quiz
    const score = quiz.questions.reduce(
      (sum, q) => sum + (isCorrect(q, responses[q.id]) ? 1 : 0),
      0
    );
    const total = quiz.questions.length;
    const percentage = Math.round((score / total) * 100);
    const passed = percentage >= quiz.passPercentage;
    const finalResult = {
      quizId: quiz.id,
      score,
      total,
      percentage,
      passed,
      date: new Date().toISOString(),
    };

    setResult(finalResult);
    setFinished(true);
    recordQuizResult(finalResult);
    notify({
      title: passed ? 'Umefaulu Jaribio!' : 'Jaribio Limekamilika',
      body: `${quiz.title} — alama ${percentage}%`,
      tone: passed ? 'achievement' : 'info',
    });
  }

  function handleRetry() {
    setCurrentIndex(0);
    setResponses({});
    setRevealed(false);
    setFinished(false);
    setReviewing(false);
    setResult(null);
  }

  const response = responses[question?.id];
  const hasAnswer =
    question?.type === 'match'
      ? question.pairs.every((p) => response?.matches?.[p.left])
      : question?.type === 'true-false'
        ? typeof response?.value === 'boolean'
        : typeof response?.index === 'number';

  if (finished && !reviewing) {
    return (
      <PageWrapper className="section-y pt-32">
        {result.passed && <Confetti />}
        <Container>
          <QuizResultSummary
            result={result}
            quiz={quiz}
            onRetry={handleRetry}
            onReview={() => setReviewing(true)}
          />
        </Container>
      </PageWrapper>
    );
  }

  if (finished && reviewing) {
    return (
      <PageWrapper className="section-y pt-32">
        <Container className="mx-auto max-w-2xl">
          <h2 className="font-display text-heading-m font-semibold text-ink">
            Pitia Majibu Yako
          </h2>
          <div className="mt-6 space-y-4">
            {quiz.questions.map((q, i) => {
              const r = responses[q.id];
              const correct = isCorrect(q, r);
              return (
                <div
                  key={q.id}
                  className={`rounded-lg border-2 p-5 ${
                    correct
                      ? 'border-success/30 bg-success/5'
                      : 'border-error/30 bg-error/5'
                  }`}
                >
                  <p className="font-mono text-[11px] uppercase tracking-wide text-muted">
                    Swali {i + 1}
                  </p>
                  <p className="mt-1 font-display text-sm font-semibold text-ink">
                    {q.prompt}
                  </p>
                  <p className="mt-2 text-xs text-ink/60">
                    {correct ? 'Umejibu kwa usahihi.' : 'Jibu halikuwa sahihi.'}
                  </p>
                </div>
              );
            })}
          </div>
          <div className="mt-8 flex justify-center gap-3">
            <Button variant="secondary" onClick={handleRetry}>
              Jaribu Tena
            </Button>
            <Link
              to="/jaribio"
              className="inline-flex items-center gap-2 rounded-pill border-2 border-ink/15 px-6 py-3 text-sm font-semibold text-ink hover:border-kilimanjaro"
            >
              Majaribio Mengine
            </Link>
          </div>
        </Container>
      </PageWrapper>
    );
  }

  return (
    <PageWrapper className="section-y pt-32">
      <Container className="mx-auto max-w-2xl">
        <QuizProgressBar current={currentIndex + 1} total={quiz.questions.length} />

        <div className="mt-8 flex items-center justify-between">
          <span
            className={`flex items-center gap-1.5 font-mono text-sm font-semibold ${
              timeLeft <= 5 ? 'text-error' : 'text-ink/60'
            }`}
          >
            <FiClock size={15} /> {timeLeft}s
          </span>
          {question.hint && (
            <button
              type="button"
              onClick={() => setShowHint((v) => !v)}
              className="flex items-center gap-1.5 font-mono text-xs font-semibold uppercase tracking-wide text-zanzibar hover:text-zanzibar-700"
            >
              <FiHelpCircle size={14} /> Kidokezo
            </button>
          )}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={question.id}
            initial={{ opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -24 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="mt-4 rounded-xl border border-ink/5 bg-surface p-6 shadow-card sm:p-8"
          >
            <h2 className="font-display text-lg font-semibold text-ink sm:text-xl">
              {question.prompt}
            </h2>

            {showHint && !revealed && (
              <p className="mt-2 rounded bg-kilimanjaro/10 px-3 py-2 text-xs text-kilimanjaro-700">
                💡 {question.hint}
              </p>
            )}

            <div className="mt-6">
              {(question.type === 'multiple-choice' ||
                question.type === 'timeline' ||
                question.type === 'image') && (
                <ChoiceQuestion
                  question={question}
                  selectedIndex={response?.index}
                  onSelect={(i) => updateResponse({ index: i })}
                  revealed={revealed}
                />
              )}
              {question.type === 'true-false' && (
                <TrueFalseQuestion
                  question={question}
                  selectedValue={response?.value}
                  onSelect={(v) => updateResponse({ value: v })}
                  revealed={revealed}
                />
              )}
              {question.type === 'match' && (
                <MatchQuestion
                  question={question}
                  matches={response?.matches ?? {}}
                  onMatchesChange={(m) => updateResponse({ matches: m })}
                  revealed={revealed}
                />
              )}
            </div>
          </motion.div>
        </AnimatePresence>

        <div className="mt-6 flex justify-end gap-3">
          {!revealed ? (
            <Button variant="primary" disabled={!hasAnswer} onClick={handleSubmitAnswer}>
              Wasilisha Jibu
            </Button>
          ) : (
            <Button variant="primary" onClick={handleNext}>
              {currentIndex < quiz.questions.length - 1
                ? 'Swali Linalofuata'
                : 'Maliza Jaribio'}
              <FiArrowRight size={15} />
            </Button>
          )}
        </div>

        <Link
          to="/jaribio"
          className="mt-8 inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-wide text-muted hover:text-ink"
        >
          <FiArrowLeft size={12} /> Toka kwenye Jaribio
        </Link>
      </Container>
    </PageWrapper>
  );
}
