import React, { useEffect, useState } from 'react';

export const ReadingProgress: React.FC = () => {
  const [scrollPct, setScrollPct] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const doc = document.documentElement;
      const maxScroll = doc.scrollHeight - window.innerHeight;
      if (maxScroll <= 0) {
        setScrollPct(100);
        return;
      }
      const pct = Math.min(100, Math.max(0, Math.round((window.scrollY / maxScroll) * 100)));
      setScrollPct(pct);
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <div className="fixed top-0 inset-x-0 z-50 h-1 bg-slate-200/70">
      <div
        className="h-full bg-purple-600 transition-all duration-150"
        style={{ width: `${scrollPct}%` }}
      />
    </div>
  );
};
