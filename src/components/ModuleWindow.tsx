import React from 'react';
import { X } from 'lucide-react';
import { useLanguageTheme } from '../context/LanguageThemeContext';

interface ModuleWindowProps {
  title: string;
  subtitle?: string;
  onClose: () => void;
  children: React.ReactNode;
}

export const ModuleWindow: React.FC<ModuleWindowProps> = ({
  title,
  subtitle,
  onClose,
  children,
}) => {
  const { lang, t } = useLanguageTheme();

  React.useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={title}
      className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-3 sm:p-6 overflow-y-auto"
    >
      <div className="w-full max-w-4xl bg-[var(--bg-surface)] border border-[var(--border-strong)] rounded-2xl overflow-hidden shadow-2xl flex flex-col max-h-[90vh] my-auto">
        {/* Title Bar */}
        <div className="bg-[var(--bg-os)] px-6 py-4 border-b border-[var(--border-subtle)] flex items-center justify-between select-none shrink-0">
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1.5">
              <span className="w-3 h-3 rounded-full bg-rose-500/80 cursor-pointer hover:bg-rose-500 transition-colors" onClick={onClose} />
              <span className="w-3 h-3 rounded-full bg-amber-500/80" />
              <span className="w-3 h-3 rounded-full bg-[var(--accent-lime)]/80" />
            </div>
            <div>
              <div className="text-sm font-display font-bold text-[var(--text-primary)] uppercase tracking-wider">
                {title}
              </div>
              {subtitle && (
                <div className="text-[10px] font-mono-tech text-[var(--text-secondary)]">
                  {subtitle}
                </div>
              )}
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-surface-2)] rounded-lg transition-all cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Scrollable Window Body */}
        <div className="p-6 sm:p-8 overflow-y-auto flex-1 text-[var(--text-primary)]">
          {children}
        </div>

        {/* Window Footer Status Bar */}
        <div className="bg-[var(--bg-os)] px-6 py-2.5 border-t border-[var(--border-subtle)] text-[10px] font-mono-tech text-[var(--text-muted)] flex justify-between items-center select-none shrink-0">
          <div className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent-lime)] animate-pulse" />
            <span>{lang === 'ar' ? 'الوحدة نشطة' : 'MODULE ACTIVE'}</span>
          </div>
          <span>{lang === 'ar' ? 'انقر على إغلاق للإنهاء' : 'CLICK CLOSE TO DISMISS'}</span>
        </div>
      </div>
    </div>
  );
};
