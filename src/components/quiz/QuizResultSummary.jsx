import { motion } from 'framer-motion';
import { FiRotateCcw, FiShare2, FiCheckCircle, FiXCircle } from 'react-icons/fi';
import Button from '../buttons/Button.jsx';

export default function QuizResultSummary({ result, quiz, onRetry, onReview }) {
  const { score, total, percentage, passed } = result;

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="mx-auto max-w-lg rounded-xl border border-ink/5 bg-surface p-8 text-center shadow-raised"
    >
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ type: 'spring', stiffness: 260, damping: 16, delay: 0.1 }}
        className={`mx-auto flex h-16 w-16 items-center justify-center rounded-full ${
          passed ? 'bg-success/15 text-success' : 'bg-error/15 text-error'
        }`}
      >
        {passed ? <FiCheckCircle size={30} /> : <FiXCircle size={30} />}
      </motion.div>

      <h2 className="mt-5 font-display text-heading-m font-semibold text-ink">
        {passed ? 'Hongera! Umefaulu' : 'Jaribu Tena'}
      </h2>
      <p className="mt-2 text-sm text-ink/60">{quiz.title}</p>

      <p className="mt-6 font-mono text-4xl font-semibold text-kilimanjaro-700">
        {percentage}%
      </p>
      <p className="mt-1 text-sm text-ink/60">
        Ulipata {score} kati ya {total} sahihi — kiwango cha kufaulu ni{' '}
        {quiz.passPercentage}%.
      </p>

      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Button variant="secondary" size="md" onClick={onReview}>
          Pitia Majibu
        </Button>
        <Button
          variant="outline"
          size="md"
          onClick={onRetry}
          className="!text-ink !border-ink/20"
        >
          <FiRotateCcw size={15} /> Jaribu Tena
        </Button>
        <button
          type="button"
          title="Kipengele cha kushirikisha alama kitaongezwa baadaye"
          disabled
          className="inline-flex items-center gap-2 rounded-pill px-6 py-3 text-sm font-semibold text-muted disabled:cursor-not-allowed"
        >
          <FiShare2 size={15} /> Shirikisha
        </button>
      </div>
    </motion.div>
  );
}
