import React from 'react';
import { UserCheck, X, FileText, Github, Linkedin, Mail, CheckCircle2, ExternalLink } from 'lucide-react';
import { PROFILE_DATA, PROJECTS } from '../data/portfolioData';
import { useLanguageTheme } from '../context/LanguageThemeContext';

interface RecruiterModeModalProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenCV: () => void;
}

export const RecruiterModeModal: React.FC<RecruiterModeModalProps> = ({
  isOpen,
  onClose,
  onOpenCV,
}) => {
  const { lang, t } = useLanguageTheme();

  React.useEffect(() => {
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

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={t.recruiterTitle}
      className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-4 select-none"
    >
      <div className="w-full max-w-2xl bg-[var(--bg-surface)] border border-[var(--border-strong)] rounded-2xl overflow-hidden shadow-2xl">
        {/* Header */}
        <div className="bg-[var(--bg-os)] px-6 py-4 border-b border-[var(--border-subtle)] flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <UserCheck className="w-5 h-5 text-[var(--accent-yellow)]" />
            <div>
              <div className="text-xs font-display font-bold text-[var(--text-primary)] uppercase tracking-wider">
                {t.recruiterTitle}
              </div>
              <div className="text-[10px] font-mono-tech text-[var(--text-secondary)]">
                {t.recruiterSub}
              </div>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1 text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-surface-2)] rounded-lg transition-all cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content Body */}
        <div className="p-6 sm:p-8 space-y-6 text-xs">
          {/* Who & Role */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-[var(--bg-os)] border border-[var(--border-subtle)] p-5 rounded-2xl">
            <div>
              <div className="text-[10px] font-mono-tech text-[var(--text-muted)] font-bold uppercase">{t.candidate}</div>
              <div className="text-lg font-display font-bold text-[var(--text-primary)] mt-0.5">{PROFILE_DATA.name}</div>
              <div className="text-xs font-display font-semibold text-[var(--accent-lime)]">{PROFILE_DATA.title}</div>
            </div>

            <div>
              <div className="text-[10px] font-mono-tech text-[var(--text-muted)] font-bold uppercase">LOCATION & EDUCATION</div>
              <div className="text-xs font-display font-bold text-[var(--text-primary)] mt-0.5">{PROFILE_DATA.location}</div>
              <div className="text-xs font-sans-body text-[var(--text-secondary)]">{PROFILE_DATA.institution}</div>
            </div>
          </div>

          {/* Target Roles */}
          <div>
            <div className="text-[10px] font-mono-tech text-[var(--accent-lime)] font-bold uppercase tracking-wider mb-2">
              {t.targetRoles}:
            </div>
            <div className="flex flex-wrap gap-2 text-xs">
              <span className="px-3 py-1.5 bg-[var(--bg-os)] border border-[var(--accent-lime)]/40 rounded-xl font-mono-tech font-bold text-[var(--text-primary)]">
                AI Engineer
              </span>
              <span className="px-3 py-1.5 bg-[var(--bg-os)] border border-[var(--border-strong)] rounded-xl font-mono-tech font-bold text-[var(--text-primary)]">
                Data Scientist
              </span>
              <span className="px-3 py-1.5 bg-[var(--bg-os)] border border-[var(--border-strong)] rounded-xl font-mono-tech font-bold text-[var(--text-primary)]">
                Machine Learning Engineer
              </span>
              <span className="px-3 py-1.5 bg-[var(--bg-os)] border border-[var(--border-strong)] rounded-xl font-mono-tech font-bold text-[var(--text-primary)]">
                Computer Vision Researcher
              </span>
            </div>
          </div>

          {/* Core Capabilities */}
          <div>
            <div className="text-[10px] font-mono-tech text-[var(--accent-lime)] font-bold uppercase tracking-wider mb-2.5">
              {t.keyQualifications}:
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 text-[var(--text-primary)] font-sans-body">
              <div className="p-2.5 bg-[var(--bg-os)] rounded-xl border border-[var(--border-subtle)] flex items-center gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-[var(--accent-lime)] shrink-0" />
                <span>Multi-Modal RAG</span>
              </div>
              <div className="p-2.5 bg-[var(--bg-os)] rounded-xl border border-[var(--border-subtle)] flex items-center gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-[var(--accent-violet)] shrink-0" />
                <span>SmartSQL Queries</span>
              </div>
              <div className="p-2.5 bg-[var(--bg-os)] rounded-xl border border-[var(--border-subtle)] flex items-center gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-[var(--accent-orange)] shrink-0" />
                <span>YOLO Computer Vision</span>
              </div>
              <div className="p-2.5 bg-[var(--bg-os)] rounded-xl border border-[var(--border-subtle)] flex items-center gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-[var(--accent-emerald)] shrink-0" />
                <span>Predictive XGBoost</span>
              </div>
              <div className="p-2.5 bg-[var(--bg-os)] rounded-xl border border-[var(--border-subtle)] flex items-center gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-[var(--accent-yellow)] shrink-0" />
                <span>Data Analytics & EDA</span>
              </div>
              <div className="p-2.5 bg-[var(--bg-os)] rounded-xl border border-[var(--border-subtle)] flex items-center gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-[var(--accent-lime)] shrink-0" />
                <span>FastAPI Backends</span>
              </div>
            </div>
          </div>

          {/* Verified Code Repositories */}
          <div>
            <div className="text-[10px] font-mono-tech text-[var(--accent-lime)] font-bold uppercase tracking-wider mb-2.5">
              PROJECT REPOSITORIES:
            </div>
            <div className="space-y-2">
              {PROJECTS.slice(0, 3).map((p) => (
                <a
                  key={p.id}
                  href={p.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between p-3 bg-[var(--bg-os)] hover:bg-[var(--bg-surface-2)] border border-[var(--border-subtle)] hover:border-[var(--accent-lime)] rounded-xl transition-all group"
                >
                  <div>
                    <span className="text-xs font-display font-bold text-[var(--text-primary)] group-hover:text-[var(--accent-lime)]">
                      {lang === 'ar' && p.titleAr ? p.titleAr : p.title}
                    </span>
                    <span className="text-[10px] font-mono-tech text-[var(--text-muted)] ltr:ml-2 rtl:mr-2">[{p.technologies.slice(0, 3).join(', ')}]</span>
                  </div>
                  <ExternalLink className="w-3.5 h-3.5 text-[var(--text-muted)] group-hover:text-[var(--accent-lime)]" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Action Buttons */}
          <div className="pt-4 border-t border-[var(--border-subtle)] grid grid-cols-2 sm:grid-cols-4 gap-2">
            <button
              onClick={onOpenCV}
              className="flex items-center justify-center gap-2 bg-[var(--accent-lime)] hover:bg-[var(--accent-lime-hover)] text-[var(--accent-lime-text)] font-display font-bold py-2.5 px-3 rounded-xl text-xs transition-all cursor-pointer shadow-md shadow-[var(--accent-lime)]/10"
            >
              <FileText className="w-4 h-4" />
              <span>{t.viewResumePDF}</span>
            </button>

            <a
              href={PROFILE_DATA.github}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 bg-[var(--bg-surface-2)] hover:bg-[var(--bg-surface)] text-[var(--text-primary)] border border-[var(--border-subtle)] font-display font-semibold py-2.5 px-3 rounded-xl text-xs transition-all cursor-pointer"
            >
              <Github className="w-4 h-4" />
              <span>GITHUB</span>
            </a>

            <a
              href={PROFILE_DATA.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 bg-[var(--bg-surface-2)] hover:bg-[var(--bg-surface)] text-[var(--text-primary)] border border-[var(--border-subtle)] font-display font-semibold py-2.5 px-3 rounded-xl text-xs transition-all cursor-pointer"
            >
              <Linkedin className="w-4 h-4" />
              <span>LINKEDIN</span>
            </a>

            <a
              href={`mailto:${PROFILE_DATA.email}`}
              className="flex items-center justify-center gap-2 bg-[var(--bg-surface-2)] hover:bg-[var(--bg-surface)] text-[var(--text-primary)] border border-[var(--border-subtle)] font-display font-semibold py-2.5 px-3 rounded-xl text-xs transition-all cursor-pointer"
            >
              <Mail className="w-4 h-4" />
              <span>EMAIL</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};
