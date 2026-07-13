import { motion } from 'framer-motion';
import { FiCheck, FiX } from 'react-icons/fi';

export default function TrueFalseQuestion({
  question,
  selectedValue,
  onSelect,
  revealed,
}) {
  const options = [
    { value: true, label: 'Kweli' },
    { value: false, label: 'Si Kweli' },
  ];

  return (
    <div className="grid grid-cols-2 gap-4">
      {options.map((opt) => {
        const isSelected = selectedValue === opt.value;
        const isCorrect = opt.value === question.correctAnswer;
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
            key={opt.label}
            type="button"
            disabled={revealed}
            onClick={() => onSelect(opt.value)}
            whileTap={{ scale: revealed ? 1 : 0.97 }}
            className={`flex flex-col items-center gap-2 rounded-lg border-2 px-4 py-6 text-base font-semibold transition-colors duration-300 ${stateClasses}`}
          >
            {opt.label}
            {revealed && isCorrect && <FiCheck aria-hidden="true" />}
            {revealed && isSelected && !isCorrect && <FiX aria-hidden="true" />}
          </motion.button>
        );
      })}
    </div>
  );
}
