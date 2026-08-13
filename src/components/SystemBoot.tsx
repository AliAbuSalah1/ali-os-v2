import React, { useState, useEffect } from 'react';
import { Terminal, Shield, CheckCircle2, ArrowRight } from 'lucide-react';
import { useLanguageTheme } from '../context/LanguageThemeContext';

interface SystemBootProps {
  onBootComplete: () => void;
}

export const SystemBoot: React.FC<SystemBootProps> = ({ onBootComplete }) => {
  const { lang } = useLanguageTheme();
  const [bootStep, setBootStep] = useState(0);
  const [isSkipped, setIsSkipped] = useState(false);

  const isAr = lang === 'ar';

  const bootLogs = isAr ? [
    "ALI PORTFOLIO (x86_64-palestine-linux)",
    "تهيئة نواة البورتفوليو...",
    "تحميل /dev/ai_engineering ........ [ تم ]",
    "تحميل /dev/data_science ......... [ تم ]",
    "تحميل قاعدة المشاريع (5 مستودعات) .. [ تم ]",
    "تهيئة مختبر التخرج (YOLO12) .. [ تم ]",
    "الاتصال بأكاديمية SkillAI ......... [ تم ]",
    "التحقق من الأمان وسلامة النظام ...... [ تم ]",
    "حالة البورتفوليو: متصل (ONLINE)"
  ] : [
    "ALI PORTFOLIO (x86_64-palestine-linux)",
    "INITIALIZING PORTFOLIO KERNEL...",
    "MOUNTING /dev/ai_engineering ........ [ OK ]",
    "MOUNTING /dev/data_science ......... [ OK ]",
    "LOADING PROJECT_DATABASE (5 REPOS) .. [ OK ]",
    "INITIALIZING GRADUATION_LAB (YOLO12) .. [ OK ]",
    "CONNECTING SKILLAI_ACADEMY ......... [ OK ]",
    "VERIFYING INTEGRITY & SECURITY ...... [ OK ]",
    "PORTFOLIO STATUS: ONLINE"
  ];

  useEffect(() => {
    if (isSkipped) return;

    const timer = setInterval(() => {
      setBootStep((prev) => {
        if (prev < bootLogs.length - 1) {
          return prev + 1;
        } else {
          clearInterval(timer);
          setTimeout(() => {
            onBootComplete();
          }, 500);
          return prev;
        }
      });
    }, 240);

    return () => clearInterval(timer);
  }, [isSkipped, bootLogs.length, onBootComplete]);

  const handleSkip = () => {
    setIsSkipped(true);
    onBootComplete();
  };

  return (
    <div className="fixed inset-0 z-50 bg-[#080908] text-[#F5F5E8] flex flex-col justify-between p-6 md:p-12 font-mono-tech select-none os-grid-bg">
      {/* Top Bar */}
      <div className="flex justify-between items-center text-xs text-[#A0A298] border-b border-[#252A25] pb-4">
        <div className="flex items-center gap-2">
          <Shield className="w-4 h-4 text-[#32F05A] animate-pulse" />
          <span className="text-[#F5F5E8] font-bold tracking-wider">
            {isAr ? 'بدء تشغيل بورتفوليو علي v2.0' : 'ALI PORTFOLIO KERNEL BOOT'}
          </span>
        </div>
        <button
          onClick={handleSkip}
          className="px-3.5 py-1.5 bg-[#111311] hover:bg-[#32F05A] text-[#F5F5E8] hover:text-[#080908] border border-[#252A25] rounded-xl transition-all flex items-center gap-1.5 text-xs cursor-pointer font-bold"
        >
          <span>{isAr ? 'تخطي التمهيد' : 'SKIP BOOT'}</span>
          <ArrowRight className="w-3.5 h-3.5 rtl:rotate-180" />
        </button>
      </div>

      {/* Main Terminal Window */}
      <div className="max-w-2xl mx-auto w-full my-auto bg-[#111311] border border-[#252A25] rounded-2xl p-6 shadow-2xl relative overflow-hidden">
        <div className="flex items-center gap-2 mb-4 pb-3 border-b border-[#252A25] text-xs text-[#A0A298]">
          <Terminal className="w-4 h-4 text-[#32F05A]" />
          <span className="font-bold text-[#F5F5E8]">system_boot_sequence.sh</span>
          <span className="ml-auto text-[#32F05A] text-[10px] uppercase font-mono font-bold">
            ● {isAr ? 'نشط' : 'Active'}
          </span>
        </div>

        <div className="space-y-2 text-xs md:text-sm">
          {bootLogs.slice(0, bootStep + 1).map((log, index) => (
            <div
              key={index}
              className={`flex items-center justify-between ${
                index === bootStep
                  ? 'text-[#32F05A] font-semibold'
                  : index === bootLogs.length - 1
                  ? 'text-[#32F05A] font-bold'
                  : 'text-[#A0A298]'
              }`}
            >
              <span>{log}</span>
              {index < bootStep && (
                <CheckCircle2 className="w-3.5 h-3.5 text-[#32F05A] shrink-0 ltr:ml-2 rtl:mr-2" />
              )}
            </div>
          ))}
        </div>

        {/* Progress Bar */}
        <div className="mt-6 pt-4 border-t border-[#252A25]">
          <div className="flex justify-between text-[11px] text-[#A0A298] mb-1.5">
            <span>{isAr ? 'تقدم التحميل' : 'BOOT PROGRESS'}</span>
            <span className="text-[#32F05A] font-bold">{Math.round(((bootStep + 1) / bootLogs.length) * 100)}%</span>
          </div>
          <div className="w-full bg-[#080908] h-2 rounded-full overflow-hidden border border-[#252A25]">
            <div
              className="bg-[#32F05A] h-full transition-all duration-300"
              style={{ width: `${((bootStep + 1) / bootLogs.length) * 100}%` }}
            />
          </div>
        </div>
      </div>

      {/* Bottom Status */}
      <div className="text-center text-xs text-[#686B62] border-t border-[#252A25] pt-4 uppercase tracking-widest font-bold">
        {isAr ? 'علي أبو صلاح — بورتفوليو الذكاء الاصطناعي وعلم البيانات' : 'ALI ABU SALAH — AI & DATA SCIENCE PORTFOLIO'}
      </div>
    </div>
  );
};

