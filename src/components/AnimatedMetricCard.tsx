import React, { useState, useEffect } from 'react';

interface AnimatedMetricCardProps {
  numericValue?: number;
  suffix?: string;
  textValue?: string;
  label: string;
  sublabel: string;
  accentColorClass: string;
}

export const AnimatedMetricCard: React.FC<AnimatedMetricCardProps> = ({
  numericValue,
  suffix = '',
  textValue,
  label,
  sublabel,
  accentColorClass,
}) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (numericValue === undefined) return;
    let start = 0;
    const duration = 1200; // ms
    const stepTime = 30;
    const steps = duration / stepTime;
    const increment = numericValue / steps;

    const timer = setInterval(() => {
      start += increment;
      if (start >= numericValue) {
        setCount(numericValue);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, stepTime);

    return () => clearInterval(timer);
  }, [numericValue]);

  return (
    <div className="bg-[var(--bg-surface)] border border-[var(--border-subtle)] p-5 rounded-2xl hover:border-[var(--border-strong)] transition-all select-none">
      <div className={`text-3xl font-display font-extrabold ${accentColorClass}`}>
        {numericValue !== undefined ? `${count}${suffix}` : textValue}
      </div>
      <div className="text-xs font-display font-bold text-[var(--text-primary)] uppercase mt-1">
        {label}
      </div>
      <div className="text-[10px] font-mono-tech text-[var(--text-muted)] mt-0.5">
        {sublabel}
      </div>
    </div>
  );
};
