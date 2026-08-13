import React, { useState } from 'react';
import { Eye, Camera, CheckCircle2, Activity, Layers, ShieldCheck, ChevronDown, ChevronUp, FileCode2, Cpu, BarChart3, Database } from 'lucide-react';
import { ProjectPipelineDiagram } from './ProjectPipelineDiagram';
import { useLanguageTheme } from '../context/LanguageThemeContext';

export const CurrentBuildingModule: React.FC = () => {
  const { lang, t } = useLanguageTheme();
  const [isInspectorOpen, setIsInspectorOpen] = useState(false);

  const pipelineNodes = [
    { label: 'Indoor / Field Image', iconName: 'Camera', sub: 'Preprocessing & Resizing' },
    { label: 'YOLO12 Detection', iconName: 'Eye', sub: 'Walls, Doors, Windows, Floors' },
    { label: 'Cropped Classifier', iconName: 'Activity', sub: 'EfficientNet / MobileNet' },
    { label: 'Assessment Output', iconName: 'AlertTriangle', sub: 'Damaged vs. Undamaged' }
  ];

  const thesisProgressSteps = lang === 'ar' ? [
    { chapter: 'الفصل 1: المقدمة ومشكلة البحث', status: 'مكتمل', percent: 100, color: 'text-[var(--accent-lime)]' },
    { chapter: 'الفصل 2: مراجعة الأدبيات والعمل السابق', status: 'مكتمل', percent: 100, color: 'text-[var(--accent-lime)]' },
    { chapter: 'الفصل 3: منهجية النظام والنمذجة', status: 'مكتمل', percent: 100, color: 'text-[var(--accent-lime)]' },
    { chapter: 'الفصل 4: تجميع وتدقيق وتوسيع البيانات (Annotation QA)', status: 'قيد التنفيذ', percent: 85, color: 'text-[var(--accent-yellow)]' },
    { chapter: 'الفصل 5: تدريب YOLO12 والتصنيف وتقييم الأداء', status: 'المرحلة القادمة', percent: 20, color: 'text-[var(--text-muted)]' },
  ] : [
    { chapter: 'Chapter 1: Introduction & Problem Statement', status: 'Complete', percent: 100, color: 'text-[var(--accent-lime)]' },
    { chapter: 'Chapter 2: Literature Review & Related Work', status: 'Complete', percent: 100, color: 'text-[var(--accent-lime)]' },
    { chapter: 'Chapter 3: System Methodology & Architecture', status: 'Complete', percent: 100, color: 'text-[var(--accent-lime)]' },
    { chapter: 'Chapter 4: Dataset Annotation & Quality Assurance (QA)', status: 'In Progress', percent: 85, color: 'text-[var(--accent-yellow)]' },
    { chapter: 'Chapter 5: YOLO12 Model Training & Evaluation', status: 'Upcoming', percent: 20, color: 'text-[var(--text-muted)]' },
  ];

  return (
    <div className="bg-[var(--bg-surface)] border border-[var(--border-subtle)] rounded-2xl p-6 sm:p-8 select-none">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-[var(--border-subtle)]">
        <div className="flex items-center gap-2">
          <Eye className="w-5 h-5 text-[var(--accent-orange)]" />
          <span className="text-xs font-mono-tech font-bold text-[var(--accent-orange)] uppercase tracking-wider">
            {t.buildingModuleSub}
          </span>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-[10px] font-mono-tech bg-[var(--accent-lime)]/10 text-[var(--accent-lime)] border border-[var(--accent-lime)]/30 px-3 py-1 rounded-full font-semibold flex items-center gap-1.5">
            <ShieldCheck className="w-3 h-3 text-[var(--accent-lime)]" />
            {lang === 'ar' ? 'المرحلة الحالية: فحص جودة البيانات (Annotation QA)' : 'CURRENT STAGE: ANNOTATION QA'}
          </span>
          <span className="text-[10px] font-mono-tech bg-[var(--bg-surface-2)] text-[var(--accent-orange)] border border-[var(--border-subtle)] px-3 py-1 rounded-full font-semibold flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 bg-[var(--accent-orange)] rounded-full animate-pulse" />
            {lang === 'ar' ? 'إنجاز 70% من البحث' : '70% RESEARCH COMPLETE'}
          </span>
        </div>
      </div>

      <div className="my-6">
        <div className="text-[10px] font-mono-tech text-[var(--text-muted)] font-semibold tracking-widest uppercase mb-1.5">
          {lang === 'ar' ? 'مشروع بحث التخرج — UCAS' : 'GRADUATION RESEARCH PROJECT — UCAS'}
        </div>
        <h2 className="text-2xl sm:text-3xl font-display font-extrabold text-[var(--text-primary)]">
          {t.buildingProjectName}
        </h2>
        <p className="text-sm font-sans-body text-[var(--text-secondary)] mt-2 leading-relaxed max-w-3xl">
          {lang === 'ar'
            ? 'نظام رؤية حاسوبية ثنائي المرحلة للتقييم الأوتوماتيكي لأضرار المباني السكنية لإعادة إعمار غزة. يستقبل الصور ويفحص الأجزاء (جدران، أسقف، أبواب، نوافذ، أرضيات) بنموذج YOLO12 ثم يصنف الضرر (متضرر / غير متضرر) عبر EfficientNet / MobileNet.'
            : 'A two-stage computer vision system for automated damage assessment in residential buildings to support Gaza reconstruction. Detects structural elements (walls, ceilings, doors, windows, floors) via YOLO12, then classifies damage (damaged vs. undamaged) using EfficientNet/MobileNet.'}
        </p>
      </div>

      {/* Visual Pipeline */}
      <ProjectPipelineDiagram nodes={pipelineNodes} isHovered={true} />

      {/* Technical Specifications Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3 my-6 text-xs">
        <div className="bg-[var(--bg-os)] border border-[var(--border-subtle)] p-4 rounded-xl">
          <div className="text-[10px] font-mono-tech text-[var(--text-muted)] font-semibold mb-1">
            {lang === 'ar' ? 'المرحلة 1: الكشف' : 'STAGE 1: DETECTION'}
          </div>
          <div className="text-[var(--text-primary)] font-display font-bold flex items-center gap-2">
            <Camera className="w-4 h-4 text-[var(--accent-orange)]" />
            <span>YOLO12 Element Net</span>
          </div>
        </div>

        <div className="bg-[var(--bg-os)] border border-[var(--border-subtle)] p-4 rounded-xl">
          <div className="text-[10px] font-mono-tech text-[var(--text-muted)] font-semibold mb-1">
            {lang === 'ar' ? 'المرحلة 2: التصنيف' : 'STAGE 2: CLASSIFIER'}
          </div>
          <div className="text-[var(--text-primary)] font-display font-bold flex items-center gap-2">
            <Layers className="w-4 h-4 text-[var(--accent-lime)]" />
            <span>EfficientNet / MobileNet</span>
          </div>
        </div>

        <div className="bg-[var(--bg-os)] border border-[var(--border-subtle)] p-4 rounded-xl">
          <div className="text-[10px] font-mono-tech text-[var(--text-muted)] font-semibold mb-1">
            {lang === 'ar' ? 'البيانات والأدوات' : 'DATA & ANNOTATION'}
          </div>
          <div className="text-[var(--text-primary)] font-display font-bold flex items-center gap-2">
            <Activity className="w-4 h-4 text-[var(--accent-violet)]" />
            <span>Roboflow / CVAT / YOLO</span>
          </div>
        </div>

        <div className="bg-[var(--bg-os)] border border-[var(--border-subtle)] p-4 rounded-xl">
          <div className="text-[10px] font-mono-tech text-[var(--text-muted)] font-semibold mb-1">
            {lang === 'ar' ? 'المؤسسة والمرحلة' : 'INSTITUTION & STAGE'}
          </div>
          <div className="text-[var(--text-primary)] font-display font-bold flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-[var(--accent-emerald)]" />
            <span>{lang === 'ar' ? 'جامعة UCAS — سنة رابعة' : 'UCAS Senior Year'}</span>
          </div>
        </div>
      </div>

      {/* INSPECTOR TOGGLE BUTTON */}
      <button
        onClick={() => setIsInspectorOpen(!isInspectorOpen)}
        className="w-full flex items-center justify-between p-4 bg-[var(--bg-surface-2)] hover:bg-[var(--bg-os)] border border-[var(--border-strong)] rounded-xl transition-all cursor-pointer text-xs font-mono-tech font-bold text-[var(--text-primary)] my-4"
      >
        <div className="flex items-center gap-2">
          <BarChart3 className="w-4 h-4 text-[var(--accent-orange)]" />
          <span>
            {lang === 'ar' ? 'فحص تفاصيل خطة أطروحة البحث والتقدم (~70%)' : 'INSPECT RESEARCH THESIS PIPELINE & METRICS (~70%)'}
          </span>
        </div>
        {isInspectorOpen ? <ChevronUp className="w-4 h-4 text-[var(--accent-orange)]" /> : <ChevronDown className="w-4 h-4" />}
      </button>

      {/* EXPANDABLE RESEARCH INSPECTOR */}
      {isInspectorOpen && (
        <div className="bg-[var(--bg-os)] border border-[var(--border-subtle)] rounded-xl p-5 mb-4 text-xs space-y-4 animate-fadeIn">
          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="font-mono-tech font-bold text-[var(--text-primary)] flex items-center gap-2">
                <Database className="w-4 h-4 text-[var(--accent-lime)]" />
                {lang === 'ar' ? 'تقدم إنجاز الأطروحة العلمية:' : 'Scientific Thesis Progress:'}
              </span>
              <span className="font-mono-tech font-bold text-[var(--accent-orange)]">70% Complete</span>
            </div>
            <div className="w-full bg-[var(--bg-surface-2)] h-2.5 rounded-full overflow-hidden border border-[var(--border-subtle)]">
              <div className="bg-gradient-to-r from-[var(--accent-lime)] to-[var(--accent-orange)] h-full rounded-full transition-all duration-1000 w-[70%]" />
            </div>
          </div>

          <div className="space-y-2 pt-2 border-t border-[var(--border-subtle)]">
            {thesisProgressSteps.map((step, idx) => (
              <div key={idx} className="flex items-center justify-between p-2.5 bg-[var(--bg-surface)] border border-[var(--border-subtle)] rounded-lg">
                <div className="flex items-center gap-2">
                  <span className={`w-2 h-2 rounded-full ${step.percent === 100 ? 'bg-[var(--accent-lime)]' : step.percent >= 80 ? 'bg-[var(--accent-yellow)] animate-pulse' : 'bg-[var(--text-muted)]'}`} />
                  <span className="font-sans-body font-medium text-[var(--text-primary)]">{step.chapter}</span>
                </div>
                <span className={`font-mono-tech text-[10px] font-bold ${step.color}`}>{step.status} ({step.percent}%)</span>
              </div>
            ))}
          </div>
        </div>
      )}

      <div className="bg-[var(--bg-os)] border border-[var(--border-subtle)] rounded-xl p-5 text-xs text-[var(--text-secondary)] font-sans-body leading-relaxed space-y-2">
        <div>
          <strong className="text-[var(--text-primary)] font-mono-tech block mb-1">
            {lang === 'ar' ? 'حالة البحث الحالية (Annotation QA):' : 'Current Research Status (Annotation QA):'}
          </strong>
          {lang === 'ar'
            ? 'تم إنجاز الفصول 1 و2 و3 (المقدمة، مراجعة الأدبيات، والمنهجية)، واكتمل جمع البيانات وترقيمها عبر Roboflow وCVAT. نحن الآن في مرحلة الضمان الفائق للجودة (Annotation QA) لفحص الصناديق المتداخلة، التسميات الخاطئة، وحدود الصور قبل بدء تدريب نموذج YOLO12.'
            : 'Chapters 1-3 (Introduction, Literature Review, Methodology) are complete, alongside dataset collection and annotation via Roboflow/CVAT. The team is currently executing Annotation Quality Assurance (QA) to validate bounding boxes and class labels before training YOLO12.'}
        </div>
      </div>
    </div>
  );
};

