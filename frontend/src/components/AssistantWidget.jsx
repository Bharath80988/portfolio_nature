import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { api } from '../lib/api';

const CHIPS = ['Projects', 'Experience', 'Education', 'Skills', 'Contact'];

export default function AssistantWidget({ openExternal, onToggleExternal }) {
  const [internalOpen, setInternalOpen] = useState(false);
  const open = typeof openExternal === 'boolean' ? openExternal : internalOpen;
  const setOpen = onToggleExternal || setInternalOpen;

  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [messages, setMessages] = useState([
    { role: 'bot', text: 'Ask about Bharath’s projects, SecureKloud, Ashok Leyland, or stack.' },
  ]);

  async function ask(query) {
    const q = query.trim();
    if (!q || loading) return;
    setMessages((prev) => [...prev, { role: 'user', text: q }]);
    setLoading(true);
    try {
      const res = await api.askAssistant(q);
      setMessages((prev) => [...prev, { role: 'bot', text: res.text }]);
    } catch {
      setMessages((prev) => [...prev, { role: 'bot', text: 'Studio Guide is offline.' }]);
    } finally {
      setLoading(false);
    }
  }

  function handleSubmit(e) {
    e.preventDefault();
    if (!input.trim()) return;
    const val = input;
    setInput('');
    ask(val);
  }

  return (
    <div className="fixed bottom-16 md:bottom-6 left-4 md:left-6 z-50 flex flex-col items-start gap-2.5">
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 8 }}
            transition={{ duration: 0.18 }}
            style={{ transformOrigin: 'bottom left' }}
            className="w-[320px] sm:w-[360px] bg-light-surface border border-light-outline-variant rounded-xl overflow-hidden shadow-xl"
          >
            <div className="bg-light-primary text-light-on-primary px-4 py-2.5 flex items-center justify-between">
              <span className="font-label text-label-md font-semibold">
                Studio Guide (Python SLM)
              </span>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close"
                className="inline-flex items-center justify-center w-6 h-6 rounded-full hover:bg-light-primary-container transition-colors"
              >
                <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                  close
                </span>
              </button>
            </div>

            <div className="p-3.5 max-h-60 overflow-y-auto flex flex-col gap-2 text-xs bg-light-surface-container-low/40">
              {messages.map((m, i) => (
                <div
                  key={i}
                  className={
                    m.role === 'user'
                      ? 'self-end bg-light-primary text-light-on-primary px-3 py-2 rounded-xl max-w-[85%] whitespace-pre-line font-body'
                      : 'self-start bg-light-surface-container-lowest text-light-on-surface border border-light-outline-variant px-3 py-2 rounded-xl max-w-[90%] whitespace-pre-line font-body'
                  }
                >
                  {m.text}
                </div>
              ))}
            </div>

            <div className="px-3 py-2 border-t border-light-outline-variant/70 flex flex-wrap gap-1.5 bg-light-surface">
              {CHIPS.map((c) => (
                <button
                  key={c}
                  type="button"
                  onClick={() => ask(c)}
                  className="px-2.5 py-0.5 rounded-full bg-light-surface-container-low border border-light-outline-variant font-label text-[11px] text-light-on-surface hover:border-light-secondary transition-colors"
                >
                  {c}
                </button>
              ))}
            </div>

            <form
              onSubmit={handleSubmit}
              className="p-2.5 border-t border-light-outline-variant/70 flex gap-2 bg-light-surface"
            >
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask a question..."
                className="flex-1 px-3 py-1.5 rounded-full bg-light-surface-container-lowest border border-light-outline-variant text-xs text-light-on-surface placeholder:text-light-outline focus:outline-none focus:border-light-primary"
              />
              <button
                type="submit"
                disabled={loading}
                className="pressable px-3.5 py-1.5 rounded-full bg-light-secondary text-light-on-secondary text-xs font-label font-semibold hover:bg-light-on-secondary-container"
              >
                Send
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      <button
        type="button"
        onClick={() => setOpen(!open)}
        className="pressable px-4 py-2.5 rounded-full bg-light-primary text-light-on-primary font-label text-label-md shadow-lg flex items-center gap-2 hover:bg-light-primary-container"
      >
        <span className="material-symbols-outlined text-body-lg" aria-hidden="true">
          chat
        </span>
        <span>Studio Guide</span>
      </button>
    </div>
  );
}
