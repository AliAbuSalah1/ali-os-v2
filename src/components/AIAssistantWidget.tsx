import React, { useState, useRef, useEffect } from 'react';
import { Bot, X, Send, Sparkles, User } from 'lucide-react';
import { useLanguageTheme } from '../context/LanguageThemeContext';

interface AIAssistantWidgetProps {
  isOpen: boolean;
  onClose: () => void;
}

interface Message {
  sender: 'bot' | 'user';
  text: string;
}

export const AIAssistantWidget: React.FC<AIAssistantWidgetProps> = ({ isOpen, onClose }) => {
  const { lang, t } = useLanguageTheme();
  const [messages, setMessages] = useState<Message[]>([
    {
      sender: 'bot',
      text: lang === 'ar'
        ? "مرحبًا! أنا المساعد الذكي لنظام علي (ALI OS). اسألني عن هندسة الذكاء الاصطناعي، المشاريع (RAG PDF، SmartSQL AI)، أو طرق التواصل."
        : "Hi, I'm Ali's OS assistant! Ask me anything about his AI engineering work, projects (RAG PDF, SmartSQL AI), skills, or contact info.",
    },
  ]);

  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, loading]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    if (isOpen) {
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSend = async (userText: string) => {
    if (!userText.trim() || loading) return;

    const userMsg = userText.trim();
    setMessages((prev) => [...prev, { sender: 'user', text: userMsg }]);
    setInput('');
    setLoading(true);

    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: userMsg }),
      });

      const data = await res.json();
      const botText = data.text || "I am Ali's AI assistant. Ask me about RAG PDF, SmartSQL, AI Pricing, or his contact information.";
      setMessages((prev) => [...prev, { sender: 'bot', text: botText }]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          sender: 'bot',
          text: lang === 'ar'
            ? "علي أبو صلاح هو مهندس ذكاء اصطناعي وطالب علوم بيانات بالكلية الجامعية (UCAS). متخصص في أنظمة LLM و RAG و SmartSQL AI والرؤية الحاسوبية. التواصل الرسمي: aliaabusalah0@gmail.com | حساب X: @alikamalsalah"
            : "Ali Abu Salah is an AI Engineer & Data Science student at UCAS. He specializes in LLMs, RAG, SmartSQL AI, and Computer Vision. Contact: aliaabusalah0@gmail.com | X: @alikamalsalah",
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const sampleChips = lang === 'ar'
    ? ["من هو علي؟", "حدثني عن RAG PDF", "ما هو SmartSQL AI؟", "تفاصيل مشروع التخرج", "كيف أتواصل مع علي؟"]
    : ["Who is Ali?", "Tell me about RAG PDF", "What is SmartSQL AI?", "Graduation project details", "How to contact Ali?"];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={t.aiAssistantTitle}
      className="fixed bottom-4 ltr:right-4 rtl:left-4 z-50 w-full max-w-sm sm:max-w-md bg-[var(--bg-surface)] border border-[var(--border-strong)] rounded-2xl shadow-2xl overflow-hidden font-mono-tech flex flex-col h-[480px]"
    >
      {/* Widget Header */}
      <div className="bg-[var(--bg-os)] px-4 py-3 border-b border-[var(--border-subtle)] flex items-center justify-between select-none">
        <div className="flex items-center gap-2.5">
          <div className="p-1.5 bg-[var(--bg-surface-2)] rounded-lg border border-[var(--border-subtle)]">
            <Bot className="w-4 h-4 text-[var(--accent-violet)]" />
          </div>
          <div>
            <div className="text-xs font-display font-bold text-[var(--text-primary)] flex items-center gap-1.5">
              <span>{t.aiAssistantTitle}</span>
              <span className="w-2 h-2 rounded-full bg-[var(--accent-lime)] animate-pulse" />
            </div>
            <div className="text-[9px] text-[var(--text-secondary)] font-mono-tech uppercase">
              {t.aiAssistantSub}
            </div>
          </div>
        </div>

        <button
          onClick={onClose}
          className="p-1 text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-surface-2)] rounded-lg transition-all cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      {/* Messages Scroll Area */}
      <div className="flex-1 p-4 overflow-y-auto space-y-3 text-xs">
        {messages.map((msg, i) => (
          <div
            key={i}
            className={`flex items-start gap-2 ${
              msg.sender === 'user' ? 'justify-end' : 'justify-start'
            }`}
          >
            {msg.sender === 'bot' && (
              <div className="w-6 h-6 rounded-lg bg-[var(--bg-surface-2)] border border-[var(--border-subtle)] flex items-center justify-center shrink-0 mt-0.5">
                <Bot className="w-3.5 h-3.5 text-[var(--accent-lime)]" />
              </div>
            )}

            <div
              className={`p-3 rounded-2xl max-w-[85%] leading-relaxed ${
                msg.sender === 'user'
                  ? 'bg-[var(--accent-lime)] text-[var(--accent-lime-text)] font-display font-bold rounded-br-none text-xs'
                  : 'bg-[var(--bg-os)] border border-[var(--border-subtle)] text-[var(--text-primary)] rounded-bl-none font-sans-body text-xs'
              }`}
            >
              {msg.text}
            </div>

            {msg.sender === 'user' && (
              <div className="w-6 h-6 rounded-lg bg-[var(--bg-surface-2)] border border-[var(--border-subtle)] flex items-center justify-center shrink-0 mt-0.5">
                <User className="w-3.5 h-3.5 text-[var(--text-primary)]" />
              </div>
            )}
          </div>
        ))}

        {loading && (
          <div className="flex items-center gap-2 text-xs text-[var(--accent-lime)] italic font-mono-tech">
            <Sparkles className="w-3.5 h-3.5 animate-spin" />
            <span>Processing query...</span>
          </div>
        )}

        <div ref={bottomRef} />
      </div>

      {/* Sample Prompt Chips */}
      <div className="px-3 py-2 bg-[var(--bg-os)] border-t border-[var(--border-subtle)] flex items-center gap-1.5 overflow-x-auto text-[10px]">
        {sampleChips.map((chip) => (
          <button
            key={chip}
            onClick={() => handleSend(chip)}
            className="px-2.5 py-1 bg-[var(--bg-surface-2)] hover:bg-[var(--bg-surface)] text-[var(--text-primary)] border border-[var(--border-subtle)] rounded-full shrink-0 cursor-pointer transition-all font-mono-tech"
          >
            {chip}
          </button>
        ))}
      </div>

      {/* Input Row */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          handleSend(input);
        }}
        className="p-3 bg-[var(--bg-os)] border-t border-[var(--border-subtle)] flex items-center gap-2"
      >
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder={t.askAssistantPlaceholder}
          className="flex-1 bg-[var(--bg-surface-2)] border border-[var(--border-subtle)] focus:border-[var(--accent-lime)] rounded-xl px-3 py-2 text-xs text-[var(--text-primary)] focus:outline-none font-sans-body"
        />
        <button
          type="submit"
          disabled={loading}
          className="p-2 bg-[var(--accent-lime)] hover:bg-[var(--accent-lime-hover)] text-[var(--accent-lime-text)] font-bold rounded-xl transition-all cursor-pointer disabled:opacity-50"
        >
          <Send className="w-3.5 h-3.5" />
        </button>
      </form>
    </div>
  );
};
