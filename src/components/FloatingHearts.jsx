import React, { useMemo } from 'react';

export default function FloatingHearts({ intense = false }) {
  const items = useMemo(() => {
    const count = intense ? 24 : 14;
    const symbols = ['♥', '✦', '♡'];
    return Array.from({ length: count }).map((_, i) => ({
      id: i,
      left: `${(i * 7.1) % 97}%`,
      duration: `${10 + (i % 7) * 2}s`,
      delay: `${-(i * 1.3)}s`,
      size: `${11 + (i % 4) * 4}px`,
      symbol: symbols[i % symbols.length],
      color:
        i % 3 === 0
          ? 'text-rose-300/55'
          : i % 3 === 1
          ? 'text-rose-400/40'
          : 'text-amber-500/40',
    }));
  }, [intense]);

  return (
    <div aria-hidden="true" className="fixed inset-0 overflow-hidden pointer-events-none z-0">
      {items.map((item) => (
        <span
          key={item.id}
          className={`floating-petal select-none ${item.color}`}
          style={{
            left: item.left,
            fontSize: item.size,
            animationDuration: item.duration,
            animationDelay: item.delay,
          }}
        >
          {item.symbol}
        </span>
      ))}
    </div>
  );
}
