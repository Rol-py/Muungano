import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { FiMessageCircle, FiX, FiSend, FiMic, FiClock } from 'react-icons/fi';
import ChatMessage from './ChatMessage.jsx';
import TypingIndicator from './TypingIndicator.jsx';
import { answerQuery, CHAT_CATEGORIES, questionsForCategory } from './knowledgeEngine.js';
import { useLocalStorage } from '../../hooks/useLocalStorage.js';

const WELCOME_MESSAGE = {
  role: 'assistant',
  text: 'Habari! Mimi ni Msaidizi wa MuunganoAI. Niulize chochote kuhusu Muungano wa Tanganyika na Zanzibar, au chagua mada hapo chini.',
};

export default function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([WELCOME_MESSAGE]);
  const [input, setInput] = useState('');
  const [typing, setTyping] = useState(false);
  const [activeCategory, setActiveCategory] = useState(null);
  const [recentQuestions, setRecentQuestions] = useLocalStorage(
    'chat-recent-questions',
    []
  );
  const scrollRef = useRef(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, typing]);

  function pushUserMessage(text) {
    setMessages((prev) => [...prev, { role: 'user', text }]);
    setRecentQuestions((prev) => [text, ...prev.filter((q) => q !== text)].slice(0, 5));
    setTyping(true);

    // Simulated "thinking" delay keeps the offline bot feeling alive and
    // makes the architecture trivially swappable for a real async API call.
    setTimeout(() => {
      const { answer, suggestions } = answerQuery(text);
      setMessages((prev) => [
        ...prev,
        {
          role: 'assistant',
          text: answer,
          suggestions: suggestions?.map((s) => s.question),
        },
      ]);
      setTyping(false);
    }, 650);
  }

  function handleSubmit(e) {
    e.preventDefault();
    const trimmed = input.trim();
    if (!trimmed) return;
    pushUserMessage(trimmed);
    setInput('');
  }

  const categoryQuestions = activeCategory ? questionsForCategory(activeCategory) : [];

  return (
    <>
      <motion.button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-label={open ? 'Funga Msaidizi wa AI' : 'Fungua Msaidizi wa AI'}
        aria-expanded={open}
        whileHover={{ scale: 1.06 }}
        whileTap={{ scale: 0.94 }}
        className="fixed bottom-6 left-6 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-kilimanjaro text-union shadow-raised sm:bottom-8 sm:left-8"
      >
        {open ? <FiX size={22} /> : <FiMessageCircle size={22} />}
      </motion.button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 24, scale: 0.96 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            role="dialog"
            aria-label="Msaidizi wa AI wa MuunganoAI"
            className="fixed inset-x-4 bottom-24 z-40 flex max-h-[70vh] flex-col overflow-hidden rounded-xl border border-ink/5 bg-surface shadow-raised sm:inset-x-auto sm:bottom-28 sm:left-8 sm:w-96"
          >
            {/* Header */}
            <div className="on-dark flex items-center gap-3 bg-union-700 px-4 py-4">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-kilimanjaro font-display text-base font-bold text-union">
                M
              </span>
              <div>
                <p className="font-display text-sm font-semibold text-white">
                  Msaidizi wa MuunganoAI
                </p>
                <p className="font-mono text-[11px] uppercase tracking-wide text-white/50">
                  Mfumo wa Maarifa wa Ndani (Offline)
                </p>
              </div>
            </div>

            {/* Category chips */}
            <div className="flex gap-2 overflow-x-auto border-b border-ink/10 px-4 py-3">
              {CHAT_CATEGORIES.map((cat) => (
                <button
                  key={cat.value}
                  type="button"
                  onClick={() =>
                    setActiveCategory((c) => (c === cat.value ? null : cat.value))
                  }
                  className={`shrink-0 whitespace-nowrap rounded-pill px-3 py-1.5 font-mono text-[11px] uppercase tracking-wide transition-colors ${
                    activeCategory === cat.value
                      ? 'bg-union text-white'
                      : 'bg-ink/5 text-ink/60 hover:bg-ink/10'
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>

            {activeCategory && (
              <div className="border-b border-ink/10 px-4 py-3">
                <p className="mb-2 font-mono text-[11px] uppercase tracking-wide text-muted">
                  Maswali Yanayopendekezwa
                </p>
                <div className="flex flex-col gap-1.5">
                  {categoryQuestions.map((q) => (
                    <button
                      key={q.id}
                      type="button"
                      onClick={() => {
                        pushUserMessage(q.question);
                        setActiveCategory(null);
                      }}
                      className="rounded px-2 py-1.5 text-left text-xs text-zanzibar hover:bg-zanzibar/5"
                    >
                      {q.question}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Messages */}
            <div ref={scrollRef} className="flex-1 space-y-4 overflow-y-auto px-4 py-4">
              {messages.map((m, i) => (
                <div key={i}>
                  <ChatMessage role={m.role} text={m.text} />
                  {m.suggestions?.length > 0 && (
                    <div className="ml-9 mt-2 flex flex-wrap gap-1.5">
                      {m.suggestions.map((s) => (
                        <button
                          key={s}
                          type="button"
                          onClick={() => pushUserMessage(s)}
                          className="rounded-pill border border-zanzibar/30 px-2.5 py-1 text-[11px] text-zanzibar hover:bg-zanzibar/5"
                        >
                          {s}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              ))}
              {typing && <TypingIndicator />}
            </div>

            {/* Recent questions */}
            {recentQuestions.length > 0 && (
              <div className="flex gap-2 overflow-x-auto border-t border-ink/10 px-4 py-2">
                <FiClock
                  size={13}
                  className="mt-1 shrink-0 text-muted"
                  aria-hidden="true"
                />
                {recentQuestions.map((q) => (
                  <button
                    key={q}
                    type="button"
                    onClick={() => pushUserMessage(q)}
                    className="shrink-0 whitespace-nowrap rounded-pill bg-ink/5 px-2.5 py-1 text-[11px] text-ink/60 hover:bg-ink/10"
                  >
                    {q}
                  </button>
                ))}
              </div>
            )}

            {/* Input */}
            <form
              onSubmit={handleSubmit}
              className="flex items-center gap-2 border-t border-ink/10 p-3"
            >
              <button
                type="button"
                aria-label="Tuma sauti (bado haipatikani)"
                title="Kipengele cha sauti kitaongezwa baadaye"
                disabled
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-muted disabled:opacity-40"
              >
                <FiMic size={16} />
              </button>
              <label htmlFor="chat-input" className="sr-only">
                Andika ujumbe wako
              </label>
              <input
                id="chat-input"
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Andika swali lako..."
                className="min-w-0 flex-1 rounded-pill border border-ink/10 bg-ivory px-3.5 py-2 text-sm focus:border-zanzibar focus:outline-none"
              />
              <button
                type="submit"
                aria-label="Tuma ujumbe"
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-kilimanjaro text-union hover:bg-kilimanjaro-400"
              >
                <FiSend size={15} />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
