import { useEffect, useRef, useState } from 'react';
import { FaComments, FaPaperPlane, FaTimes, FaRobot } from 'react-icons/fa';
import { knowledgeBase, site } from '../../data/content';
import { answerFromKnowledge } from '../../lib/portfolioAi';

export default function AiChat() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [messages, setMessages] = useState([
    {
      role: 'assistant',
      text: `Hi! Ask me anything about ${site.firstName}'s skills, experience, or projects.`,
    },
  ]);
  const endRef = useRef(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, open]);

  async function sendMessage(e) {
    e.preventDefault();
    const question = input.trim();
    if (!question || loading) return;

    setInput('');
    setMessages((prev) => [...prev, { role: 'user', text: question }]);
    setLoading(true);

    try {
      const answer = await answerFromKnowledge(question, knowledgeBase);
      setMessages((prev) => [...prev, { role: 'assistant', text: answer }]);
    } catch {
      setMessages((prev) => [
        ...prev,
        { role: 'assistant', text: 'Sorry, try again or use the Contact section.' },
      ]);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="fixed bottom-5 right-5 z-[60] flex flex-col items-end gap-3">
      {open && (
        <div className="anim-chat w-[min(92vw,380px)] h-[470px] bg-white border border-black/8 rounded-2xl
          shadow-[0_20px_60px_rgba(15,23,42,0.18)] flex flex-col overflow-hidden">
          <div className="px-4 py-3 border-b border-black/5 flex items-center justify-between bg-[var(--accent-soft)]">
            <div className="flex items-center gap-2">
              <FaRobot className="text-[var(--accent-2)]" />
              <div>
                <p className="font-semibold text-sm text-[var(--ink)]">Ask about {site.firstName}</p>
                <p className="text-[11px] text-[var(--muted)]">Based on CV & portfolio</p>
              </div>
            </div>
            <button type="button" onClick={() => setOpen(false)} aria-label="Close" className="text-[var(--muted)]">
              <FaTimes size={14} />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-[#f8fafc]">
            {messages.map((msg, i) => (
              <div
                key={i}
                className={`max-w-[85%] rounded-2xl px-3 py-2 text-sm leading-relaxed ${
                  msg.role === 'user'
                    ? 'ml-auto bg-[var(--accent)] text-white rounded-br-md'
                    : 'mr-auto bg-white text-[var(--ink)] border border-black/5 rounded-bl-md'
                }`}
              >
                {msg.text}
              </div>
            ))}
            {loading && (
              <div className="mr-auto bg-white border border-black/5 text-[var(--muted)] text-sm rounded-2xl px-3 py-2">
                Thinking...
              </div>
            )}
            <div ref={endRef} />
          </div>

          <form onSubmit={sendMessage} className="p-3 border-t border-black/5 flex gap-2 bg-white">
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about skills, projects..."
              className="flex-1 rounded-xl border border-black/10 bg-[#f8fafc] px-3 py-2 text-sm outline-none
                focus:border-[var(--accent)]"
            />
            <button type="submit" disabled={loading} className="btn-primary w-10 h-10 rounded-xl flex items-center justify-center">
              <FaPaperPlane size={13} />
            </button>
          </form>
        </div>
      )}

      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="w-14 h-14 rounded-full btn-primary flex items-center justify-center hover:scale-110"
        aria-label="Open assistant"
      >
        {open ? <FaTimes size={18} /> : <FaComments size={18} />}
      </button>
    </div>
  );
}
