import React from 'react';
import {
  FileText,
  Layers,
  Database,
  Cpu,
  CheckCircle2,
  MessageSquare,
  Sparkles,
  Table,
  BarChart2,
  TrendingUp,
  Sliders,
  DollarSign,
  Camera,
  Eye,
  Activity,
  AlertTriangle,
  FileSpreadsheet,
  Filter,
  PieChart,
  Lightbulb,
  Terminal,
  FileCheck,
  ChevronRight,
  ChevronLeft,
} from 'lucide-react';
import { useLanguageTheme } from '../context/LanguageThemeContext';

interface PipelineNode {
  label: string;
  iconName: string;
  sub?: string;
}

interface ProjectPipelineDiagramProps {
  nodes: PipelineNode[];
  isHovered?: boolean;
}

export const ProjectPipelineDiagram: React.FC<ProjectPipelineDiagramProps> = ({
  nodes,
  isHovered = false,
}) => {
  const { dir, lang } = useLanguageTheme();

  const renderIcon = (name: string) => {
    const props = { className: "w-4 h-4 text-[var(--text-primary)]" };
    switch (name) {
      case 'FileText': return <FileText {...props} />;
      case 'Layers': return <Layers {...props} />;
      case 'Database': return <Database {...props} />;
      case 'Cpu': return <Cpu className="w-4 h-4 text-[var(--accent-lime)]" />;
      case 'CheckCircle2': return <CheckCircle2 className="w-4 h-4 text-[var(--accent-emerald)]" />;
      case 'MessageSquare': return <MessageSquare {...props} />;
      case 'Sparkles': return <Sparkles className="w-4 h-4 text-[var(--accent-violet)]" />;
      case 'Table': return <Table {...props} />;
      case 'BarChart2': return <BarChart2 {...props} />;
      case 'TrendingUp': return <TrendingUp className="w-4 h-4 text-[var(--accent-emerald)]" />;
      case 'Sliders': return <Sliders {...props} />;
      case 'DollarSign': return <DollarSign className="w-4 h-4 text-[var(--accent-yellow)]" />;
      case 'Camera': return <Camera {...props} />;
      case 'Eye': return <Eye className="w-4 h-4 text-[var(--accent-orange)]" />;
      case 'Activity': return <Activity className="w-4 h-4 text-[var(--accent-violet)]" />;
      case 'AlertTriangle': return <AlertTriangle className="w-4 h-4 text-[var(--accent-yellow)]" />;
      case 'FileSpreadsheet': return <FileSpreadsheet {...props} />;
      case 'Filter': return <Filter {...props} />;
      case 'PieChart': return <PieChart className="w-4 h-4 text-[var(--accent-emerald)]" />;
      case 'Lightbulb': return <Lightbulb className="w-4 h-4 text-[var(--accent-yellow)]" />;
      case 'Terminal': return <Terminal {...props} />;
      case 'FileCheck': return <FileCheck className="w-4 h-4 text-[var(--accent-emerald)]" />;
      default: return <Cpu className="w-4 h-4 text-[var(--accent-lime)]" />;
    }
  };

  return (
    <div className="w-full bg-[var(--bg-os)] border border-[var(--border-subtle)] rounded-xl p-4 my-3 font-mono-tech select-none overflow-x-auto">
      <div className="text-[10px] text-[var(--text-muted)] uppercase font-semibold mb-3 flex items-center justify-between">
        <span>{lang === 'ar' ? 'مسار تدفق النظام' : 'SYSTEM FLOW PIPELINE'}</span>
        {isHovered && (
          <span className="text-[var(--accent-lime)] text-[9px] font-mono-tech flex items-center gap-1">
            <span className="w-1.5 h-1.5 bg-[var(--accent-lime)] rounded-full animate-pulse" />
            {lang === 'ar' ? 'التدفق نشط' : 'FLOW ACTIVE'}
          </span>
        )}
      </div>

      <div className="flex items-center min-w-max gap-2 sm:gap-3">
        {nodes.map((node, index) => (
          <React.Fragment key={index}>
            <div
              className={`flex flex-col items-center justify-center p-3 rounded-xl border text-center transition-all ${
                isHovered
                  ? 'bg-[var(--bg-surface-2)] border-[var(--border-strong)] shadow-sm'
                  : 'bg-[var(--bg-surface)] border-[var(--border-subtle)]'
              }`}
            >
              <div className="mb-1.5 p-1.5 bg-[var(--bg-os)] rounded-lg border border-[var(--border-subtle)]">
                {renderIcon(node.iconName)}
              </div>
              <span className="text-[11px] font-display font-bold text-[var(--text-primary)] leading-tight">
                {lang === 'ar' && node.labelAr ? node.labelAr : node.label}
              </span>
              {(node.sub || node.subAr) && (
                <span className="text-[9px] font-mono-tech text-[var(--text-secondary)] mt-0.5">
                  {lang === 'ar' && node.subAr ? node.subAr : node.sub}
                </span>
              )}
            </div>

            {index < nodes.length - 1 && (
              <div className="flex items-center text-[var(--text-muted)] px-0.5">
                {dir === 'rtl' ? (
                  <ChevronLeft
                    className={`w-4 h-4 ${isHovered ? 'text-[var(--accent-lime)]' : 'text-[var(--text-muted)]'}`}
                  />
                ) : (
                  <ChevronRight
                    className={`w-4 h-4 ${isHovered ? 'text-[var(--accent-lime)]' : 'text-[var(--text-muted)]'}`}
                  />
                )}
              </div>
            )}
          </React.Fragment>
        ))}
      </div>
    </div>
  );
};
