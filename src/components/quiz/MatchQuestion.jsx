import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { FiCheck, FiX } from 'react-icons/fi';

/**
 * MatchQuestion — "match events" question type.
 *
 * Interaction today: click a left item, then click its matching right
 * item. The underlying data shape (`question.pairs: [{ left, right }]`)
 * is intentionally drag-and-drop-ready — a future upgrade can swap this
 * click-to-pair UI for real HTML5 drag-and-drop / a library like dnd-kit
 * without changing quizQuestions.js or the scoring logic in QuizPlay.
 */
export default function MatchQuestion({ question, matches, onMatchesChange, revealed }) {
  const [selectedLeft, setSelectedLeft] = useState(null);

  const rightOptions = useMemo(
    () => question.pairs.map((p) => p.right),
    [question.pairs]
  );

  function selectLeft(left) {
    if (revealed) return;
    setSelectedLeft(left);
  }

  function selectRight(right) {
    if (revealed || !selectedLeft) return;
    onMatchesChange({ ...matches, [selectedLeft]: right });
    setSelectedLeft(null);
  }

  return (
    <div className="grid gap-6 sm:grid-cols-2">
      <div className="space-y-2">
        <p className="font-mono text-[11px] uppercase tracking-wide text-muted">
          Taasisi
        </p>
        {question.pairs.map((pair) => {
          const isMatched = Boolean(matches[pair.left]);
          const isCorrect = matches[pair.left] === pair.right;
          let classes = 'border-ink/10 hover:border-zanzibar';
          if (selectedLeft === pair.left) classes = 'border-zanzibar bg-zanzibar/10';
          if (revealed)
            classes = isCorrect
              ? 'border-success bg-success/10'
              : 'border-error bg-error/10';
          else if (isMatched) classes = 'border-kilimanjaro bg-kilimanjaro/10';

          return (
            <button
              key={pair.left}
              type="button"
              onClick={() => selectLeft(pair.left)}
              disabled={revealed}
              className={`flex w-full items-center justify-between rounded-lg border-2 px-4 py-3 text-left text-sm font-medium transition-colors ${classes}`}
            >
              {pair.left}
              {revealed && (isCorrect ? <FiCheck /> : <FiX />)}
            </button>
          );
        })}
      </div>

      <div className="space-y-2">
        <p className="font-mono text-[11px] uppercase tracking-wide text-muted">
          Majukumu
        </p>
        {rightOptions.map((right) => {
          const takenBy = Object.entries(matches).find(([, v]) => v === right)?.[0];
          return (
            <motion.button
              key={right}
              type="button"
              whileTap={{ scale: revealed ? 1 : 0.98 }}
              onClick={() => selectRight(right)}
              disabled={revealed || Boolean(takenBy)}
              className={`w-full rounded-lg border-2 px-4 py-3 text-left text-sm transition-colors ${
                takenBy
                  ? 'border-kilimanjaro bg-kilimanjaro/5 text-ink/50'
                  : 'border-ink/10 hover:border-zanzibar'
              }`}
            >
              {right}
            </motion.button>
          );
        })}
      </div>
    </div>
  );
}
