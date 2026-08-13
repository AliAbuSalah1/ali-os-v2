import React from 'react';
import {
  ArrowRight,
  ArrowLeft,
  Github,
  FileText,
  Database,
  Sparkles,
  Terminal,
  TrendingUp,
  Eye,
  Cpu,
  BarChart2,
  CheckCircle2,
} from 'lucide-react';
import { Project } from '../types';
import { useLanguageTheme } from '../context/LanguageThemeContext';

interface ProjectCardProps {
  project: Project;
  index: number;
  onOpenDetails: (project: Project) => void;
}

const ProjectVisual: React.FC<{ projectId: string; category: string }> = ({ projectId, category }) => {
  switch (projectId) {
    case 'rag-pdf':
      return (
        <div className="w-full bg-[var(--bg-os)] border border-[var(--border-subtle)] rounded-xl p-3.5 flex items-center justify-between group-hover:border-[var(--accent-lime)] transition-colors select-none">
          <div className="flex items-center gap-2.5">
            <div className="p-2 bg-[var(--bg-surface-2)] border border-[var(--border-subtle)] rounded-lg text-[var(--text-primary)]">
              <FileText className="w-4 h-4" />
            </div>
            <div className="h-0.5 w-6 sm:w-10 bg-gradient-to-r from-[var(--accent-lime)] to-[var(--accent-violet)] rounded-full" />
            <div className="p-2 bg-[var(--bg-surface-2)] border border-[var(--border-subtle)] rounded-lg text-[var(--accent-violet)]">
              <Database className="w-4 h-4" />
            </div>
            <div className="h-0.5 w-6 sm:w-10 bg-gradient-to-r from-[var(--accent-violet)] to-[var(--accent-emerald)] rounded-full" />
            <div className="p-2 bg-[var(--bg-surface-2)] border border-[var(--border-subtle)] rounded-lg text-[var(--accent-lime)]">
              <Sparkles className="w-4 h-4" />
            </div>
          </div>
          <span className="text-[10px] font-mono-tech text-[var(--text-muted)] uppercase tracking-widest hidden sm:inline-block">
            VECTOR RETRIEVAL
          </span>
        </div>
      );

    case 'smartsql-ai':
      return (
        <div className="w-full bg-[var(--bg-os)] border border-[var(--border-subtle)] rounded-xl p-3.5 flex items-center justify-between group-hover:border-[var(--accent-lime)] transition-colors select-none">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-[var(--bg-surface-2)] border border-[var(--border-subtle)] rounded-lg text-[var(--accent-lime)]">
              <Terminal className="w-4 h-4" />
            </div>
            <div className="flex flex-col text-[11px] font-mono-tech">
              <span className="text-[var(--text-primary)] font-medium">SELECT * FROM sales</span>
              <span className="text-[9px] text-[var(--text-muted)]">NATURAL LANGUAGE → SQL</span>
            </div>
          </div>
          <div className="p-2 bg-[var(--bg-surface-2)] border border-[var(--border-subtle)] rounded-lg text-[var(--text-secondary)]">
            <Database className="w-4 h-4" />
          </div>
        </div>
      );

    case 'ai-pricing':
      return (
        <div className="w-full bg-[var(--bg-os)] border border-[var(--border-subtle)] rounded-xl p-3.5 flex items-center justify-between group-hover:border-[var(--accent-lime)] transition-colors select-none">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-[var(--bg-surface-2)] border border-[var(--border-subtle)] rounded-lg text-[var(--accent-violet)]">
              <TrendingUp className="w-4 h-4" />
            </div>
            <svg className="w-20 sm:w-28 h-6 text-[var(--accent-violet)]" viewBox="0 0 100 25" fill="none">
              <path d="M0 20 Q 30 18, 60 8 T 100 3" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              <circle cx="100" cy="3" r="3" fill="var(--accent-lime)" />
            </svg>
          </div>
          <span className="text-[10px] font-mono-tech text-[var(--accent-violet)] bg-[var(--bg-surface-2)] border border-[var(--border-subtle)] px-2 py-0.5 rounded">
            XGBoost
          </span>
        </div>
      );

    case 'building-damage':
      return (
        <div className="w-full bg-[var(--bg-os)] border border-[var(--border-subtle)] rounded-xl p-3.5 flex items-center justify-between group-hover:border-[var(--accent-lime)] transition-colors select-none">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-[var(--bg-surface-2)] border border-[var(--border-subtle)] rounded-lg text-[var(--accent-orange)]">
              <Eye className="w-4 h-4" />
            </div>
            <div className="border border-dashed border-[var(--accent-orange)]/50 bg-[var(--accent-orange)]/10 px-2.5 py-1 rounded text-[10px] font-mono-tech text-[var(--accent-orange)] flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 bg-[var(--accent-orange)] rounded-full animate-pulse" />
              <span>YOLO12: STRUCTURAL_ELEMENT</span>
            </div>
          </div>
          <span className="text-[10px] font-mono-tech text-[var(--text-muted)] uppercase tracking-widest hidden sm:inline-block">
            VISION
          </span>
        </div>
      );

    case 'data-analysis':
      return (
        <div className="w-full bg-[var(--bg-os)] border border-[var(--border-subtle)] rounded-xl p-3.5 flex items-center justify-between group-hover:border-[var(--accent-lime)] transition-colors select-none">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-[var(--bg-surface-2)] border border-[var(--border-subtle)] rounded-lg text-[var(--accent-emerald)]">
              <BarChart2 className="w-4 h-4" />
            </div>
            <div className="flex items-end gap-1 h-6">
              <div className="w-1.5 h-3 bg-[var(--accent-emerald)]/40 rounded-t" />
              <div className="w-1.5 h-5 bg-[var(--accent-emerald)]/70 rounded-t" />
              <div className="w-1.5 h-4 bg-[var(--accent-emerald)]/50 rounded-t" />
              <div className="w-1.5 h-6 bg-[var(--accent-emerald)] rounded-t" />
            </div>
          </div>
          <span className="text-[10px] font-mono-tech text-[var(--accent-emerald)] bg-[var(--bg-surface-2)] border border-[var(--border-subtle)] px-2 py-0.5 rounded">
            EDA & INSIGHTS
          </span>
        </div>
      );

    default:
      return (
        <div className="w-full bg-[var(--bg-os)] border border-[var(--border-subtle)] rounded-xl p-3.5 flex items-center justify-between group-hover:border-[var(--accent-lime)] transition-colors select-none">
          <div className="flex items-center gap-2.5">
            <div className="p-2 bg-[var(--bg-surface-2)] border border-[var(--border-subtle)] rounded-lg text-[var(--accent-lime)]">
              <Cpu className="w-4 h-4" />
            </div>
            <span className="text-xs font-mono-tech text-[var(--text-secondary)]">{category}</span>
          </div>
          <CheckCircle2 className="w-4 h-4 text-[var(--accent-lime)]" />
        </div>
      );
  }
};

export const ProjectCard: React.FC<ProjectCardProps> = ({ project, index, onOpenDetails }) => {
  const { lang, dir, t } = useLanguageTheme();
  const projectNumber = String(index + 1).padStart(2, '0');
  const topTechnologies = project.technologies.slice(0, 3);

  const displayTitle = lang === 'ar' && project.titleAr ? project.titleAr : project.title;
  const displayShortDesc = lang === 'ar' && project.shortDescAr ? project.shortDescAr : project.shortDesc;
  const displayCategory = lang === 'ar' && project.categoryAr ? project.categoryAr : project.category;

  return (
    <div
      onClick={() => onOpenDetails(project)}
      className="bg-[var(--bg-surface)] border border-[var(--border-subtle)] hover:border-[var(--accent-lime)] rounded-2xl p-6 sm:p-7 flex flex-col justify-between group transition-all duration-300 relative overflow-hidden shadow-2xl cursor-pointer"
    >
      {/* Top Meta Header */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <span className="text-sm font-mono-tech font-bold text-[var(--accent-lime)] tracking-wider">
            {projectNumber}
          </span>
          <span className="text-[10px] font-mono-tech text-[var(--text-secondary)] bg-[var(--bg-surface-2)] border border-[var(--border-subtle)] px-2.5 py-1 rounded-full uppercase tracking-wider font-semibold">
            {displayCategory}
          </span>
        </div>

        {/* Project Title */}
        <h3 className="text-xl sm:text-2xl font-display font-bold text-[var(--text-primary)] group-hover:text-[var(--accent-lime)] transition-colors tracking-tight leading-tight mb-3">
          {displayTitle}
        </h3>

        {/* Short Description */}
        <p className="text-xs sm:text-sm font-sans-body text-[var(--text-secondary)] leading-relaxed mb-6 line-clamp-2">
          {displayShortDesc}
        </p>

        {/* Project Visual */}
        <div className="mb-6">
          <ProjectVisual projectId={project.id} category={displayCategory} />
        </div>
      </div>

      {/* Footer Area */}
      <div className="pt-4 border-t border-[var(--border-subtle)] flex items-center justify-between gap-3">
        {/* Technology List */}
        <div className="text-xs font-mono-tech text-[var(--text-secondary)] flex items-center gap-1.5 flex-wrap">
          {topTechnologies.map((tech, i) => (
            <React.Fragment key={tech}>
              <span className="text-[var(--text-secondary)]">{tech}</span>
              {i < topTechnologies.length - 1 && (
                <span className="text-[var(--text-muted)]">·</span>
              )}
            </React.Fragment>
          ))}
        </div>

        {/* Action Controls */}
        <div className="flex items-center gap-2">
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={(e) => e.stopPropagation()}
            className="p-2 text-[var(--text-muted)] hover:text-[var(--text-primary)] transition-colors rounded-lg hover:bg-[var(--bg-surface-2)]"
            title="GitHub Repository"
          >
            <Github className="w-4 h-4" />
          </a>

          <button
            onClick={(e) => {
              e.stopPropagation();
              onOpenDetails(project);
            }}
            className="flex items-center gap-2 bg-[var(--accent-lime)] hover:bg-[var(--accent-lime-hover)] text-[var(--accent-lime-text)] px-4 py-2 rounded-xl text-xs font-display font-bold transition-all cursor-pointer shadow-md shadow-[var(--accent-lime)]/10 group/btn"
          >
            <span>{t.inspectRepo}</span>
            {dir === 'rtl' ? (
              <ArrowLeft className="w-3.5 h-3.5 group-hover/btn:-translate-x-1 transition-transform" />
            ) : (
              <ArrowRight className="w-3.5 h-3.5 group-hover/btn:translate-x-1 transition-transform" />
            )}
          </button>
        </div>
      </div>
    </div>
  );
};
