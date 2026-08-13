import React from 'react';
import { FileText, Download, Printer, X, Mail, Github, Linkedin, MapPin } from 'lucide-react';
import { PROFILE_DATA, PROJECTS } from '../data/portfolioData';
import { useLanguageTheme } from '../context/LanguageThemeContext';

interface CVViewerModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const CVViewerModal: React.FC<CVViewerModalProps> = ({ isOpen, onClose }) => {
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

  const handlePrint = () => {
    window.print();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={lang === 'ar' ? 'عرض السيرة الذاتية' : 'Curriculum Vitae Viewer'}
      className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto"
    >
      <div className="w-full max-w-3xl bg-[var(--bg-surface)] border border-[var(--border-strong)] rounded-2xl overflow-hidden shadow-2xl my-8">
        {/* Modal Top Control Bar */}
        <div className="bg-[var(--bg-os)] px-6 py-4 border-b border-[var(--border-subtle)] flex items-center justify-between select-none">
          <div className="flex items-center gap-2">
            <FileText className="w-5 h-5 text-[var(--accent-lime)]" />
            <span className="text-xs font-mono-tech font-bold text-[var(--text-primary)]">
              DOCUMENT_VIEWER // Ali_Abu_Salah_CV.pdf
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handlePrint}
              className="flex items-center gap-1.5 px-3 py-1.5 bg-[var(--bg-surface-2)] hover:bg-[var(--bg-surface)] text-[var(--text-primary)] border border-[var(--border-subtle)] rounded-xl text-xs transition-all cursor-pointer font-display font-semibold"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>{lang === 'ar' ? 'طباعة' : 'PRINT'}</span>
            </button>

            <a
              href={PROFILE_DATA.cvPath}
              download="Ali_Abu_Salah_CV.pdf"
              className="flex items-center gap-1.5 px-4 py-1.5 bg-[var(--accent-lime)] hover:bg-[var(--accent-lime-hover)] text-[var(--accent-lime-text)] font-display font-bold rounded-xl text-xs transition-all cursor-pointer shadow-md shadow-[var(--accent-lime)]/10"
            >
              <Download className="w-3.5 h-3.5" />
              <span>{t.downloadPDF}</span>
            </a>

            <button
              onClick={onClose}
              className="p-1.5 text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-surface-2)] rounded-lg transition-all cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Formatted Resume Body */}
        <div className="p-8 bg-[var(--bg-os)] text-[var(--text-primary)] font-sans-body space-y-6 max-h-[75vh] overflow-y-auto text-xs sm:text-sm">
          {/* Resume Header */}
          <div className="border-b border-[var(--border-subtle)] pb-5">
            <h1 className="text-3xl font-display font-extrabold text-[var(--text-primary)] tracking-tight">
              {PROFILE_DATA.name}
            </h1>
            <p className="text-sm font-display font-bold text-[var(--accent-lime)] mt-1">
              {PROFILE_DATA.title}
            </p>

            <div className="flex flex-wrap items-center gap-4 text-xs text-[var(--text-secondary)] mt-3 font-mono-tech">
              <div className="flex items-center gap-1">
                <MapPin className="w-3.5 h-3.5 text-[var(--text-muted)]" />
                <span>{PROFILE_DATA.location}</span>
              </div>
              <div className="flex items-center gap-1">
                <Mail className="w-3.5 h-3.5 text-[var(--text-muted)]" />
                <span>{PROFILE_DATA.email}</span>
              </div>
              <div className="flex items-center gap-1">
                <Github className="w-3.5 h-3.5 text-[var(--text-muted)]" />
                <span>github.com/AliAbuSalah1</span>
              </div>
              <div className="flex items-center gap-1">
                <Linkedin className="w-3.5 h-3.5 text-[var(--text-muted)]" />
                <span>linkedin.com/in/ali-ai-ds</span>
              </div>
            </div>
          </div>

          {/* Executive Profile */}
          <div>
            <h2 className="text-xs font-mono-tech font-bold text-[var(--accent-lime)] uppercase tracking-wider mb-2">
              // PROFILE SUMMARY
            </h2>
            <p className="text-[var(--text-secondary)] leading-relaxed">
              {PROFILE_DATA.bio}
            </p>
          </div>

          {/* Education Section */}
          <div>
            <h2 className="text-xs font-mono-tech font-bold text-[var(--accent-emerald)] uppercase tracking-wider mb-2">
              // EDUCATION
            </h2>
            <div className="bg-[var(--bg-surface)] p-4 rounded-xl border border-[var(--border-subtle)] space-y-1">
              <div className="flex justify-between items-start font-display font-bold text-[var(--text-primary)]">
                <span>{PROFILE_DATA.institution}</span>
                <span className="text-[var(--accent-emerald)] text-xs font-mono-tech">Senior Year</span>
              </div>
              <div className="text-[var(--accent-lime)] font-semibold text-xs font-sans-body">{PROFILE_DATA.program}</div>
              <div className="text-[var(--text-secondary)] text-xs mt-2 leading-relaxed">
                <strong className="text-[var(--text-primary)]">Current Graduation Research:</strong> Building Damage Detection using YOLO Computer Vision models for post-disaster analysis.
              </div>
            </div>
          </div>

          {/* Key Projects */}
          <div>
            <h2 className="text-xs font-mono-tech font-bold text-[var(--accent-violet)] uppercase tracking-wider mb-2">
              // KEY AI & DATA PROJECTS
            </h2>
            <div className="space-y-3">
              {PROJECTS.map((p) => (
                <div key={p.id} className="bg-[var(--bg-surface)] p-4 rounded-xl border border-[var(--border-subtle)]">
                  <div className="flex justify-between items-center font-display font-bold text-[var(--text-primary)] text-xs">
                    <span>{lang === 'ar' && p.titleAr ? p.titleAr : p.title}</span>
                    <span className="text-[var(--accent-violet)] font-mono-tech text-[10px]">
                      [{lang === 'ar' && p.categoryAr ? p.categoryAr : p.category}]
                    </span>
                  </div>
                  <p className="text-[var(--text-secondary)] text-xs mt-1 leading-relaxed">
                    {lang === 'ar' && p.fullDescAr ? p.fullDescAr : p.fullDesc}
                  </p>
                  <div className="text-[11px] font-mono-tech text-[var(--text-muted)] mt-2">
                    {lang === 'ar' ? 'التقنيات المستخدمة' : 'Technologies'}: {p.technologies.join(', ')}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Technical Skills */}
          <div>
            <h2 className="text-xs font-mono-tech font-bold text-[var(--accent-yellow)] uppercase tracking-wider mb-2">
              // TECHNICAL SKILLS & ARSENAL
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <div className="bg-[var(--bg-surface)] p-3.5 rounded-xl border border-[var(--border-subtle)]">
                <div className="font-display font-bold text-[var(--accent-yellow)] mb-1">AI, LLMs & Vision</div>
                <div className="text-[var(--text-secondary)]">FastAPI, LangChain, FAISS, OpenAI API, YOLO, OpenCV, PyTorch</div>
              </div>

              <div className="bg-[var(--bg-surface)] p-3.5 rounded-xl border border-[var(--border-subtle)]">
                <div className="font-display font-bold text-[var(--accent-yellow)] mb-1">Data Science & ML</div>
                <div className="text-[var(--text-secondary)]">Python, XGBoost, Scikit-Learn, Pandas, NumPy, PostgreSQL, SQL</div>
              </div>
            </div>
          </div>

          {/* Certifications & Community */}
          <div>
            <h2 className="text-xs font-mono-tech font-bold text-[var(--accent-lime)] uppercase tracking-wider mb-2">
              // CERTIFICATIONS & COMMUNITY INITIATIVE
            </h2>
            <div className="bg-[var(--bg-surface)] p-4 rounded-xl border border-[var(--border-subtle)] space-y-2">
              <div className="text-xs text-[var(--text-secondary)]">
                <strong className="text-[var(--text-primary)]">Verified Records:</strong> Google Python for Beginners, Machine Learning Basics, Data Analysis Fundamentals.
              </div>
              <div className="text-xs text-[var(--text-secondary)] border-t border-[var(--border-subtle)] pt-2">
                <strong className="text-[var(--text-primary)]">SkillAI Academy (@skillai_academy):</strong> Founded community channel to share practical AI code tutorials, LLM architectures, and machine learning insights.
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
