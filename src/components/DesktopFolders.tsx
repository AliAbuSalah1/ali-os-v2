import React from 'react';
import { Folder, ArrowRight, ArrowLeft } from 'lucide-react';
import { SYSTEM_FOLDERS } from '../data/portfolioData';
import { SystemModule } from '../types';
import { useLanguageTheme } from '../context/LanguageThemeContext';

interface DesktopFoldersProps {
  onOpenFolder: (folderId: SystemModule) => void;
}

export const DesktopFolders: React.FC<DesktopFoldersProps> = ({ onOpenFolder }) => {
  const { lang, dir, t } = useLanguageTheme();

  const folderColorStyles: Record<string, { icon: string; badge: string }> = {
    blue: {
      icon: 'text-[var(--accent-lime)]',
      badge: 'bg-[var(--bg-surface-2)] text-[var(--accent-lime)] border-[var(--border-subtle)]',
    },
    purple: {
      icon: 'text-[var(--accent-violet)]',
      badge: 'bg-[var(--bg-surface-2)] text-[var(--accent-violet)] border-[var(--border-subtle)]',
    },
    orange: {
      icon: 'text-[var(--accent-orange)]',
      badge: 'bg-[var(--bg-surface-2)] text-[var(--accent-orange)] border-[var(--border-subtle)]',
    },
    green: {
      icon: 'text-[var(--accent-emerald)]',
      badge: 'bg-[var(--bg-surface-2)] text-[var(--accent-emerald)] border-[var(--border-subtle)]',
    },
    yellow: {
      icon: 'text-[var(--accent-yellow)]',
      badge: 'bg-[var(--bg-surface-2)] text-[var(--accent-yellow)] border-[var(--border-subtle)]',
    },
    white: {
      icon: 'text-[var(--text-primary)]',
      badge: 'bg-[var(--bg-surface-2)] text-[var(--text-primary)] border-[var(--border-subtle)]',
    },
  };

  const getFolderTitle = (id: SystemModule, defaultName: string) => {
    switch (id) {
      case 'about': return t.about;
      case 'projects': return t.projects;
      case 'ailab': return t.aiLab;
      case 'building': return t.building;
      case 'education': return t.education;
      case 'certificates': return t.certificates;
      default: return defaultName;
    }
  };

  return (
    <section className="my-10 select-none">
      <div className="flex items-center gap-3 mb-5 pb-3 border-b border-[var(--border-subtle)]">
        <span className="w-2 h-2 bg-[var(--accent-lime)] rounded-full" />
        <h2 className="text-xs font-display font-bold uppercase tracking-wider text-[var(--text-primary)]">
          {t.desktopFoldersTitle}
        </h2>
        <span className="ltr:ml-auto rtl:mr-auto text-[10px] font-mono-tech text-[var(--text-muted)]">
          {SYSTEM_FOLDERS.length} DIRECTORIES
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {SYSTEM_FOLDERS.map((folder) => {
          const style = folderColorStyles[folder.color] || folderColorStyles.white;
          const folderTitle = getFolderTitle(folder.id, folder.name);

          return (
            <div
              key={folder.id}
              onClick={() => onOpenFolder(folder.id)}
              className="group bg-[var(--bg-surface)] border border-[var(--border-subtle)] hover:border-[var(--border-strong)] rounded-2xl p-5 transition-all duration-300 cursor-pointer flex flex-col justify-between h-44 hover:shadow-xl hover:bg-[var(--bg-surface-2)]"
            >
              {/* Folder Top Row */}
              <div className="flex items-start justify-between">
                <div className="relative">
                  <Folder className={`w-9 h-9 ${style.icon} transition-transform group-hover:scale-105`} />
                </div>
                <span className={`text-[10px] font-mono-tech px-2.5 py-0.5 rounded-full border font-semibold ${style.badge}`}>
                  {folder.itemCount} {folder.itemCount === 1 ? 'ITEM' : 'ITEMS'}
                </span>
              </div>

              {/* Folder Title & Description */}
              <div className="my-2">
                <div className="text-[10px] font-mono-tech text-[var(--text-muted)] font-semibold tracking-widest uppercase mb-1">
                  DIR // {folder.number}
                </div>
                <h3 className="text-base font-display font-bold text-[var(--text-primary)] group-hover:text-[var(--accent-lime)] transition-colors">
                  {folderTitle}
                </h3>
                <p className="text-xs font-sans-body text-[var(--text-secondary)] line-clamp-1 mt-1">
                  {lang === 'ar' && folder.descriptionAr ? folder.descriptionAr : folder.description}
                </p>
              </div>

              {/* Open Folder Action */}
              <div className="pt-2 border-t border-[var(--border-subtle)] flex items-center justify-between text-xs text-[var(--text-secondary)] group-hover:text-[var(--text-primary)]">
                <span className="text-[10px] font-mono-tech tracking-wider uppercase">
                  {lang === 'ar' ? 'افتح المجلد' : 'EXPLORE DIRECTORY'}
                </span>
                {dir === 'rtl' ? (
                  <ArrowLeft className="w-3.5 h-3.5 transition-transform group-hover:-translate-x-1 text-[var(--accent-lime)]" />
                ) : (
                  <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1 text-[var(--accent-lime)]" />
                )}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};
