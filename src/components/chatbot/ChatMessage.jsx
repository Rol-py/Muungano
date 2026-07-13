import { motion } from 'framer-motion';
import { FiUser } from 'react-icons/fi';

export default function ChatMessage({ role, text }) {
  const isUser = role === 'user';

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25 }}
      className={`flex items-end gap-2 ${isUser ? 'flex-row-reverse' : ''}`}
    >
      <span
        className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-xs font-bold ${
          isUser ? 'bg-union text-white' : 'bg-kilimanjaro text-union'
        }`}
        aria-hidden="true"
      >
        {isUser ? <FiUser size={13} /> : 'M'}
      </span>
      <p
        className={`max-w-[80%] rounded-lg px-3.5 py-2.5 text-sm leading-relaxed ${
          isUser ? 'bg-union text-white' : 'bg-ink/5 text-ink/85'
        }`}
      >
        {text}
      </p>
    </motion.div>
  );
}
