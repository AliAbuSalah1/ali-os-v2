import React from 'react';
import {
  LayoutDashboard,
  User,
  FolderGit2,
  Cpu,
  GraduationCap,
  Award,
  Activity,
  Send,
  Eye,
  Shield,
  X,
  Radio,
  UserCheck,
  Bot,
  Terminal,
  RotateCcw,
} from 'lucide-react';
import { SystemModule } from '../types';
import { useLanguageTheme } from '../context/LanguageThemeContext';

interface DashboardSidebarProps {
  activeModule: SystemModule;
  onSelectModule: (module: SystemModule) => void;
  isMobileOpen?: boolean;
  onCloseMobile?: () => void;
  onOpenRecruiterMode?: () => void;
  onOpenTerminal?: () => void;
  onOpenAssistant?: () => void;
  onRunBoot?: () => void;
}

export const DashboardSidebar: React.FC<DashboardSidebarProps> = ({
  activeModule,
  onSelectModule,
  isMobileOpen = false,
  onCloseMobile,
  onOpenRecruiterMode,
  onOpenTerminal,
  onOpenAssistant,
  onRunBoot,
}) => {
  const { lang, dir, t } = useLanguageTheme();

  const navItems: { id: SystemModule; labelKey: keyof typeof t; number: string; icon: React.ReactNode }[] = [
    { id: 'dashboard', labelKey: 'dashboard', number: '01', icon: <LayoutDashboard className="w-4 h-4" /> },
    { id: 'about', labelKey: 'about', number: '02', icon: <User className="w-4 h-4" /> },
    { id: 'projects', labelKey: 'projects', number: '03', icon: <FolderGit2 className="w-4 h-4" /> },
    { id: 'ailab', labelKey: 'aiLab', number: '04', icon: <Cpu className="w-4 h-4" /> },
    { id: 'building', labelKey: 'building', number: '05', icon: <Eye className="w-4 h-4" /> },
    { id: 'education', labelKey: 'education', number: '06', icon: <GraduationCap className="w-4 h-4" /> },
    { id: 'certificates', labelKey: 'certificates', number: '07', icon: <Award className="w-4 h-4" /> },
    { id: 'activity', labelKey: 'activity', number: '08', icon: <Activity className="w-4 h-4" /> },
    { id: 'contact', labelKey: 'contact', number: '09', icon: <Send className="w-4 h-4" /> },
  ];

  const sidebarContent = (
    <div className="flex flex-col h-full justify-between p-4 font-mono-tech select-none">
      {/* Top Header in Sidebar */}
      <div>
        <div className="flex items-center justify-between pb-3 mb-4 border-b border-[var(--border-subtle)]">
          <div className="flex items-center gap-2">
            <Shield className="w-4 h-4 text-[var(--accent-lime)]" />
            <span className="font-display font-extrabold text-sm text-[var(--text-primary)] tracking-wider">
              {t.systemName}
            </span>
          </div>
          {t.version && (
            <span className="text-[10px] text-[var(--accent-lime)] bg-[var(--bg-surface-2)] px-2 py-0.5 rounded border border-[var(--border-subtle)] font-bold">
              {t.version}
            </span>
          )}
        </div>

        {/* Section Label */}
        <div className="px-2 py-1.5 text-[10px] text-[var(--text-muted)] uppercase tracking-widest font-semibold mb-2 flex items-center justify-between">
          <span>{t.sidebarTitle}</span>
          <Radio className="w-3 h-3 text-[var(--accent-lime)] animate-pulse" />
        </div>

        {/* Navigation Items */}
        <nav className="space-y-1">
          {navItems.map((item) => {
            const isActive = activeModule === item.id;
            const labelText = t[item.labelKey] as string;

            return (
              <button
                key={item.id}
                onClick={() => {
                  onSelectModule(item.id);
                  if (onCloseMobile) onCloseMobile();
                }}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs transition-all cursor-pointer text-start font-display ${
                  isActive
                    ? 'bg-[var(--bg-nav-active,var(--bg-surface-2))] text-[var(--text-primary)] border border-[var(--border-strong)] shadow-sm font-extrabold'
                    : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-surface)] border border-transparent'
                }`}
              >
                {/* Active Indicator Line */}
                {isActive && (
                  <span className="w-1 h-4 rounded-full bg-[var(--accent-lime)] shrink-0" />
                )}

                <span className={`shrink-0 ${isActive ? 'text-[var(--accent-lime)]' : 'text-[var(--text-muted)]'}`}>
                  {item.icon}
                </span>

                <span className="truncate tracking-wide flex-1">{labelText}</span>

                <span className="text-[10px] text-[var(--text-muted)] font-mono-tech shrink-0">
                  {item.number}
                </span>
              </button>
            );
          })}
        </nav>

        {/* Quick System Tools inside Menu Drawer */}
        <div className="mt-6 pt-4 border-t border-[var(--border-subtle)]">
          <div className="px-2 py-1 text-[10px] text-[var(--text-muted)] uppercase tracking-widest font-semibold mb-2">
            {lang === 'ar' ? 'أدوات سريعة' : 'QUICK TOOLS'}
          </div>
          <div className="grid grid-cols-2 gap-2 text-xs">
            {onOpenRecruiterMode && (
              <button
                onClick={() => {
                  onOpenRecruiterMode();
                  if (onCloseMobile) onCloseMobile();
                }}
                className="flex items-center gap-2 p-2 rounded-xl bg-[var(--bg-surface-2)] border border-[var(--border-strong)] text-[var(--text-primary)] font-semibold font-display text-[11px]"
              >
                <UserCheck className="w-3.5 h-3.5 text-[var(--accent-yellow)] shrink-0" />
                <span className="truncate">{t.recruiterMode}</span>
              </button>
            )}
            {onOpenAssistant && (
              <button
                onClick={() => {
                  onOpenAssistant();
                  if (onCloseMobile) onCloseMobile();
                }}
                className="flex items-center gap-2 p-2 rounded-xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] font-display text-[11px]"
              >
                <Bot className="w-3.5 h-3.5 text-[var(--accent-violet)] shrink-0" />
                <span className="truncate">{t.aiAssistant}</span>
              </button>
            )}
            {onOpenTerminal && (
              <button
                onClick={() => {
                  onOpenTerminal();
                  if (onCloseMobile) onCloseMobile();
                }}
                className="flex items-center gap-2 p-2 rounded-xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] font-mono-tech text-[11px]"
              >
                <Terminal className="w-3.5 h-3.5 text-[var(--accent-lime)] shrink-0" />
                <span className="truncate">{t.terminal}</span>
              </button>
            )}
            {onRunBoot && (
              <button
                onClick={() => {
                  onRunBoot();
                  if (onCloseMobile) onCloseMobile();
                }}
                className="flex items-center gap-2 p-2 rounded-xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] font-mono-tech text-[11px]"
              >
                <RotateCcw className="w-3.5 h-3.5 text-[var(--accent-lime)] shrink-0" />
                <span className="truncate">{t.runBoot}</span>
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Bottom Status Info */}
      <div className="pt-4 border-t border-[var(--border-subtle)] mt-6 text-[10px] text-[var(--text-muted)] space-y-2">
        <div className="flex justify-between items-center bg-[var(--bg-surface)] p-2.5 rounded-xl border border-[var(--border-subtle)]">
          <span className="font-semibold uppercase">{t.systemStatus}</span>
          <span className="text-[var(--accent-lime)] font-bold flex items-center gap-1.5">
            <span className="w-2 h-2 bg-[var(--accent-lime)] rounded-full animate-pulse" />
            {t.statusOnline}
          </span>
        </div>

        <div className="flex justify-between items-center px-1">
          <span>VERSION</span>
          <span className="text-[var(--text-primary)] font-bold">{t.version}</span>
        </div>
      </div>
    </div>
  );

  return (
    <>
      {/* DESKTOP FIXED/STICKY SIDEBAR */}
      <aside className="hidden lg:block w-64 xl:w-72 shrink-0 bg-[var(--bg-sidebar,var(--bg-surface))] border-r rtl:border-r-0 rtl:border-l border-[var(--border-subtle)] h-[calc(100vh-53px)] sticky top-[53px] overflow-y-auto theme-transition">
        {sidebarContent}
      </aside>

      {/* MOBILE SLIDE-OUT DRAWER OVERLAY */}
      {isMobileOpen && (
        <div className="lg:hidden fixed inset-0 z-50 flex">
          {/* Backdrop */}
          <div
            className="fixed inset-0 bg-black/70 backdrop-blur-sm transition-opacity"
            onClick={onCloseMobile}
          />

          {/* Drawer Body - Slides from Left in LTR, Right in RTL */}
          <div
            className={`relative z-10 w-72 max-w-[80vw] bg-[var(--bg-sidebar,var(--bg-surface))] h-full border-r rtl:border-r-0 rtl:border-l border-[var(--border-subtle)] shadow-2xl flex flex-col justify-between overflow-y-auto ${
              dir === 'rtl' ? 'mr-auto' : 'ml-auto'
            }`}
          >
            <div className="p-3 border-b border-[var(--border-subtle)] flex items-center justify-between">
              <span className="text-xs font-display font-bold text-[var(--text-primary)]">
                {t.systemName} {t.sidebarTitle}
              </span>
              <button
                onClick={onCloseMobile}
                className="p-1 rounded-lg bg-[var(--bg-surface-2)] text-[var(--text-primary)] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            {sidebarContent}
          </div>
        </div>
      )}
    </>
  );
};
