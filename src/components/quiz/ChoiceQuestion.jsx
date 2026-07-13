import { motion } from 'framer-motion';
import { FiCheck, FiX } from 'react-icons/fi';
import MediaPlaceholder from '../common/MediaPlaceholder.jsx';

/**
 * ChoiceQuestion — handles the 'multiple-choice', 'timeline', and 'image'
 * question types, since all three boil down to "pick the correct option
 * from a list" with slightly different framing/prompt copy. `image`
 * questions additionally render a MediaPlaceholder above the options.
 */
export default function ChoiceQuestion({ question, selectedIndex, onSelect, revealed }) {
  return (
    <div>
      {question.type === 'image' && (
        <div className="mb-5">
          <MediaPlaceholder
            src={question.image}
            alt={question.imageAlt}
            expectedPath={`/images/timeline/${question.id}.jpg`}
            aspect="aspect-[16/9]"
          />
        </div>
      )}
      <div className="grid gap-3 sm:grid-cols-2">
        {question.options.map((option, i) => {
          const isSelected = selectedIndex === i;
          const isCorrect = i === question.correctIndex;
          let stateClasses = 'border-ink/10 hover:border-zanzibar hover:bg-zanzibar/5';

          if (revealed) {
            if (isCorrect) stateClasses = 'border-success bg-success/10 text-success';
            else if (isSelected) stateClasses = 'border-error bg-error/10 text-error';
            else stateClasses = 'border-ink/10 opacity-50';
          } else if (isSelected) {
            stateClasses = 'border-zanzibar bg-zanzibar/10';
          }

          return (
            <motion.button
              key={option}
              type="button"
              disabled={revealed}
              onClick={() => onSelect(i)}
              whileTap={{ scale: revealed ? 1 : 0.98 }}
              className={`flex items-center justify-between gap-2 rounded-lg border-2 px-4 py-3.5 text-left text-sm font-medium transition-colors duration-300 ${stateClasses}`}
            >
              {option}
              {revealed && isCorrect && (
                <FiCheck className="shrink-0" aria-hidden="true" />
              )}
              {revealed && isSelected && !isCorrect && (
                <FiX className="shrink-0" aria-hidden="true" />
              )}
            </motion.button>
          );
        })}
      </div>
    </div>
  );
}
