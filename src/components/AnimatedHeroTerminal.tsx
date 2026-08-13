import React, { useState, useEffect, useRef } from 'react';
import { Terminal as TerminalIcon, RotateCcw, Play, CheckCircle2 } from 'lucide-react';
import { useLanguageTheme } from '../context/LanguageThemeContext';

interface AnimatedHeroTerminalProps {
  onOpenFullCLI: () => void;
}

export const AnimatedHeroTerminal: React.FC<AnimatedHeroTerminalProps> = ({ onOpenFullCLI }) => {
  const { lang, t } = useLanguageTheme();

  // Step state: 0=whoami, 1=whoami_done, 2=focus, 3=focus_done, 4=locate, 5=locate_done, 6=ls, 7=ls_done (all complete)
  const [typedCharIndex, setTypedCharIndex] = useState(0);
  const [currentStep, setCurrentStep] = useState(0);
  const [isFinished, setIsFinished] = useState(false);

  // Command strings for current step
  const commands = [
    { cmd: t.whoamiCmd, outputType: 'text', output: t.whoamiOutput },
    { cmd: t.catFocusCmd, outputType: 'lines', output: t.catFocusOutput },
    { cmd: t.locateCmd, outputType: 'text', output: t.locateOutput },
    { cmd: t.lsProjectsCmd, outputType: 'green', output: t.terminalLsOutput },
  ];

  const currentCmdObj = commands[Math.floor(currentStep / 2)];

  useEffect(() => {
    // Reset when language changes
    setTypedCharIndex(0);
    setCurrentStep(0);
    setIsFinished(false);
  }, [lang]);

  useEffect(() => {
    if (isFinished) return;

    // Is currently typing a command? (even steps: 0, 2, 4, 6)
    if (currentStep % 2 === 0) {
      const targetText = commands[currentStep / 2].cmd;
      if (typedCharIndex < targetText.length) {
        const timer = setTimeout(() => {
          setTypedCharIndex((prev) => prev + 1);
        }, 45 + Math.random() * 25); // Realistic typing speed jitter
        return () => clearTimeout(timer);
      } else {
        // Finished typing this command, pause briefly before showing output
        const timer = setTimeout(() => {
          setCurrentStep((prev) => prev + 1); // Move to step_done
          setTypedCharIndex(0);
        }, 250);
        return () => clearTimeout(timer);
      }
    } else {
      // Step done (odd steps: 1, 3, 5, 7) - pause before starting next command
      if (currentStep < 7) {
        const timer = setTimeout(() => {
          setCurrentStep((prev) => prev + 1); // Move to next command typing
        }, 650);
        return () => clearTimeout(timer);
      } else {
        setIsFinished(true);
      }
    }
  }, [currentStep, typedCharIndex, isFinished, lang]);

  const handleRestart = () => {
    setTypedCharIndex(0);
    setCurrentStep(0);
    setIsFinished(false);
  };

  return (
    <div className="bg-[var(--bg-os)] border border-[var(--border-subtle)] rounded-2xl p-4 sm:p-5 font-mono-tech shadow-xl flex flex-col justify-between h-full min-h-[320px] transition-all">
      {/* Terminal Top Bar */}
      <div>
        <div className="flex items-center justify-between pb-3 mb-3 border-b border-[var(--border-subtle)] text-xs text-[var(--text-muted)]">
          <div className="flex items-center gap-2">
            <TerminalIcon className="w-4 h-4 text-[var(--accent-lime)]" />
            <span className="text-[var(--text-primary)] font-bold text-[11px] sm:text-xs">
              {lang === 'ar' ? 'علي@نظام: ~/المشاريع' : 'ali@os: ~/portfolio'}
            </span>
          </div>

          <div className="flex items-center gap-2">
            {!isFinished ? (
              <span className="flex items-center gap-1.5 text-[10px] text-[var(--accent-lime)] font-mono-tech font-bold bg-[var(--accent-lime)]/10 px-2 py-0.5 rounded-full border border-[var(--accent-lime)]/30">
                <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent-lime)] animate-ping" />
                <span>{lang === 'ar' ? 'بث الأوامر...' : 'EXECUTING...'}</span>
              </span>
            ) : (
              <button
                onClick={handleRestart}
                className="flex items-center gap-1 text-[10px] text-[var(--text-secondary)] hover:text-[var(--accent-lime)] bg-[var(--bg-surface-2)] px-2 py-0.5 rounded-md border border-[var(--border-subtle)] transition-all cursor-pointer"
                title={lang === 'ar' ? 'إعادة البث' : 'Replay Animation'}
              >
                <RotateCcw className="w-3 h-3" />
                <span>{lang === 'ar' ? 'إعادة' : 'REPLAY'}</span>
              </button>
            )}
          </div>
        </div>

        {/* Animated Command Logs */}
        <div className="space-y-3.5 text-xs text-[var(--text-secondary)] min-h-[200px]">
          {/* Command 1: whoami */}
          {currentStep >= 0 && (
            <div className="animate-fadeIn">
              <div className="flex items-center gap-1.5">
                <span className="text-[var(--accent-lime)] font-bold">→ ~</span>
                <span className="text-[var(--text-primary)] font-bold">
                  {currentStep === 0 ? t.whoamiCmd.slice(0, typedCharIndex) : t.whoamiCmd}
                  {currentStep === 0 && (
                    <span className="inline-block w-2 h-3.5 bg-[var(--accent-lime)] animate-pulse ltr:ml-1 rtl:mr-1 align-middle" />
                  )}
                </span>
              </div>
              {currentStep >= 1 && (
                <div className="text-[var(--text-secondary)] ltr:pl-4 rtl:pr-4 mt-1 animate-fadeIn">
                  {t.whoamiOutput}
                </div>
              )}
            </div>
          )}

          {/* Command 2: cat focus.txt */}
          {currentStep >= 2 && (
            <div className="animate-fadeIn">
              <div className="flex items-center gap-1.5">
                <span className="text-[var(--accent-lime)] font-bold">→ ~</span>
                <span className="text-[var(--text-primary)] font-bold">
                  {currentStep === 2 ? t.catFocusCmd.slice(0, typedCharIndex) : t.catFocusCmd}
                  {currentStep === 2 && (
                    <span className="inline-block w-2 h-3.5 bg-[var(--accent-lime)] animate-pulse ltr:ml-1 rtl:mr-1 align-middle" />
                  )}
                </span>
              </div>
              {currentStep >= 3 && (
                <div className="text-[var(--text-primary)] ltr:pl-4 rtl:pr-4 mt-1 font-sans-body space-y-0.5 animate-fadeIn">
                  {t.catFocusOutput.map((line, idx) => (
                    <div key={idx} className="text-[11px] sm:text-xs">
                      {line}
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* Command 3: locate ali */}
          {currentStep >= 4 && (
            <div className="animate-fadeIn">
              <div className="flex items-center gap-1.5">
                <span className="text-[var(--accent-lime)] font-bold">→ ~</span>
                <span className="text-[var(--text-primary)] font-bold">
                  {currentStep === 4 ? t.locateCmd.slice(0, typedCharIndex) : t.locateCmd}
                  {currentStep === 4 && (
                    <span className="inline-block w-2 h-3.5 bg-[var(--accent-lime)] animate-pulse ltr:ml-1 rtl:mr-1 align-middle" />
                  )}
                </span>
              </div>
              {currentStep >= 5 && (
                <div className="text-[var(--text-secondary)] ltr:pl-4 rtl:pr-4 mt-1 animate-fadeIn">
                  {t.locateOutput}
                </div>
              )}
            </div>
          )}

          {/* Command 4: ls projects/ */}
          {currentStep >= 6 && (
            <div className="animate-fadeIn">
              <div className="flex items-center gap-1.5">
                <span className="text-[var(--accent-lime)] font-bold">→ ~</span>
                <span className="text-[var(--text-primary)] font-bold">
                  {currentStep === 6 ? t.lsProjectsCmd.slice(0, typedCharIndex) : t.lsProjectsCmd}
                  {currentStep === 6 && (
                    <span className="inline-block w-2 h-3.5 bg-[var(--accent-lime)] animate-pulse ltr:ml-1 rtl:mr-1 align-middle" />
                  )}
                </span>
              </div>
              {currentStep >= 7 && (
                <div className="text-[var(--accent-lime)] ltr:pl-4 rtl:pr-4 mt-1 font-mono text-[11px] sm:text-xs animate-fadeIn font-semibold">
                  {t.terminalLsOutput}
                </div>
              )}
            </div>
          )}

          {/* Idle Prompt Cursor when finished */}
          {isFinished && (
            <div className="flex items-center gap-1.5 pt-1 animate-fadeIn">
              <span className="text-[var(--accent-lime)] font-bold">→ ~</span>
              <span className="inline-block w-2 h-3.5 bg-[var(--accent-lime)] animate-pulse" />
            </div>
          )}
        </div>
      </div>

      {/* Terminal Footer */}
      <div className="mt-4 pt-3 border-t border-[var(--border-subtle)] flex justify-between items-center text-[10px] text-[var(--text-muted)]">
        <span className="flex items-center gap-1.5">
          <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent-lime)]" />
          <span>{lang === 'ar' ? 'واجهة أداء النظام' : 'SYSTEM CLI STREAM'}</span>
        </span>
        <button
          onClick={onOpenFullCLI}
          className="text-[var(--accent-lime)] hover:underline font-bold cursor-pointer flex items-center gap-1"
        >
          <span>{t.openFullCLI}</span>
          <span>→</span>
        </button>
      </div>
    </div>
  );
};
