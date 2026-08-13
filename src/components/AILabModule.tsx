import React, { useState } from 'react';
import { Cpu, Sparkles, FolderGit2 } from 'lucide-react';
import { TECH_SKILLS, PROJECTS } from '../data/portfolioData';
import { useLanguageTheme } from '../context/LanguageThemeContext';

interface AILabModuleProps {
  onOpenProjectById: (projectId: string) => void;
}

export const AILabModule: React.FC<AILabModuleProps> = ({ onOpenProjectById }) => {
  const { lang, t } = useLanguageTheme();
  const [selectedCategory, setSelectedCategory] = useState<string>('ALL');
  const [activeSkillName, setActiveSkillName] = useState<string | null>(null);

  const categories = [
    { id: 'ALL', labelEn: 'ALL', labelAr: 'الكل' },
    { id: 'LLMs & RAG', labelEn: 'LLMs & RAG', labelAr: 'النماذج اللغوية & RAG' },
    { id: 'Computer Vision', labelEn: 'Computer Vision', labelAr: 'الرؤية الحاسوبية' },
    { id: 'Machine Learning', labelEn: 'Machine Learning', labelAr: 'تعلم الآلة' },
    { id: 'Data & SQL', labelEn: 'Data & SQL', labelAr: 'البيانات & SQL' },
    { id: 'Backend & Tools', labelEn: 'Backend & Tools', labelAr: 'الخلفية والأدوات' }
  ];

  const filteredSkills = selectedCategory === 'ALL'
    ? TECH_SKILLS
    : TECH_SKILLS.filter((s) => s.category === selectedCategory);

  const activeSkill = TECH_SKILLS.find((s) => s.name === activeSkillName);
  const relatedProjects = activeSkill
    ? PROJECTS.filter((p) => activeSkill.usedInProjectIds.includes(p.id))
    : [];

  return (
    <div className="bg-[var(--bg-surface)] border border-[var(--border-subtle)] rounded-2xl p-6 sm:p-8 select-none">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-5 border-b border-[var(--border-subtle)]">
        <div>
          <div className="flex items-center gap-2 text-xs font-mono-tech text-[var(--accent-lime)] font-semibold mb-1.5">
            <Cpu className="w-4 h-4 text-[var(--accent-lime)]" />
            <span>{t.aiLabModuleSub}</span>
          </div>
          <h2 className="text-2xl font-display font-extrabold text-[var(--text-primary)]">
            {t.aiLabModuleTitle}
          </h2>
          <p className="text-xs font-sans-body text-[var(--text-secondary)] mt-1">
            {t.aiLabIntro}
          </p>
        </div>

        {/* Category Pills */}
        <div className="flex flex-wrap gap-1.5">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`text-xs px-3 py-1.5 rounded-lg font-mono-tech transition-all cursor-pointer font-semibold ${
                selectedCategory === cat.id
                  ? 'bg-[var(--bg-surface-2)] text-[var(--accent-lime)] border border-[var(--border-strong)] shadow-sm'
                  : 'bg-[var(--bg-os)] text-[var(--text-secondary)] border border-[var(--border-subtle)] hover:text-[var(--text-primary)]'
              }`}
            >
              {lang === 'ar' ? cat.labelAr : cat.labelEn}
            </button>
          ))}
        </div>
      </div>

      {/* Skills Grid */}
      <div className="my-6">
        <div className="text-[10px] font-mono-tech text-[var(--text-muted)] uppercase tracking-wider mb-3">
          {lang === 'ar' ? 'اختر مهارة تقنية لعرض المستودعات المرتبطة بها:' : 'HOVER OR CLICK A TECHNOLOGY NODE:'}
        </div>
        <div className="flex flex-wrap gap-2">
          {filteredSkills.map((skill) => {
            const isSelected = activeSkillName === skill.name;
            return (
              <button
                key={skill.name}
                onMouseEnter={() => setActiveSkillName(skill.name)}
                onClick={() => setActiveSkillName(isSelected ? null : skill.name)}
                className={`flex items-center gap-2 px-3.5 py-2 rounded-xl border text-xs transition-all cursor-pointer font-sans-body ${
                  isSelected
                    ? 'bg-[var(--bg-surface-2)] text-[var(--text-primary)] border-[var(--accent-lime)] shadow-md scale-105'
                    : 'bg-[var(--bg-os)] text-[var(--text-secondary)] border-[var(--border-subtle)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]'
                }`}
              >
                <span
                  className="w-2 h-2 rounded-full shrink-0"
                  style={{ backgroundColor: skill.highlightColor }}
                />
                <span className="font-semibold">{skill.name}</span>
                <span className="text-[9px] text-[var(--text-muted)] font-mono-tech">[{skill.level}]</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Proof Mapping Display */}
      {activeSkill ? (
        <div className="bg-[var(--bg-os)] border border-[var(--accent-lime)]/40 rounded-xl p-5 mt-4 animate-fadeIn">
          <div className="flex items-center justify-between mb-4 pb-3 border-b border-[var(--border-subtle)]">
            <div className="flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-[var(--accent-lime)]" />
              <span className="text-xs font-mono-tech font-bold text-[var(--text-primary)]">
                PROOF OF WORK: {activeSkill.name} [{activeSkill.category}]
              </span>
            </div>
            <span className="text-[10px] font-mono-tech text-[var(--text-secondary)]">
              USED IN {relatedProjects.length} REPOSITORIES
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {relatedProjects.map((p) => (
              <div
                key={p.id}
                onClick={() => onOpenProjectById(p.id)}
                className="bg-[var(--bg-surface)] hover:bg-[var(--bg-surface-2)] border border-[var(--border-subtle)] hover:border-[var(--accent-lime)] p-3.5 rounded-xl cursor-pointer transition-all flex items-center justify-between group"
              >
                <div>
                  <div className="text-[10px] font-mono-tech text-[var(--accent-lime)] uppercase">
                    {lang === 'ar' && p.categoryAr ? p.categoryAr : p.category}
                  </div>
                  <div className="text-sm font-display font-bold text-[var(--text-primary)] group-hover:text-[var(--accent-lime)]">
                    {lang === 'ar' && p.titleAr ? p.titleAr : p.title}
                  </div>
                </div>
                <div className="flex items-center gap-1.5 text-xs font-mono-tech text-[var(--text-secondary)] group-hover:text-[var(--accent-lime)]">
                  <FolderGit2 className="w-4 h-4" />
                  <span>INSPECT</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      ) : (
        <div className="bg-[var(--bg-os)] border border-[var(--border-subtle)] rounded-xl p-4 text-center text-xs text-[var(--text-muted)] font-sans-body">
          {lang === 'ar'
            ? 'انقر على أي تقنية أعلاه لفحص أدلة التطبيق الميداني في المشاريع.'
            : 'Select or hover over any technology node above to inspect implementation proof in projects.'}
        </div>
      )}
    </div>
  );
};
