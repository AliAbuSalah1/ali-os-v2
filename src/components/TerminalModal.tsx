import React, { useState, useRef, useEffect } from 'react';
import { Terminal as TerminalIcon, X, CornerDownLeft } from 'lucide-react';
import { PROFILE_DATA, PROJECTS } from '../data/portfolioData';
import { useLanguageTheme } from '../context/LanguageThemeContext';

interface TerminalModalProps {
  onClose: () => void;
}

interface CommandHistory {
  cmd: string;
  output: React.ReactNode;
}

export const TerminalModal: React.FC<TerminalModalProps> = ({ onClose }) => {
  const { lang, t } = useLanguageTheme();
  const [inputVal, setInputVal] = useState('');
  const [history, setHistory] = useState<CommandHistory[]>([]);

  const inputRef = useRef<HTMLInputElement>(null);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setHistory([
      {
        cmd: 'whoami',
        output: (
          <div className="text-[var(--accent-lime)] font-mono-tech">
            {lang === 'ar'
              ? 'علي أبو صلاح — مهندس ذكاء اصطناعي وأخصائي علم بيانات @ الكلية الجامعية (UCAS)'
              : 'ali_abu_salah — AI Engineer & Data Science Specialist @ UCAS'}
          </div>
        ),
      },
      {
        cmd: 'cat status.txt',
        output: (
          <div className="text-[var(--accent-emerald)] font-mono-tech">
            {lang === 'ar' ? (
              <>
                ● الحالة: متصل وجاهز للفرص والمشاريع
                <br />
                ● التركيز: النماذج اللغوية (LLMs)، الـ RAG، الرؤية الحاسوبية (YOLO12)، و SmartSQL AI
              </>
            ) : (
              <>
                ● STATUS: ONLINE & AVAILABLE FOR OPPORTUNITIES
                <br />
                ● FOCUS: LLMs, RAG, Computer Vision (YOLO12), SmartSQL AI
              </>
            )}
          </div>
        ),
      },
    ]);
  }, [lang]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  useEffect(() => {
    setTimeout(() => {
      inputRef.current?.focus();
    }, 100);
  }, []);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [history]);

  const handleCommand = (e: React.FormEvent) => {
    e.preventDefault();
    const cmd = inputVal.trim();
    if (!cmd) return;

    const lower = cmd.toLowerCase();
    let output: React.ReactNode = null;

    if (lower === 'clear') {
      setHistory([]);
      setInputVal('');
      return;
    } else if (lower === 'help') {
      output = (
        <div className="text-[var(--text-secondary)] space-y-1 font-mono-tech text-xs">
          <div>{lang === 'ar' ? 'أوامر نظام ALI OS المتاحة:' : 'Available ALI OS terminal commands:'}</div>
          <div>  <span className="text-[var(--accent-lime)]">whoami</span>       - {lang === 'ar' ? 'عرض الملف الشخصي لمالك النظام' : 'Display system owner profile'}</div>
          <div>  <span className="text-[var(--accent-lime)]">status</span>       - {lang === 'ar' ? 'عرض حالة النظام والجاهزية الحالية' : 'Display current system & availability status'}</div>
          <div>  <span className="text-[var(--accent-lime)]">ls projects/</span> - {lang === 'ar' ? 'عرض مستودعات المشاريع' : 'List portfolio repositories'}</div>
          <div>  <span className="text-[var(--accent-lime)]">skills</span>       - {lang === 'ar' ? 'عرض الترسانة التقنية حسب الفئة' : 'List tech arsenal by category'}</div>
          <div>  <span className="text-[var(--accent-lime)]">contact</span>      - {lang === 'ar' ? 'عرض البريد الإلكتروني وقنوات التواصل' : 'Output email and social channels'}</div>
          <div>  <span className="text-[var(--accent-lime)]">cv</span>           - {lang === 'ar' ? 'عرض رابط تحميل السيرة الذاتية' : 'Output CV download link'}</div>
          <div>  <span className="text-[var(--accent-lime)]">clear</span>        - {lang === 'ar' ? 'مسح سجل الأوامر' : 'Clear terminal history'}</div>
        </div>
      );
    } else if (lower === 'whoami') {
      output = (
        <div className="text-[var(--accent-lime)] font-mono-tech text-xs">
          {lang === 'ar' ? 'علي كمال أبو صلاح' : PROFILE_DATA.name} | {lang === 'ar' ? 'مهندس ذكاء اصطناعي وأخصائي علم بيانات' : PROFILE_DATA.title}
          <br />
          {lang === 'ar' ? 'الكلية الجامعية للعلوم التطبيقية (UCAS)' : PROFILE_DATA.institution} — {lang === 'ar' ? 'هندسة الحاسوب والذكاء الاصطناعي' : PROFILE_DATA.program}
        </div>
      );
    } else if (lower === 'status' || lower === 'cat status.txt') {
      output = (
        <div className="text-[var(--accent-emerald)] font-mono-tech text-xs">
          {lang === 'ar' ? 'الحالة: متصل وجاهز للفرص والمشاريع' : 'STATUS: ONLINE & AVAILABLE FOR OPPORTUNITIES'}
          <br />
          {lang === 'ar' ? 'الموقع: غزة، فلسطين' : 'LOCATION: Gaza, Palestine'}
          <br />
          {lang === 'ar'
            ? 'مشروع التخرج الحالي: نظام تقييم أضرار المباني بالذكاء الاصطناعي لإعادة إعمار غزة'
            : 'CURRENT: Building Damage Assessment System for Gaza Reconstruction'}
        </div>
      );
    } else if (lower.includes('projects') || lower === 'ls' || lower === 'ls projects/') {
      output = (
        <div className="space-y-1 font-mono-tech text-xs text-[var(--text-secondary)]">
          <div>/home/ali/projects:</div>
          {PROJECTS.map((p) => (
            <div key={p.id} className="flex justify-between text-xs gap-2">
              <span className="text-[var(--accent-lime)] font-semibold">{p.id}/</span>
              <span className="text-[var(--text-primary)] font-medium">
                {lang === 'ar' && p.titleAr ? p.titleAr : p.title}
              </span>
              <span className="text-[var(--text-muted)]">
                [{lang === 'ar' && p.categoryAr ? p.categoryAr : p.category}]
              </span>
            </div>
          ))}
        </div>
      );
    } else if (lower === 'skills') {
      output = (
        <div className="space-y-1 font-mono-tech text-xs text-[var(--text-secondary)]">
          <div>{lang === 'ar' ? 'الترسانة التقنية:' : 'Technical Arsenal:'}</div>
          <div className="text-[var(--accent-violet)]">
            Python · FastAPI · LangChain · FAISS · OpenAI API · YOLO12 · OpenCV · XGBoost · PostgreSQL · SQL · Pandas · NumPy
          </div>
        </div>
      );
    } else if (lower === 'contact') {
      output = (
        <div className="text-[var(--accent-yellow)] font-mono-tech text-xs space-y-1">
          <div>{lang === 'ar' ? 'البريد الإلكتروني' : 'Email'}: {PROFILE_DATA.email}</div>
          <div>GitHub: {PROFILE_DATA.github}</div>
          <div>LinkedIn: {PROFILE_DATA.linkedin}</div>
          <div>X (Twitter): {PROFILE_DATA.twitter}</div>
        </div>
      );
    } else if (lower === 'cv') {
      output = (
        <div className="text-[var(--accent-lime)] font-mono-tech text-xs">
          {lang === 'ar' ? 'مستند السيرة الذاتية' : 'CV Document'}: {PROFILE_DATA.cvPath}
          <br />
          <a
            href={PROFILE_DATA.cvPath}
            download
            className="underline text-[var(--accent-emerald)] hover:text-[var(--accent-emerald)]"
          >
            {lang === 'ar' ? 'اضغط هنا لتحميل ملف PDF' : 'Click here to download PDF'}
          </a>
        </div>
      );
    } else {
      output = (
        <div className="text-rose-400 font-mono-tech text-xs">
          {lang === 'ar' ? (
            <>
              الأمر غير معروف: '{cmd}'. اكتب <span className="text-[var(--accent-lime)] font-bold">help</span> لعرض قائمة الأوامر المتاحة.
            </>
          ) : (
            <>
              Command not recognized: '{cmd}'. Type <span className="text-[var(--accent-lime)] font-bold">help</span> for command list.
            </>
          )}
        </div>
      );
    }

    setHistory((prev) => [...prev, { cmd, output }]);
    setInputVal('');
  };

  const quickCommands = ['whoami', 'cat status.txt', 'ls projects/', 'skills', 'contact', 'help', 'clear'];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={lang === 'ar' ? 'موجه الأوامر' : 'Terminal Prompt'}
      className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-4"
    >
      <div className="w-full max-w-3xl bg-[var(--bg-os)] border border-[var(--border-strong)] rounded-2xl overflow-hidden shadow-2xl flex flex-col h-[520px] font-mono-tech">
        {/* Title Bar */}
        <div className="bg-[var(--bg-surface)] px-4 py-3 border-b border-[var(--border-subtle)] flex items-center justify-between select-none">
          <div className="flex items-center gap-2">
            <TerminalIcon className="w-4 h-4 text-[var(--accent-lime)]" />
            <span className="text-xs font-bold text-[var(--text-primary)]">
              {lang === 'ar' ? 'علي@نظام:~ (أوامر bash)' : 'ali@os:~ (bash)'}
            </span>
          </div>

          <button
            onClick={onClose}
            className="p-1 text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-surface-2)] rounded-lg transition-all cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Console Body */}
        <div className="flex-1 p-4 overflow-y-auto space-y-3 text-xs">
          <div className="text-[var(--text-muted)] pb-2 border-b border-[var(--border-subtle)]">
            {t.terminalHelpText}
          </div>

          {history.map((item, index) => (
            <div key={index} className="space-y-1">
              <div className="flex items-center gap-2 text-[var(--text-secondary)]">
                <span className="text-[var(--accent-lime)] font-bold">
                  {lang === 'ar' ? 'علي@نظام:~$ ' : 'ali@os:~$ '}
                </span>
                <span className="text-[var(--text-primary)]">{item.cmd}</span>
              </div>
              <div className="ltr:pl-4 rtl:pr-4 ltr:border-l rtl:border-r border-[var(--border-subtle)]">{item.output}</div>
            </div>
          ))}

          <div ref={bottomRef} />
        </div>

        {/* Quick Command Chips */}
        <div className="px-4 py-2 bg-[var(--bg-surface)] border-t border-[var(--border-subtle)] flex items-center gap-1.5 overflow-x-auto text-[10px]">
          <span className="text-[var(--text-muted)] shrink-0 font-bold">
            {lang === 'ar' ? 'أوامر سريعة:' : 'QUICK:'}
          </span>
          {quickCommands.map((q) => (
            <button
              key={q}
              onClick={() => {
                setInputVal(q);
                setTimeout(() => {
                  inputRef.current?.focus();
                }, 50);
              }}
              className="px-2.5 py-1 bg-[var(--bg-os)] hover:bg-[var(--bg-surface-2)] text-[var(--accent-lime)] border border-[var(--border-subtle)] rounded-lg shrink-0 cursor-pointer font-mono-tech"
            >
              {q}
            </button>
          ))}
        </div>

        {/* Input Form */}
        <form
          onSubmit={handleCommand}
          className="bg-[var(--bg-surface)] p-3 border-t border-[var(--border-subtle)] flex items-center gap-2"
        >
          <span className="text-[var(--accent-lime)] font-bold text-xs shrink-0">
            {lang === 'ar' ? 'علي@نظام:~$ ' : 'ali@os:~$ '}
          </span>
          <input
            ref={inputRef}
            type="text"
            value={inputVal}
            onChange={(e) => setInputVal(e.target.value)}
            placeholder={
              lang === 'ar'
                ? 'اكتب أمراً (whoami, status, ls projects/, skills, help)...'
                : 'Type a command (whoami, ls projects/, skills)...'
            }
            className="flex-1 bg-transparent text-xs text-[var(--text-primary)] focus:outline-none font-mono-tech"
          />
          <button
            type="submit"
            className="p-1.5 text-[var(--accent-lime-text)] bg-[var(--accent-lime)] hover:bg-[var(--accent-lime-hover)] rounded-lg cursor-pointer"
          >
            <CornerDownLeft className="w-3.5 h-3.5" />
          </button>
        </form>
      </div>
    </div>
  );
};
