import React, { useState, useEffect } from 'react';
import {
  User,
  FolderGit2,
  Cpu,
  GraduationCap,
  Award,
  Activity,
  Send,
  Download,
  Github,
  Linkedin,
  Twitter,
  Mail,
  ExternalLink,
  Terminal as TerminalIcon,
  MapPin,
  ArrowRight,
  ArrowLeft,
  Shield,
  FileText,
  Instagram,
  Sparkles,
} from 'lucide-react';

import { SystemModule, Project } from './types';
import { PROFILE_DATA, PROJECTS, TECH_SKILLS, EDUCATION, CERTIFICATES, BUILD_LOGS } from './data/portfolioData';
import { SystemBoot } from './components/SystemBoot';
import { SystemBar } from './components/SystemBar';
import { DashboardSidebar } from './components/DashboardSidebar';
import { DesktopFolders } from './components/DesktopFolders';
import { ProjectCard } from './components/ProjectCard';
import { AILabModule } from './components/AILabModule';
import { CurrentBuildingModule } from './components/CurrentBuildingModule';
import { TerminalModal } from './components/TerminalModal';
import { AIAssistantWidget } from './components/AIAssistantWidget';
import { RecruiterModeModal } from './components/RecruiterModeModal';
import { CVViewerModal } from './components/CVViewerModal';
import { ModuleWindow } from './components/ModuleWindow';
import { ProjectPipelineDiagram } from './components/ProjectPipelineDiagram';
import { AnimatedHeroTerminal } from './components/AnimatedHeroTerminal';
import { AnimatedMetricCard } from './components/AnimatedMetricCard';
import { playOSSound } from './utils/audio';
import { LanguageThemeProvider, useLanguageTheme } from './context/LanguageThemeContext';

interface MainOSContentProps {
  onRunBoot: () => void;
}

function MainOSContent({ onRunBoot }: MainOSContentProps) {
  const { lang, dir, t, toggleLanguage } = useLanguageTheme();
  const [activeModule, setActiveModule] = useState<SystemModule>('dashboard');
  const [soundEnabled, setSoundEnabled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Modals
  const [isTerminalOpen, setIsTerminalOpen] = useState(false);
  const [isAssistantOpen, setIsAssistantOpen] = useState(false);
  const [isRecruiterOpen, setIsRecruiterOpen] = useState(false);
  const [isCVOpen, setIsCVOpen] = useState(false);
  const [activeProjectDetail, setActiveProjectDetail] = useState<Project | null>(null);

  // Hero Typing role
  const roles = t.roles;
  const [roleIndex, setRoleIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % roles.length);
    }, 3200);
    return () => clearInterval(timer);
  }, [roles.length]);

  // Global Keyboard Shortcuts Listener (Alt+T, Alt+R, Alt+A, Alt+L)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Check Alt key or Ctrl key for cross-platform / browser safety
      if (e.altKey || e.ctrlKey) {
        const code = e.code;
        const key = e.key ? e.key.toLowerCase() : '';

        if (code === 'KeyT' || key === 't' || key === 'ف') {
          e.preventDefault();
          playOSSound('click', soundEnabled);
          setIsTerminalOpen((prev) => !prev);
        } else if (code === 'KeyR' || key === 'r' || key === 'ق') {
          e.preventDefault();
          playOSSound('click', soundEnabled);
          setIsRecruiterOpen((prev) => !prev);
        } else if (code === 'KeyA' || key === 'a' || key === 'ش') {
          e.preventDefault();
          playOSSound('click', soundEnabled);
          setIsAssistantOpen((prev) => !prev);
        } else if (code === 'KeyL' || key === 'l' || key === 'م') {
          e.preventDefault();
          playOSSound('toggle', soundEnabled);
          toggleLanguage();
        }
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [soundEnabled, toggleLanguage]);

  const handleSelectModule = (mod: SystemModule) => {
    playOSSound('open', soundEnabled);
    setActiveModule(mod);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenFolder = (folderId: SystemModule) => {
    handleSelectModule(folderId);
  };

  const handleToggleSound = () => {
    const next = !soundEnabled;
    setSoundEnabled(next);
    playOSSound('toggle', next);
  };

  return (
    <div className="min-h-screen bg-[var(--bg-os)] text-[var(--text-primary)] flex flex-col os-grid-bg relative selection:bg-[var(--accent-lime)]/30 selection:text-[var(--text-primary)] theme-transition">
      {/* Top Header System Bar */}
      <SystemBar
        soundEnabled={soundEnabled}
        onToggleSound={handleToggleSound}
        onOpenAssistant={() => {
          playOSSound('click', soundEnabled);
          setIsAssistantOpen(true);
        }}
        onOpenTerminal={() => {
          playOSSound('click', soundEnabled);
          setIsTerminalOpen(true);
        }}
        onOpenRecruiterMode={() => {
          playOSSound('click', soundEnabled);
          setIsRecruiterOpen(true);
        }}
        onRunBoot={onRunBoot}
        isMobileMenuOpen={isMobileMenuOpen}
        onToggleMobileMenu={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
      />

      {/* Main OS Layout Container: Horizontal Flex (Sidebar on Left in LTR, Right in RTL) */}
      <div className="flex-1 flex flex-col lg:flex-row w-full max-w-[1600px] mx-auto">
        {/* Sidebar Navigation */}
        <DashboardSidebar
          activeModule={activeModule}
          onSelectModule={handleSelectModule}
          isMobileOpen={isMobileMenuOpen}
          onCloseMobile={() => setIsMobileMenuOpen(false)}
          onOpenRecruiterMode={() => {
            playOSSound('click', soundEnabled);
            setIsRecruiterOpen(true);
          }}
          onOpenTerminal={() => {
            playOSSound('click', soundEnabled);
            setIsTerminalOpen(true);
          }}
          onOpenAssistant={() => {
            playOSSound('click', soundEnabled);
            setIsAssistantOpen(true);
          }}
          onRunBoot={onRunBoot}
        />

        {/* Main Content Workspace Canvas */}
        <main className="flex-1 p-4 sm:p-6 lg:p-8 overflow-x-hidden">
          {/* 01. DASHBOARD MAIN VIEW */}
          {activeModule === 'dashboard' && (
            <div className="space-y-8 animate-fadeIn">
              {/* MAIN HERO SECTION */}
              <div className="bg-[var(--bg-surface)] border border-[var(--border-subtle)] rounded-3xl p-6 sm:p-10 relative overflow-hidden shadow-2xl">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                  {/* Left Column: Massive Editorial Typography */}
                  <div className="lg:col-span-7 space-y-5">
                    <div className="inline-flex items-center gap-2 px-3 py-1 bg-[var(--bg-surface-2)] border border-[var(--border-subtle)] rounded-full text-xs text-[var(--accent-lime)] font-mono-tech font-semibold">
                      <span className="w-2 h-2 rounded-full bg-[var(--accent-lime)] animate-pulse" />
                      <span>{t.systemVersionBadge}</span>
                    </div>

                    <div>
                      <div className="text-xs text-[var(--text-secondary)] uppercase tracking-widest font-mono-tech font-bold mb-2">
                        {t.operatingSystemTag}
                      </div>

                      {/* LEVEL 1 — MASSIVE DISPLAY */}
                      <h1 className="text-4xl sm:text-6xl lg:text-7xl font-display font-extrabold text-[var(--text-primary)] tracking-tight leading-none uppercase">
                        {t.personName}
                      </h1>

                      {/* LEVEL 2 — ROLE */}
                      <div className="text-base sm:text-2xl font-display font-bold text-[var(--accent-lime-dark,var(--accent-lime))] tracking-wider mt-3 flex items-center gap-2">
                        <span>{roles[roleIndex]}</span>
                      </div>
                    </div>

                    {/* LEVEL 3 — EDITORIAL HIGHLIGHTED HERO STATEMENT */}
                    <div className="text-base sm:text-lg font-sans-body text-[var(--text-primary)] font-medium leading-relaxed max-w-xl">
                      {lang === 'ar' ? (
                        <>
                          أبني <span className="highlight-neon mx-1">أنظمة ذكاء اصطناعي</span> تحول البيانات والمشكلات المعقدة إلى حلول عملية.
                        </>
                      ) : (
                        <>
                          I build <span className="highlight-neon mx-1">INTELLIGENT SYSTEMS</span> that turn complex data and problems into practical solutions.
                        </>
                      )}
                    </div>

                    {/* Quick Info Capsules */}
                    <div className="flex flex-wrap gap-2 text-xs font-mono-tech text-[var(--text-secondary)] pt-1">
                      <span className="px-3 py-1.5 bg-[var(--bg-surface-2)] border border-[var(--border-subtle)] rounded-xl flex items-center gap-2">
                        <GraduationCap className="w-3.5 h-3.5 text-[var(--accent-lime)]" />
                        <span>{t.capsuleUcas}</span>
                      </span>
                      <span className="px-3 py-1.5 bg-[var(--bg-surface-2)] border border-[var(--border-subtle)] rounded-xl flex items-center gap-2">
                        <Cpu className="w-3.5 h-3.5 text-[var(--accent-lime)]" />
                        <span>{t.capsuleLlm}</span>
                      </span>
                      <span className="px-3 py-1.5 bg-[var(--bg-surface-2)] border border-[var(--border-subtle)] rounded-xl flex items-center gap-2">
                        <Instagram className="w-3.5 h-3.5 text-[var(--accent-lime)]" />
                        <span>{t.capsuleCreator}</span>
                      </span>
                      <span className="px-3 py-1.5 bg-[var(--bg-surface-2)] border border-[var(--border-subtle)] rounded-xl flex items-center gap-2">
                        <MapPin className="w-3.5 h-3.5 text-[var(--accent-lime)]" />
                        <span>{t.capsuleLocation}</span>
                      </span>
                    </div>

                    {/* Action CTA Buttons */}
                    <div className="pt-4 flex flex-wrap items-center gap-3">
                      <button
                        onClick={() => handleSelectModule('projects')}
                        className="flex items-center gap-2.5 bg-[var(--text-primary)] hover:bg-[var(--accent-lime)] text-[var(--bg-surface)] hover:text-[var(--accent-lime-text)] font-display font-extrabold px-6 py-3 rounded-xl text-xs transition-all cursor-pointer shadow-lg"
                      >
                        <span>{t.viewProjects}</span>
                        {dir === 'rtl' ? <ArrowLeft className="w-4 h-4" /> : <ArrowRight className="w-4 h-4" />}
                      </button>

                      <button
                        onClick={() => setIsCVOpen(true)}
                        className="flex items-center gap-2 bg-[var(--bg-surface-2)] hover:bg-[var(--bg-surface)] text-[var(--text-primary)] border border-[var(--border-subtle)] font-display font-semibold px-5 py-3 rounded-xl text-xs transition-all cursor-pointer"
                      >
                        <Download className="w-4 h-4 text-[var(--accent-lime)]" />
                        <span>{t.downloadCV}</span>
                      </button>

                      <div className="flex items-center gap-2 ltr:pl-2 rtl:pr-2 ltr:border-l rtl:border-r border-[var(--border-subtle)]">
                        <a
                          href={PROFILE_DATA.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="p-2.5 bg-[var(--bg-surface-2)] hover:bg-[var(--bg-surface)] text-[var(--text-primary)] rounded-xl border border-[var(--border-subtle)] transition-all"
                          title="GitHub Profile"
                        >
                          <Github className="w-4 h-4" />
                        </a>
                        <a
                          href={PROFILE_DATA.linkedin}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="p-2.5 bg-[var(--bg-surface-2)] hover:bg-[var(--bg-surface)] text-[var(--text-primary)] rounded-xl border border-[var(--border-subtle)] transition-all"
                          title="LinkedIn Profile"
                        >
                          <Linkedin className="w-4 h-4" />
                        </a>
                        <a
                          href={PROFILE_DATA.twitter}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="p-2.5 bg-[var(--bg-surface-2)] hover:bg-[var(--bg-surface)] text-[var(--text-primary)] rounded-xl border border-[var(--border-subtle)] transition-all"
                          title="X (Twitter) Profile"
                        >
                          <Twitter className="w-4 h-4 text-[var(--accent-lime)]" />
                        </a>
                      </div>
                    </div>

                    {/* KEYBOARD SHORTCUTS HINT STRIP (CLICKABLE OR PRESSABLE) */}
                    <div className="pt-3 flex flex-wrap items-center gap-2 text-[10px] font-mono-tech text-[var(--text-muted)] select-none">
                      <span className="font-semibold text-[var(--text-secondary)]">{lang === 'ar' ? 'اختصارات النظام:' : 'OS Shortcuts:'}</span>
                      
                      <button
                        onClick={() => {
                          playOSSound('click', soundEnabled);
                          setIsTerminalOpen((prev) => !prev);
                        }}
                        className="flex items-center gap-1 hover:opacity-80 cursor-pointer group"
                        title="Click or press Alt+T"
                      >
                        <span className="px-1.5 py-0.5 bg-[var(--bg-os)] border border-[var(--border-subtle)] rounded text-[var(--accent-lime)] font-bold group-hover:border-[var(--accent-lime)] transition-all">Alt+T</span>
                        <span className="group-hover:text-[var(--text-primary)] transition-all">Terminal</span>
                      </button>

                      <span className="text-[var(--border-strong)]">|</span>

                      <button
                        onClick={() => {
                          playOSSound('click', soundEnabled);
                          setIsRecruiterOpen((prev) => !prev);
                        }}
                        className="flex items-center gap-1 hover:opacity-80 cursor-pointer group"
                        title="Click or press Alt+R"
                      >
                        <span className="px-1.5 py-0.5 bg-[var(--bg-os)] border border-[var(--border-subtle)] rounded text-[var(--accent-yellow)] font-bold group-hover:border-[var(--accent-yellow)] transition-all">Alt+R</span>
                        <span className="group-hover:text-[var(--text-primary)] transition-all">Recruiter</span>
                      </button>

                      <span className="text-[var(--border-strong)]">|</span>

                      <button
                        onClick={() => {
                          playOSSound('click', soundEnabled);
                          setIsAssistantOpen((prev) => !prev);
                        }}
                        className="flex items-center gap-1 hover:opacity-80 cursor-pointer group"
                        title="Click or press Alt+A"
                      >
                        <span className="px-1.5 py-0.5 bg-[var(--bg-os)] border border-[var(--border-subtle)] rounded text-[var(--accent-violet)] font-bold group-hover:border-[var(--accent-violet)] transition-all">Alt+A</span>
                        <span className="group-hover:text-[var(--text-primary)] transition-all">AI Bot</span>
                      </button>

                      <span className="text-[var(--border-strong)]">|</span>

                      <button
                        onClick={() => {
                          playOSSound('toggle', soundEnabled);
                          toggleLanguage();
                        }}
                        className="flex items-center gap-1 hover:opacity-80 cursor-pointer group"
                        title="Click or press Alt+L"
                      >
                        <span className="px-1.5 py-0.5 bg-[var(--bg-os)] border border-[var(--border-subtle)] rounded text-[var(--text-primary)] font-bold group-hover:border-[var(--accent-lime)] transition-all">Alt+L</span>
                        <span className="group-hover:text-[var(--text-primary)] transition-all">AR/EN</span>
                      </button>
                    </div>
                  </div>

                  {/* Right Column: Hero Terminal Box (Animated & Interactive) */}
                  <div className="lg:col-span-5 h-full">
                    <AnimatedHeroTerminal onOpenFullCLI={() => setIsTerminalOpen(true)} />
                  </div>
                </div>
              </div>

              {/* STATS METRIC CARDS (ANIMATED COUNTERS) */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                <AnimatedMetricCard
                  numericValue={5}
                  suffix="+"
                  label={t.statProjects}
                  sublabel={t.statProjectsSub}
                  accentColorClass="text-[var(--accent-lime)]"
                />
                <AnimatedMetricCard
                  numericValue={4}
                  label={t.statDomains}
                  sublabel={t.statDomainsSub}
                  accentColorClass="text-[var(--accent-violet)]"
                />
                <AnimatedMetricCard
                  textValue="YOLO"
                  label={t.statGrad}
                  sublabel={t.statGradSub}
                  accentColorClass="text-[var(--accent-orange)]"
                />
                <AnimatedMetricCard
                  textValue="4TH YEAR"
                  label={t.statDegree}
                  sublabel={t.statDegreeSub}
                  accentColorClass="text-[var(--accent-emerald)]"
                />
              </div>

              {/* MARQUEE TICKER BANNER */}
              <div className="bg-[var(--bg-surface)] border border-[var(--border-subtle)] rounded-xl py-2.5 px-4 overflow-hidden text-xs text-[var(--text-secondary)] font-mono-tech flex items-center select-none">
                <div className="animate-marquee whitespace-nowrap flex gap-8">
                  {t.marqueeTexts.map((txt, idx) => (
                    <React.Fragment key={idx}>
                      <span className="flex items-center gap-2 text-[var(--accent-lime)] font-semibold">
                        <span className="w-2 h-2 rounded-full bg-[var(--accent-lime)] animate-pulse" />
                        {txt}
                      </span>
                      <span>●</span>
                    </React.Fragment>
                  ))}
                  {t.marqueeTexts.map((txt, idx) => (
                    <React.Fragment key={`dup-${idx}`}>
                      <span className="flex items-center gap-2 text-[var(--accent-lime)] font-semibold">
                        <span className="w-2 h-2 rounded-full bg-[var(--accent-lime)] animate-pulse" />
                        {txt}
                      </span>
                      <span>●</span>
                    </React.Fragment>
                  ))}
                </div>
              </div>

              {/* TECH ARSENAL MARQUEE TICKER */}
              <div className="bg-[var(--bg-surface)] border border-[var(--border-subtle)] rounded-2xl p-5 overflow-hidden">
                <div className="flex items-center justify-between pb-3 border-b border-[var(--border-subtle)] mb-3">
                  <div className="flex items-center gap-2.5">
                    <span className="w-2.5 h-2.5 bg-[var(--accent-lime)] rounded-full animate-pulse" />
                    <h2 className="text-xs font-display font-bold text-[var(--text-primary)] uppercase tracking-wider">
                      {t.techArsenalTitle}
                    </h2>
                  </div>
                  <button
                    onClick={() => handleSelectModule('ailab')}
                    className="text-xs font-display text-[var(--accent-lime)] hover:underline font-bold cursor-pointer flex items-center gap-1"
                  >
                    <span>{t.exploreAILab}</span>
                    {dir === 'rtl' ? <ArrowLeft className="w-3 h-3" /> : <ArrowRight className="w-3 h-3" />}
                  </button>
                </div>

                <div className="relative w-full overflow-hidden py-1">
                  <div className="animate-marquee flex gap-3 whitespace-nowrap">
                    {[...TECH_SKILLS, ...TECH_SKILLS].map((skill, idx) => (
                      <button
                        key={`${skill.name}-${idx}`}
                        onClick={() => handleSelectModule('ailab')}
                        className="group flex items-center gap-2.5 px-4 py-2 bg-[var(--bg-os)] hover:bg-[var(--accent-lime)] text-[var(--text-primary)] hover:text-[#090A09] border border-[var(--border-subtle)] rounded-xl text-xs font-mono-tech font-bold transition-all cursor-pointer shrink-0 shadow-sm"
                      >
                        <span className="w-2 h-2 rounded-full bg-[var(--accent-lime)] group-hover:bg-[#090A09] shrink-0" />
                        <span>{skill.name}</span>
                        <span className="text-[10px] text-[var(--text-muted)] group-hover:text-[#090A09] uppercase">({skill.category})</span>
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* SYSTEM FILES / DESKTOP FOLDERS */}
              <DesktopFolders onOpenFolder={handleOpenFolder} />

              {/* FEATURED PROJECTS — LIVE PREVIEW */}
              <section className="space-y-5">
                <div className="flex items-center justify-between pb-3 border-b border-[var(--border-subtle)]">
                  <div className="flex items-center gap-3">
                    <span className="text-xs font-mono-tech font-bold text-[var(--accent-lime)] bg-[var(--bg-surface-2)] border border-[var(--border-subtle)] px-3 py-1 rounded-full">
                      03 {t.projects}
                    </span>
                    <h2 className="text-sm font-display font-bold uppercase tracking-wider text-[var(--text-primary)]">
                      {t.featuredProjectsTitle}
                    </h2>
                  </div>
                  <button
                    onClick={() => handleSelectModule('projects')}
                    className="text-xs font-display text-[var(--accent-lime)] hover:underline font-bold cursor-pointer flex items-center gap-1"
                  >
                    <span>{t.viewAllProjects} ({PROJECTS.length})</span>
                    {dir === 'rtl' ? <ArrowLeft className="w-3.5 h-3.5" /> : <ArrowRight className="w-3.5 h-3.5" />}
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {PROJECTS.slice(0, 4).map((project, index) => (
                    <ProjectCard
                      key={project.id}
                      project={project}
                      index={index}
                      onOpenDetails={(p) => setActiveProjectDetail(p)}
                    />
                  ))}
                </div>
              </section>

              {/* SYSTEM OVERVIEW SECTION */}
              <section className="bg-[var(--bg-surface)] border border-[var(--border-subtle)] rounded-2xl p-6 sm:p-8">
                <div className="flex items-center gap-2.5 mb-5 pb-3 border-b border-[var(--border-subtle)]">
                  <Shield className="w-4 h-4 text-[var(--accent-lime)]" />
                  <h2 className="text-sm font-display font-bold uppercase tracking-wider text-[var(--text-primary)]">
                    {t.systemOverviewTitle}
                  </h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-xs">
                  {/* Profile Summary File */}
                  <div className="bg-[var(--bg-os)] border border-[var(--border-subtle)] p-5 rounded-2xl flex flex-col justify-between">
                    <div>
                      <div className="text-[10px] font-mono-tech text-[var(--accent-lime)] font-bold uppercase mb-2 flex items-center gap-2">
                        <FileText className="w-3.5 h-3.5" />
                        <span>{t.profileSummaryFile}</span>
                      </div>
                      <p className="text-[var(--text-secondary)] font-sans-body leading-relaxed text-sm">
                        {lang === 'ar'
                          ? 'علي أبو صلاح — مهندس ذكاء اصطناعي وعالم بيانات، أبني أنظمة ذكية تحول البيانات والمعلومات المعقدة إلى حلول عملية قابلة للاستخدام.'
                          : PROFILE_DATA.bio}
                      </p>
                    </div>

                    <button
                      onClick={() => handleSelectModule('about')}
                      className="mt-4 pt-3 border-t border-[var(--border-subtle)] text-xs font-display text-[var(--accent-lime)] hover:underline font-bold flex items-center justify-between cursor-pointer"
                    >
                      <span>{t.readFullAbout}</span>
                      {dir === 'rtl' ? <ArrowLeft className="w-3.5 h-3.5" /> : <ArrowRight className="w-3.5 h-3.5" />}
                    </button>
                  </div>

                  {/* Education Summary */}
                  <div className="bg-[var(--bg-os)] border border-[var(--border-subtle)] p-5 rounded-2xl flex flex-col justify-between">
                    <div>
                      <div className="text-[10px] font-mono-tech text-[var(--accent-emerald)] font-bold uppercase mb-2 flex items-center gap-2">
                        <GraduationCap className="w-3.5 h-3.5" />
                        <span>{t.academicsFile}</span>
                      </div>
                      <div className="space-y-2">
                        <div className="text-xs">
                          <div className="font-display font-bold text-[var(--text-primary)] text-sm">
                            {lang === 'ar' ? 'هندسة حاسوب — متخصص في علم البيانات والذكاء الاصطناعي' : EDUCATION.degree}
                          </div>
                          <div className="text-[var(--text-secondary)] font-sans-body">
                            {lang === 'ar' && EDUCATION.institutionAr ? EDUCATION.institutionAr : EDUCATION.institution}
                          </div>
                          <div className="text-[10px] font-mono-tech text-[var(--text-muted)]">
                            {lang === 'ar' && EDUCATION.statusAr ? EDUCATION.statusAr : EDUCATION.status}
                          </div>
                        </div>
                      </div>
                    </div>

                    <button
                      onClick={() => handleSelectModule('education')}
                      className="mt-4 pt-3 border-t border-[var(--border-subtle)] text-xs font-display text-[var(--accent-emerald)] hover:underline font-bold flex items-center justify-between cursor-pointer"
                    >
                      <span>{t.inspectAcademics}</span>
                      {dir === 'rtl' ? <ArrowLeft className="w-3.5 h-3.5" /> : <ArrowRight className="w-3.5 h-3.5" />}
                    </button>
                  </div>

                  {/* SkillAI Academy — Founder Project Card */}
                  <div className="bg-[var(--bg-os)] border border-[var(--border-subtle)] hover:border-[var(--accent-lime)] transition-all p-5 rounded-2xl flex flex-col justify-between space-y-3">
                    <div className="space-y-3">
                      {/* Top Header Row */}
                      <div className="flex items-center justify-between pb-2.5 border-b border-[var(--border-subtle)]">
                        <div className="flex items-center gap-2">
                          <Sparkles className="w-3.5 h-3.5 text-[var(--accent-lime)]" />
                          <span className="font-display font-extrabold text-xs text-[var(--text-primary)] tracking-wider uppercase">
                            {PROFILE_DATA.initiative.name}
                          </span>
                        </div>
                        <span className="flex items-center gap-1.5 px-2 py-0.5 bg-[var(--bg-surface-2)] border border-[var(--border-subtle)] rounded-full text-[9px] font-mono-tech text-[var(--accent-lime)] font-bold">
                          <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent-lime)] animate-pulse" />
                          {lang === 'ar' ? PROFILE_DATA.initiative.statusAr : PROFILE_DATA.initiative.status}
                        </span>
                      </div>

                      {/* Founder Badge */}
                      <div className="inline-block px-2 py-0.5 bg-[var(--bg-surface-2)] border border-[var(--border-subtle)] rounded text-[9px] font-mono-tech font-bold text-[var(--accent-lime)]">
                        {lang === 'ar' ? PROFILE_DATA.initiative.badgeAr : PROFILE_DATA.initiative.badge}
                      </div>

                      {/* Vision Paragraph */}
                      <p className="text-xs font-sans-body text-[var(--text-secondary)] leading-relaxed">
                        {lang === 'ar' ? PROFILE_DATA.initiative.visionAr : PROFILE_DATA.initiative.vision}
                      </p>

                      {/* Focus Pillars */}
                      <div className="pt-2 border-t border-[var(--border-subtle)]">
                        <div className="text-[9px] font-mono-tech text-[var(--text-muted)] font-semibold uppercase mb-1.5">
                          {lang === 'ar' ? 'مجالات التركيز المخطط لها:' : 'CURRENT FOCUS PILLARS:'}
                        </div>
                        <div className="flex flex-wrap gap-1">
                          {PROFILE_DATA.initiative.focusAreas.map((pill, i) => (
                            <span
                              key={i}
                              className="px-2 py-0.5 bg-[var(--bg-surface-2)] border border-[var(--border-subtle)] rounded text-[9px] font-mono-tech text-[var(--text-primary)] font-semibold"
                            >
                              {lang === 'ar' ? pill.ar : pill.en}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>

                    {/* Footer Row */}
                    <div className="pt-3 border-t border-[var(--border-subtle)] flex items-center justify-between gap-2 text-xs">
                      <div className="font-mono-tech text-[9px] text-[var(--text-muted)] truncate">
                        <span className="text-[var(--text-secondary)] font-bold">
                          {lang === 'ar' ? PROFILE_DATA.initiative.founderTitleAr : PROFILE_DATA.initiative.founderTitle}:
                        </span>{' '}
                        <span className="text-[var(--text-primary)] font-bold">
                          {lang === 'ar' ? PROFILE_DATA.initiative.founderAr : PROFILE_DATA.initiative.founder}
                        </span>
                      </div>

                      <div className="flex items-center gap-1.5 shrink-0">
                        <button
                          onClick={() => handleSelectModule('contact')}
                          className="px-2.5 py-1 bg-[var(--accent-lime)] text-[var(--accent-lime-text)] hover:opacity-90 rounded-md text-[9px] font-mono-tech font-bold transition-all cursor-pointer shadow-sm"
                        >
                          {t.contactFounder}
                        </button>
                        <a
                          href={PROFILE_DATA.initiative.instagram}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="p-1 bg-[var(--bg-surface-2)] border border-[var(--border-subtle)] hover:border-[var(--accent-lime)] text-[var(--text-primary)] rounded-md transition-all cursor-pointer"
                          title="Visit @skillai_academy"
                        >
                          <ExternalLink className="w-3.5 h-3.5" />
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              </section>
            </div>
          )}

          {/* 01. ABOUT MODULE */}
          {activeModule === 'about' && (
            <div className="space-y-6 animate-fadeIn">
              <div className="flex items-center justify-between pb-3 border-b border-[var(--border-subtle)]">
                <button
                  onClick={() => handleSelectModule('dashboard')}
                  className="flex items-center gap-2 px-4 py-2 bg-[var(--text-primary)] hover:bg-[var(--accent-lime)] text-[var(--bg-os)] hover:text-[#090A09] rounded-xl text-xs font-display font-extrabold transition-all cursor-pointer shadow-md"
                >
                  {dir === 'rtl' ? <ArrowRight className="w-4 h-4" /> : <ArrowLeft className="w-4 h-4" />}
                  <span>{t.backToDashboard}</span>
                </button>
                <span className="text-xs font-mono-tech text-[var(--text-muted)] uppercase tracking-wider font-bold">
                  ABOUT // FOLDER_VIEW
                </span>
              </div>

              <div className="bg-[var(--bg-surface)] border border-[var(--border-subtle)] rounded-2xl p-6 sm:p-8">
                <div className="flex items-center gap-2 text-xs font-mono-tech text-[var(--accent-lime)] font-bold mb-2">
                  <User className="w-4 h-4" />
                  <span>{t.aboutModuleSub}</span>
                </div>
                <h1 className="text-3xl font-display font-extrabold text-[var(--text-primary)]">
                  {t.aboutModuleTitle}
                </h1>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 my-8">
                  <div className="space-y-4 font-sans-body text-sm sm:text-base text-[var(--text-primary)] leading-relaxed whitespace-pre-line">
                    <h3 className="text-lg font-display font-bold text-[var(--accent-lime)]">{t.aboutBioHeader}</h3>
                    <p>{t.aboutFullText}</p>
                  </div>

                  <div className="bg-[var(--bg-os)] border border-[var(--border-subtle)] p-6 rounded-2xl space-y-4 font-mono-tech text-xs">
                    <div className="text-[var(--accent-lime)] font-bold border-b border-[var(--border-subtle)] pb-2">
                      {t.systemSpecsHeader}:
                    </div>
                    <div className="flex justify-between py-1 border-b border-[var(--border-subtle)]">
                      <span className="text-[var(--text-muted)]">NAME:</span>
                      <span className="text-[var(--text-primary)] font-bold">
                        {lang === 'ar' ? 'علي أبو صلاح' : PROFILE_DATA.name}
                      </span>
                    </div>
                    <div className="flex justify-between py-1 border-b border-[var(--border-subtle)]">
                      <span className="text-[var(--text-muted)]">{t.specTitle}:</span>
                      <span className="text-[var(--text-primary)] font-bold">
                        {lang === 'ar' ? 'مهندس ذكاء اصطناعي | علم البيانات | تعلم الآلة' : PROFILE_DATA.title}
                      </span>
                    </div>
                    <div className="flex justify-between py-1 border-b border-[var(--border-subtle)]">
                      <span className="text-[var(--text-muted)]">{t.specEducation}:</span>
                      <span className="text-[var(--text-primary)] font-bold">
                        {lang === 'ar'
                          ? 'هندسة حاسوب — متخصص في علم البيانات والذكاء الاصطناعي (UCAS)'
                          : 'Computer Engineering - Data Science & AI (UCAS)'}
                      </span>
                    </div>
                    <div className="flex justify-between py-1 border-b border-[var(--border-subtle)]">
                      <span className="text-[var(--text-muted)]">{t.specLocation}:</span>
                      <span className="text-[var(--text-primary)] font-bold">
                        {lang === 'ar' ? 'غزة، فلسطين' : 'Gaza, Palestine'}
                      </span>
                    </div>
                    <div className="flex justify-between py-1 border-b border-[var(--border-subtle)]">
                      <span className="text-[var(--text-muted)]">{t.specStatus}:</span>
                      <span className="text-[var(--accent-lime)] font-bold">
                        {lang === 'ar' ? 'متاح للفرص الوظيفية' : 'AVAILABLE FOR OPPORTUNITIES'}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* 02. PROJECTS MODULE */}
          {activeModule === 'projects' && (
            <div className="space-y-6 animate-fadeIn">
              <div className="flex items-center justify-between pb-3 border-b border-[var(--border-subtle)]">
                <button
                  onClick={() => handleSelectModule('dashboard')}
                  className="flex items-center gap-2 px-4 py-2 bg-[var(--text-primary)] hover:bg-[var(--accent-lime)] text-[var(--bg-os)] hover:text-[#090A09] rounded-xl text-xs font-display font-extrabold transition-all cursor-pointer shadow-md"
                >
                  {dir === 'rtl' ? <ArrowRight className="w-4 h-4" /> : <ArrowLeft className="w-4 h-4" />}
                  <span>{t.backToDashboard}</span>
                </button>
                <span className="text-xs font-mono-tech text-[var(--text-muted)] uppercase tracking-wider font-bold">
                  PROJECTS // FOLDER_VIEW
                </span>
              </div>

              <div className="bg-[var(--bg-surface)] border border-[var(--border-subtle)] rounded-2xl p-6 sm:p-8">
                <div className="flex items-center justify-between pb-4 border-b border-[var(--border-subtle)]">
                  <div>
                    <div className="flex items-center gap-2 text-xs font-mono-tech text-[var(--accent-lime)] font-bold mb-1">
                      <FolderGit2 className="w-4 h-4" />
                      <span>{t.projectsModuleSub}</span>
                    </div>
                    <h1 className="text-3xl font-display font-extrabold text-[var(--text-primary)]">
                      {t.projectsModuleTitle}
                    </h1>
                  </div>
                  <span className="text-xs font-mono-tech text-[var(--text-secondary)] bg-[var(--bg-os)] border border-[var(--border-subtle)] px-3 py-1.5 rounded-full font-bold">
                    {PROJECTS.length} {t.verifiedReposCount}
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 my-8">
                  {PROJECTS.map((project, index) => (
                    <ProjectCard
                      key={project.id}
                      project={project}
                      index={index}
                      onOpenDetails={(p) => setActiveProjectDetail(p)}
                    />
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* 03. AI LAB MODULE */}
          {activeModule === 'ailab' && (
            <div className="space-y-6 animate-fadeIn">
              <div className="flex items-center justify-between pb-3 border-b border-[var(--border-subtle)]">
                <button
                  onClick={() => handleSelectModule('dashboard')}
                  className="flex items-center gap-2 px-4 py-2 bg-[var(--text-primary)] hover:bg-[var(--accent-lime)] text-[var(--bg-os)] hover:text-[#090A09] rounded-xl text-xs font-display font-extrabold transition-all cursor-pointer shadow-md"
                >
                  {dir === 'rtl' ? <ArrowRight className="w-4 h-4" /> : <ArrowLeft className="w-4 h-4" />}
                  <span>{t.backToDashboard}</span>
                </button>
                <span className="text-xs font-mono-tech text-[var(--text-muted)] uppercase tracking-wider font-bold">
                  AI_LAB // FOLDER_VIEW
                </span>
              </div>
              <AILabModule onOpenProjectById={(pid) => {
                const found = PROJECTS.find((p) => p.id === pid);
                if (found) setActiveProjectDetail(found);
              }} />
            </div>
          )}

          {/* 04. GRADUATION RESEARCH LAB */}
          {activeModule === 'building' && (
            <div className="space-y-6 animate-fadeIn">
              <div className="flex items-center justify-between pb-3 border-b border-[var(--border-subtle)]">
                <button
                  onClick={() => handleSelectModule('dashboard')}
                  className="flex items-center gap-2 px-4 py-2 bg-[var(--text-primary)] hover:bg-[var(--accent-lime)] text-[var(--bg-os)] hover:text-[#090A09] rounded-xl text-xs font-display font-extrabold transition-all cursor-pointer shadow-md"
                >
                  {dir === 'rtl' ? <ArrowRight className="w-4 h-4" /> : <ArrowLeft className="w-4 h-4" />}
                  <span>{t.backToDashboard}</span>
                </button>
                <span className="text-xs font-mono-tech text-[var(--text-muted)] uppercase tracking-wider font-bold">
                  GRADUATION_LAB // FOLDER_VIEW
                </span>
              </div>
              <CurrentBuildingModule />
            </div>
          )}

          {/* 05. EDUCATION MODULE */}
          {activeModule === 'education' && (
            <div className="space-y-6 animate-fadeIn">
              <div className="flex items-center justify-between pb-3 border-b border-[var(--border-subtle)]">
                <button
                  onClick={() => handleSelectModule('dashboard')}
                  className="flex items-center gap-2 px-4 py-2 bg-[var(--text-primary)] hover:bg-[var(--accent-lime)] text-[var(--bg-os)] hover:text-[#090A09] rounded-xl text-xs font-display font-extrabold transition-all cursor-pointer shadow-md"
                >
                  {dir === 'rtl' ? <ArrowRight className="w-4 h-4" /> : <ArrowLeft className="w-4 h-4" />}
                  <span>{t.backToDashboard}</span>
                </button>
                <span className="text-xs font-mono-tech text-[var(--text-muted)] uppercase tracking-wider font-bold">
                  EDUCATION // FOLDER_VIEW
                </span>
              </div>

              <div className="bg-[var(--bg-surface)] border border-[var(--border-subtle)] rounded-2xl p-6 sm:p-8">
                <div className="flex items-center gap-2 text-xs font-mono-tech text-[var(--accent-lime)] font-bold mb-1">
                  <GraduationCap className="w-4 h-4" />
                  <span>{t.educationModuleSub}</span>
                </div>
                <h1 className="text-3xl font-display font-extrabold text-[var(--text-primary)]">
                  {t.educationModuleTitle}
                </h1>

                <div className="my-8">
                  <div className="bg-[var(--bg-os)] border border-[var(--border-subtle)] rounded-2xl p-6 sm:p-8">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[var(--border-subtle)] pb-4 mb-4">
                      <div>
                        <h3 className="text-xl font-display font-bold text-[var(--text-primary)]">
                          {lang === 'ar' && EDUCATION.degreeAr ? EDUCATION.degreeAr : `${EDUCATION.degree} in ${EDUCATION.field}`}
                        </h3>
                        <div className="text-sm font-sans-body text-[var(--accent-lime)] font-semibold">
                          {lang === 'ar' && EDUCATION.institutionAr ? EDUCATION.institutionAr : EDUCATION.institution}
                        </div>
                      </div>
                      <span className="text-xs font-mono-tech text-[var(--text-secondary)] bg-[var(--bg-surface-2)] px-3 py-1 rounded-full border border-[var(--border-subtle)] w-fit">
                        {lang === 'ar' && EDUCATION.statusAr ? EDUCATION.statusAr : EDUCATION.status}
                      </span>
                    </div>

                    <div className="space-y-4">
                      <div className="text-xs font-mono-tech text-[var(--accent-lime)] uppercase font-bold">{t.focusAreasHeader}</div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {EDUCATION.focusAreas.map((area) => (
                          <div key={area} className="p-3 bg-[var(--bg-surface-2)] rounded-xl border border-[var(--border-subtle)] text-xs text-[var(--text-primary)] font-sans-body flex items-center gap-2">
                            <span className="w-2 h-2 rounded-full bg-[var(--accent-lime)]" />
                            <span>{area}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* 06. CERTIFICATES MODULE */}
          {activeModule === 'certificates' && (
            <div className="space-y-6 animate-fadeIn">
              <div className="flex items-center justify-between pb-3 border-b border-[var(--border-subtle)]">
                <button
                  onClick={() => handleSelectModule('dashboard')}
                  className="flex items-center gap-2 px-4 py-2 bg-[var(--text-primary)] hover:bg-[var(--accent-lime)] text-[var(--bg-os)] hover:text-[#090A09] rounded-xl text-xs font-display font-extrabold transition-all cursor-pointer shadow-md"
                >
                  {dir === 'rtl' ? <ArrowRight className="w-4 h-4" /> : <ArrowLeft className="w-4 h-4" />}
                  <span>{t.backToDashboard}</span>
                </button>
                <span className="text-xs font-mono-tech text-[var(--text-muted)] uppercase tracking-wider font-bold">
                  CERTIFICATES // FOLDER_VIEW
                </span>
              </div>

              <div className="bg-[var(--bg-surface)] border border-[var(--border-subtle)] rounded-2xl p-6 sm:p-8">
                <div className="flex items-center gap-2 text-xs font-mono-tech text-[var(--accent-lime)] font-bold mb-1">
                  <Award className="w-4 h-4" />
                  <span>{t.certificatesModuleSub}</span>
                </div>
                <h1 className="text-3xl font-display font-extrabold text-[var(--text-primary)]">
                  {t.certificatesModuleTitle}
                </h1>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 my-8">
                  {CERTIFICATES.map((cert) => {
                    const displayTitle = lang === 'ar' && cert.titleAr ? cert.titleAr : cert.title;
                    const displayIssuer = lang === 'ar' && cert.issuerAr ? cert.issuerAr : cert.issuer;
                    const displayCategory = lang === 'ar' && cert.categoryAr ? cert.categoryAr : cert.category;

                    const CardContent = (
                      <>
                        <div>
                          <div className="flex items-center justify-between mb-3">
                            <span className="text-xs font-mono-tech text-[var(--accent-lime)] font-bold uppercase">{cert.badgeText}</span>
                            <span className="text-[10px] font-mono-tech text-[var(--text-muted)]">{displayCategory}</span>
                          </div>
                          <h3 className="text-lg font-display font-bold text-[var(--text-primary)] group-hover:text-[var(--accent-lime)] transition-colors mb-1">{displayTitle}</h3>
                          <div className="text-xs font-sans-body text-[var(--text-secondary)] mb-4">{displayIssuer}</div>
                        </div>
                        <div className="pt-3 border-t border-[var(--border-subtle)] text-xs font-display text-[var(--accent-lime)] font-bold flex items-center justify-between">
                          <span>{lang === 'ar' ? `صادرة من ${displayIssuer}` : `ISSUED BY ${cert.issuer.toUpperCase()}`}</span>
                          <ExternalLink className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                        </div>
                      </>
                    );

                    return cert.url ? (
                      <a
                        key={cert.title}
                        href={cert.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group bg-[var(--bg-os)] border border-[var(--border-subtle)] hover:border-[var(--accent-lime)] rounded-2xl p-6 transition-all flex flex-col justify-between cursor-pointer hover:shadow-md"
                      >
                        {CardContent}
                      </a>
                    ) : (
                      <div
                        key={cert.title}
                        className="bg-[var(--bg-os)] border border-[var(--border-subtle)] rounded-2xl p-6 transition-all flex flex-col justify-between"
                      >
                        {CardContent}
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {/* 07. BUILD LOG MODULE */}
          {activeModule === 'activity' && (
            <div className="space-y-6 animate-fadeIn">
              <div className="flex items-center justify-between pb-3 border-b border-[var(--border-subtle)]">
                <button
                  onClick={() => handleSelectModule('dashboard')}
                  className="flex items-center gap-2 px-4 py-2 bg-[var(--text-primary)] hover:bg-[var(--accent-lime)] text-[var(--bg-os)] hover:text-[#090A09] rounded-xl text-xs font-display font-extrabold transition-all cursor-pointer shadow-md"
                >
                  {dir === 'rtl' ? <ArrowRight className="w-4 h-4" /> : <ArrowLeft className="w-4 h-4" />}
                  <span>{t.backToDashboard}</span>
                </button>
                <span className="text-xs font-mono-tech text-[var(--text-muted)] uppercase tracking-wider font-bold">
                  BUILD_LOG // FOLDER_VIEW
                </span>
              </div>

              <div className="bg-[var(--bg-surface)] border border-[var(--border-subtle)] rounded-2xl p-6 sm:p-8">
                <div className="flex items-center gap-2 text-xs font-mono-tech text-[var(--accent-lime)] font-bold mb-1">
                  <Activity className="w-4 h-4" />
                  <span>{t.activityModuleSub}</span>
                </div>
                <h1 className="text-3xl font-display font-extrabold text-[var(--text-primary)]">
                  {t.activityModuleTitle}
                </h1>

                <div className="space-y-4 my-8 font-mono-tech text-xs">
                  {BUILD_LOGS.map((log) => (
                    <div key={log.title} className="bg-[var(--bg-os)] border border-[var(--border-subtle)] rounded-2xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                      <div>
                        <div className="flex items-center gap-3 mb-1">
                          <span className="text-[var(--accent-lime)] font-bold">{log.date}</span>
                          <span className="text-[var(--text-primary)] font-bold font-display text-sm">{log.title}</span>
                        </div>
                        <div className="text-[var(--text-secondary)] font-sans-body text-xs">{log.description}</div>
                      </div>
                      <div className="flex flex-wrap gap-1.5 shrink-0">
                        {log.tags.map((tg) => (
                          <span key={tg} className="px-2.5 py-1 bg-[var(--bg-surface-2)] text-[var(--text-secondary)] border border-[var(--border-subtle)] rounded-lg text-[10px]">
                            {tg}
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* 08. CONTACT MODULE */}
          {activeModule === 'contact' && (
            <div className="space-y-6 animate-fadeIn">
              <div className="flex items-center justify-between pb-3 border-b border-[var(--border-subtle)]">
                <button
                  onClick={() => handleSelectModule('dashboard')}
                  className="flex items-center gap-2 px-4 py-2 bg-[var(--text-primary)] hover:bg-[var(--accent-lime)] text-[var(--bg-os)] hover:text-[#090A09] rounded-xl text-xs font-display font-extrabold transition-all cursor-pointer shadow-md"
                >
                  {dir === 'rtl' ? <ArrowRight className="w-4 h-4" /> : <ArrowLeft className="w-4 h-4" />}
                  <span>{t.backToDashboard}</span>
                </button>
                <span className="text-xs font-mono-tech text-[var(--text-muted)] uppercase tracking-wider font-bold">
                  CONTACT // FOLDER_VIEW
                </span>
              </div>

              <div className="bg-[var(--bg-surface)] border border-[var(--border-subtle)] rounded-2xl p-6 sm:p-8">
                <div className="flex items-center gap-2 text-xs font-mono-tech text-[var(--accent-lime)] font-bold mb-1">
                  <Send className="w-4 h-4" />
                  <span>{t.contactModuleSub}</span>
                </div>
                <h1 className="text-3xl font-display font-extrabold text-[var(--text-primary)]">
                  {t.contactModuleTitle}
                </h1>
                <p className="text-sm font-sans-body text-[var(--text-secondary)] mt-2 max-w-xl">
                  {t.contactIntro}
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 my-8">
                  <a
                    href={`mailto:${PROFILE_DATA.email}`}
                    className="bg-[var(--bg-os)] border border-[var(--border-subtle)] hover:border-[var(--accent-lime)] p-6 rounded-2xl transition-all group flex flex-col justify-between"
                  >
                    <div>
                      <Mail className="w-6 h-6 text-[var(--accent-lime)] mb-3" />
                      <div className="text-xs font-mono-tech text-[var(--text-muted)] mb-1">{t.primaryEmail}</div>
                      <div className="text-sm font-display font-bold text-[var(--text-primary)] group-hover:text-[var(--accent-lime)] break-all">
                        {PROFILE_DATA.email}
                      </div>
                    </div>
                    <div className="mt-4 pt-3 border-t border-[var(--border-subtle)] text-xs font-display text-[var(--accent-lime)] font-bold flex items-center justify-between">
                      <span>{t.sendEmail}</span>
                      {dir === 'rtl' ? <ArrowLeft className="w-3.5 h-3.5" /> : <ArrowRight className="w-3.5 h-3.5" />}
                    </div>
                  </a>

                  <a
                    href={PROFILE_DATA.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-[var(--bg-os)] border border-[var(--border-subtle)] hover:border-[var(--accent-lime)] p-6 rounded-2xl transition-all group flex flex-col justify-between"
                  >
                    <div>
                      <Linkedin className="w-6 h-6 text-[var(--accent-lime)] mb-3" />
                      <div className="text-xs font-mono-tech text-[var(--text-muted)] mb-1">{t.linkedinProfile}</div>
                      <div className="text-sm font-display font-bold text-[var(--text-primary)] group-hover:text-[var(--accent-lime)]">
                        in/ali-ai-ds
                      </div>
                    </div>
                    <div className="mt-4 pt-3 border-t border-[var(--border-subtle)] text-xs font-display text-[var(--accent-lime)] font-bold flex items-center justify-between">
                      <span>{t.connectLinkedin}</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </div>
                  </a>

                  <a
                    href={PROFILE_DATA.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-[var(--bg-os)] border border-[var(--border-subtle)] hover:border-[var(--accent-lime)] p-6 rounded-2xl transition-all group flex flex-col justify-between"
                  >
                    <div>
                      <Github className="w-6 h-6 text-[var(--text-primary)] mb-3" />
                      <div className="text-xs font-mono-tech text-[var(--text-muted)] mb-1">{t.githubRepos}</div>
                      <div className="text-sm font-display font-bold text-[var(--text-primary)] group-hover:text-[var(--accent-lime)]">
                        github.com/AliAbuSalah1
                      </div>
                    </div>
                    <div className="mt-4 pt-3 border-t border-[var(--border-subtle)] text-xs font-display text-[var(--text-primary)] font-bold flex items-center justify-between">
                      <span>{t.inspectCode}</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </div>
                  </a>

                  <a
                    href={PROFILE_DATA.twitter}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-[var(--bg-os)] border border-[var(--border-subtle)] hover:border-[var(--accent-lime)] p-6 rounded-2xl transition-all group flex flex-col justify-between"
                  >
                    <div>
                      <Twitter className="w-6 h-6 text-[var(--accent-lime)] mb-3" />
                      <div className="text-xs font-mono-tech text-[var(--text-muted)] mb-1">{t.xProfile}</div>
                      <div className="text-sm font-display font-bold text-[var(--text-primary)] group-hover:text-[var(--accent-lime)]">
                        @alikamalsalah
                      </div>
                    </div>
                    <div className="mt-4 pt-3 border-t border-[var(--border-subtle)] text-xs font-display text-[var(--accent-lime)] font-bold flex items-center justify-between">
                      <span>{t.visitX}</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </div>
                  </a>
                </div>
              </div>
            </div>
          )}
        </main>
      </div>

      {/* FOOTER SYSTEM STATUS */}
      <footer className="bg-[var(--bg-surface)] border-t border-[var(--border-subtle)] py-4 px-6 font-mono-tech text-xs text-[var(--text-secondary)] flex flex-col sm:flex-row items-center justify-between gap-2 select-none theme-transition">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-[var(--accent-lime)] animate-pulse" />
          <span className="text-[var(--text-primary)] font-bold">{t.systemName} {t.version}</span>
          <span>— {t.footerStatus}</span>
        </div>
        <div className="text-[10px] text-[var(--text-muted)]">
          {t.footerCopyright}
        </div>
      </footer>

      {/* MODAL WINDOWS */}
      {isTerminalOpen && (
        <TerminalModal onClose={() => setIsTerminalOpen(false)} />
      )}

      {isAssistantOpen && (
        <AIAssistantWidget isOpen={isAssistantOpen} onClose={() => setIsAssistantOpen(false)} />
      )}

      {isRecruiterOpen && (
        <RecruiterModeModal
          isOpen={isRecruiterOpen}
          onClose={() => setIsRecruiterOpen(false)}
          onOpenCV={() => {
            setIsRecruiterOpen(false);
            setIsCVOpen(true);
          }}
        />
      )}

      {isCVOpen && (
        <CVViewerModal isOpen={isCVOpen} onClose={() => setIsCVOpen(false)} />
      )}

      {/* PROJECT DETAIL MODAL WINDOW */}
      {activeProjectDetail && (
        <ModuleWindow
          title={lang === 'ar' && activeProjectDetail.titleAr ? activeProjectDetail.titleAr : activeProjectDetail.title}
          subtitle={`${lang === 'ar' ? 'الفئة' : 'CATEGORY'}: ${lang === 'ar' && activeProjectDetail.categoryAr ? activeProjectDetail.categoryAr : activeProjectDetail.category}`}
          onClose={() => setActiveProjectDetail(null)}
        >
          <div className="space-y-6 font-mono-tech">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <span className="text-xs font-mono-tech font-bold text-[var(--accent-lime)] bg-[var(--bg-surface-2)] border border-[var(--border-subtle)] px-3 py-1 rounded-full uppercase">
                  {lang === 'ar' && activeProjectDetail.categoryAr ? activeProjectDetail.categoryAr : activeProjectDetail.category}
                </span>
                <span className="text-xs text-[var(--text-secondary)] font-mono-tech">
                  {lang === 'ar' ? 'مستودع موثق' : 'VERIFIED REPOSITORY'}
                </span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-display font-extrabold text-[var(--text-primary)]">
                {lang === 'ar' && activeProjectDetail.titleAr ? activeProjectDetail.titleAr : activeProjectDetail.title}
              </h2>
            </div>

            {/* Overview & Deep Dive */}
            <div className="bg-[var(--bg-os)] border border-[var(--border-subtle)] p-5 rounded-2xl space-y-2 font-sans-body">
              <h3 className="text-xs font-bold text-[var(--text-muted)] font-mono-tech uppercase tracking-wider">
                {t.projectDetailTitle}
              </h3>
              <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                {lang === 'ar' && activeProjectDetail.fullDescAr ? activeProjectDetail.fullDescAr : activeProjectDetail.fullDesc}
              </p>
            </div>

            {/* Architecture Data Flow Pipeline */}
            <div>
              <div className="text-[10px] text-[var(--text-muted)] font-bold uppercase mb-1 flex items-center justify-between">
                <span>{t.projectPipelineHeader}</span>
                <span className="text-[var(--accent-lime)]">
                  {lang === 'ar' ? 'الإدخال ← الاسترجاع ← النموذج ← المخرجات' : 'INPUT → RETRIEVAL → MODEL → OUTPUT'}
                </span>
              </div>
              <ProjectPipelineDiagram nodes={activeProjectDetail.pipelineNodes} isHovered={true} />
            </div>

            {/* Complete Tech Stack */}
            <div>
              <div className="text-[10px] text-[var(--text-muted)] font-bold uppercase mb-2">
                {t.projectTechHeader}
              </div>
              <div className="flex flex-wrap gap-2">
                {activeProjectDetail.technologies.map((tech) => (
                  <span key={tech} className="px-3 py-1 bg-[var(--bg-surface-2)] border border-[var(--border-subtle)] text-[var(--accent-lime)] rounded-lg text-xs font-mono-tech">
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {/* Primary Action Button */}
            <div className="pt-4 border-t border-[var(--border-subtle)] flex items-center justify-between gap-3">
              <span className="text-xs text-[var(--text-muted)] font-mono-tech">{t.projectStatus}</span>
              <a
                href={activeProjectDetail.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 bg-[var(--accent-lime)] hover:bg-[var(--accent-lime-hover)] text-[var(--accent-lime-text)] font-display font-bold px-6 py-3 rounded-xl text-xs transition-all cursor-pointer shadow-lg shadow-[var(--accent-lime)]/10"
              >
                <span>{t.inspectRepo}</span>
                {dir === 'rtl' ? <ArrowLeft className="w-4 h-4" /> : <ArrowRight className="w-4 h-4" />}
              </a>
            </div>
          </div>
        </ModuleWindow>
      )}
    </div>
  );
}

export default function App() {
  const [isBooting, setIsBooting] = useState(() => {
    return localStorage.getItem('ali_os_has_booted') !== 'true';
  });

  const handleBootComplete = () => {
    localStorage.setItem('ali_os_has_booted', 'true');
    setIsBooting(false);
  };

  const handleRunBoot = () => {
    setIsBooting(true);
  };

  return (
    <LanguageThemeProvider>
      {isBooting ? (
        <SystemBoot onBootComplete={handleBootComplete} />
      ) : (
        <MainOSContent onRunBoot={handleRunBoot} />
      )}
    </LanguageThemeProvider>
  );
}
