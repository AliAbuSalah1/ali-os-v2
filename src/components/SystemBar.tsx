import React, { useState, useEffect } from 'react';
import { Shield, Volume2, VolumeX, Bot, Terminal, UserCheck, Clock, Sun, Moon, Menu, X, Globe } from 'lucide-react';
import { useLanguageTheme } from '../context/LanguageThemeContext';

interface SystemBarProps {
  soundEnabled: boolean;
  onToggleSound: () => void;
  onOpenAssistant: () => void;
  onOpenTerminal: () => void;
  onOpenRecruiterMode: () => void;
  onRunBoot: () => void;
  isMobileMenuOpen: boolean;
  onToggleMobileMenu: () => void;
}

export const SystemBar: React.FC<SystemBarProps> = ({
  soundEnabled,
  onToggleSound,
  onOpenAssistant,
  onOpenTerminal,
  onOpenRecruiterMode,
  onRunBoot,
  isMobileMenuOpen,
  onToggleMobileMenu,
}) => {
  const { lang, theme, t, toggleLanguage, toggleTheme } = useLanguageTheme();
  const [timeString, setTimeString] = useState<string>('');

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      const locale = lang === 'ar' ? 'ar-EG' : 'en-US';

      setTimeString(
        now.toLocaleTimeString(locale, {
          hour: '2-digit',
          minute: '2-digit',
          hour12: true,
        })
      );
    };

    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, [lang]);

  return (
    <header className="sticky top-0 z-40 bg-[var(--bg-os)]/95 backdrop-blur-md border-b border-[var(--border-subtle)] px-2.5 sm:px-6 py-2 flex items-center justify-between font-mono-tech select-none theme-transition overflow-x-hidden">
      {/* LEFT / START SECTION: Mobile Hamburger + Shield Title */}
      <div className="flex items-center gap-1.5 sm:gap-3 shrink-0">
        {/* Mobile Drawer Trigger */}
        <button
          onClick={onToggleMobileMenu}
          className="lg:hidden p-1.5 sm:p-2 rounded-xl bg-[var(--bg-surface)] text-[var(--text-primary)] border border-[var(--border-subtle)] hover:border-[var(--accent-lime)] transition-all cursor-pointer shrink-0"
          aria-label="Toggle navigation menu"
        >
          {isMobileMenuOpen ? <X className="w-4 h-4 text-[var(--accent-lime)]" /> : <Menu className="w-4 h-4" />}
        </button>

        {/* System Title Badge - Single line on mobile */}
        <div className="flex items-center gap-1.5 sm:gap-2 bg-[var(--bg-surface)] px-2 sm:px-3 py-1.5 rounded-xl border border-[var(--border-subtle)] shrink-0">
          <Shield className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[var(--accent-lime)] shrink-0" />
          <span className="text-[11px] sm:text-xs font-display font-extrabold text-[var(--text-primary)] tracking-wider whitespace-nowrap">
            <span className="sm:hidden">{lang === 'ar' ? 'علي v2.0' : 'ALI PORTFOLIO'}</span>
            <span className="hidden sm:inline">{t.systemName} {t.version}</span>
          </span>
        </div>
      </div>

      {/* CENTER SECTION: System Online Badge (Hidden on mobile) */}
      <div className="hidden md:flex items-center gap-2 text-xs font-mono-tech font-bold tracking-wider text-[var(--text-primary)] bg-[var(--bg-surface)] px-3.5 py-1.5 rounded-full border border-[var(--border-subtle)]">
        <span className="w-2 h-2 rounded-full bg-[var(--accent-lime)] animate-pulse" />
        <span>{lang === 'ar' ? '● البورتفوليو متصل' : '● PORTFOLIO ONLINE'}</span>
      </div>

      {/* RIGHT / END SECTION: Recruiter, Terminal, AI, Boot, Sound, Language, Theme, Clock */}
      <div className="flex items-center gap-1 sm:gap-2 shrink-0">
        {/* Recruiter Mode Button */}
        <button
          onClick={onOpenRecruiterMode}
          className="flex items-center gap-1 text-xs bg-[var(--bg-surface-2)] hover:bg-[var(--bg-surface)] text-[var(--text-primary)] border border-[var(--border-strong)] px-2 sm:px-2.5 py-1.5 rounded-xl transition-all cursor-pointer font-display font-semibold shrink-0"
          title={t.recruiterMode}
        >
          <UserCheck className="w-3.5 h-3.5 text-[var(--accent-yellow)] shrink-0" />
          <span className="hidden sm:inline text-[11px]">{t.recruiterMode}</span>
        </button>

        {/* Terminal Button */}
        <button
          onClick={onOpenTerminal}
          className="flex items-center gap-1 text-xs bg-[var(--bg-surface)] hover:bg-[var(--bg-surface-2)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] border border-[var(--border-subtle)] p-1.5 sm:px-2 py-1.5 rounded-xl transition-all cursor-pointer font-mono-tech shrink-0"
          title={t.terminal}
        >
          <Terminal className="w-3.5 h-3.5 text-[var(--accent-lime)] shrink-0" />
          <span className="hidden xl:inline text-[11px]">{t.terminal}</span>
        </button>

        {/* AI Assistant Button */}
        <button
          onClick={onOpenAssistant}
          className="flex items-center gap-1 text-xs bg-[var(--bg-surface)] hover:bg-[var(--bg-surface-2)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] border border-[var(--border-subtle)] p-1.5 sm:px-2 py-1.5 rounded-xl transition-all cursor-pointer font-display font-medium shrink-0"
          title={t.aiAssistant}
        >
          <Bot className="w-3.5 h-3.5 text-[var(--accent-violet)] shrink-0" />
          <span className="hidden xl:inline text-[11px]">{t.aiAssistant}</span>
        </button>

        {/* RUN BOOT Button */}
        <button
          onClick={onRunBoot}
          className="hidden md:flex items-center gap-1 text-[10px] bg-[var(--bg-surface)] hover:bg-[var(--bg-surface-2)] text-[var(--text-secondary)] hover:text-[var(--accent-lime)] border border-[var(--border-subtle)] px-2 py-1.5 rounded-xl transition-all cursor-pointer font-mono-tech font-bold shrink-0"
          title={t.runBoot}
        >
          <span>{t.runBoot}</span>
        </button>

        {/* Sound Toggle */}
        <button
          onClick={onToggleSound}
          className={`hidden xs:flex p-1.5 rounded-xl border transition-all cursor-pointer shrink-0 ${
            soundEnabled
              ? 'bg-[var(--bg-surface-2)] text-[var(--accent-lime)] border-[var(--border-strong)]'
              : 'bg-[var(--bg-surface)] text-[var(--text-muted)] border-[var(--border-subtle)] hover:text-[var(--text-primary)]'
          }`}
          title={soundEnabled ? 'Audio: ON' : 'Audio: OFF'}
        >
          {soundEnabled ? <Volume2 className="w-3.5 h-3.5" /> : <VolumeX className="w-3.5 h-3.5" />}
        </button>

        {/* LANGUAGE SWITCHER */}
        <div className="flex items-center bg-[var(--bg-surface-2)] border border-[var(--border-subtle)] p-0.5 rounded-xl text-xs font-mono-tech shrink-0">
          <button
            onClick={() => lang !== 'ar' && toggleLanguage()}
            className={`px-1.5 sm:px-2 py-0.5 rounded-lg transition-all cursor-pointer font-bold ${
              lang === 'ar'
                ? 'bg-[var(--accent-lime)] text-[var(--accent-lime-text)] shadow-sm'
                : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
            }`}
            title="تغيير إلى اللغة العربية"
          >
            AR
          </button>
          <button
            onClick={() => lang !== 'en' && toggleLanguage()}
            className={`px-1.5 sm:px-2 py-0.5 rounded-lg transition-all cursor-pointer font-bold ${
              lang === 'en'
                ? 'bg-[var(--accent-lime)] text-[var(--accent-lime-text)] shadow-sm'
                : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
            }`}
            title="Switch to English"
          >
            EN
          </button>
        </div>

        {/* THEME SELECTOR (Core / Terminal) */}
        <div className="flex items-center bg-[var(--bg-surface-2)] border border-[var(--border-subtle)] p-0.5 rounded-xl text-xs font-mono-tech shrink-0">
          <button
            onClick={() => theme !== 'dark' && toggleTheme()}
            className={`flex items-center gap-1 px-1.5 sm:px-2 py-0.5 rounded-lg transition-all cursor-pointer font-bold text-[11px] ${
              theme === 'dark'
                ? 'bg-[var(--accent-lime)] text-[var(--accent-lime-text)] shadow-sm'
                : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
            }`}
            title={lang === 'ar' ? 'نمط Core OS (الداكن الرئيسي)' : 'Core OS Theme (Main Dark)'}
          >
            <Shield className="w-3 h-3" />
            <span className="hidden sm:inline">Core</span>
          </button>
          <button
            onClick={() => theme !== 'light' && toggleTheme()}
            className={`flex items-center gap-1 px-1.5 sm:px-2 py-0.5 rounded-lg transition-all cursor-pointer font-bold text-[11px] ${
              theme === 'light'
                ? 'bg-[var(--accent-lime)] text-[var(--accent-lime-text)] shadow-sm'
                : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
            }`}
            title={lang === 'ar' ? 'نمط Terminal OS (الأخضر البرمجي)' : 'Terminal OS Theme (Developer Green)'}
          >
            <Terminal className="w-3 h-3" />
            <span className="hidden sm:inline">Terminal</span>
          </button>
        </div>

        {/* COMPACT TIME DISPLAY */}
        <div className="hidden lg:flex items-center gap-1 ltr:pl-2 rtl:pr-2 ltr:border-l rtl:border-r border-[var(--border-subtle)] text-[11px] text-[var(--text-secondary)] font-mono-tech shrink-0">
          <Clock className="w-3 h-3 text-[var(--accent-lime)]" />
          <span className="font-bold text-[var(--text-primary)]">{timeString}</span>
        </div>
      </div>
    </header>
  );
};
