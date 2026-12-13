import React from 'react';

interface AmbientParticlesProps {
  kind: 'petals' | 'marigold' | 'jasmine' | 'lights' | 'lanterns';
}

const ITEMS = [
  { left: '8%', dur: '11s', delay: '-1s', drift: '28px', size: 15 },
  { left: '21%', dur: '14s', delay: '-5s', drift: '-22px', size: 17 },
  { left: '36%', dur: '10.5s', delay: '-3s', drift: '18px', size: 14 },
  { left: '52%', dur: '13s', delay: '-7s', drift: '-30px', size: 16 },
  { left: '68%', dur: '12s', delay: '-2s', drift: '24px', size: 15 },
  { left: '83%', dur: '15s', delay: '-6s', drift: '-18px', size: 17 },
  { left: '92%', dur: '11.5s', delay: '-4s', drift: '-26px', size: 14 },
];

export const AmbientParticles: React.FC<AmbientParticlesProps> = ({ kind }) => {
  if (kind === 'lights') {
    return (
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        {ITEMS.map((item, idx) => (
          <span
            key={idx}
            className="animate-twinkle absolute rounded-full bg-[#fde68a]"
            style={
              {
                left: item.left,
                top: `${10 + (idx * 13) % 75}%`,
                width: `${item.size * 0.45}px`,
                height: `${item.size * 0.45}px`,
                boxShadow: '0 0 12px 3px rgba(253, 230, 138, 0.55)',
                '--dur': `${2.6 + (idx % 3) * 0.8}s`,
                '--delay': `${idx * -0.7}s`,
              } as React.CSSProperties
            }
          />
        ))}
      </div>
    );
  }

  if (kind === 'lanterns') {
    return (
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        {ITEMS.slice(0, 6).map((item, idx) => (
          <div
            key={idx}
            className="animate-lantern absolute bottom-20"
            style={
              {
                left: item.left,
                '--dur': `${13 + idx * 1.5}s`,
                '--delay': `${idx * -2.6}s`,
                '--drift-x': item.drift,
              } as React.CSSProperties
            }
          >
            <div className="h-5 w-4 rounded-t-md rounded-b-sm bg-gradient-to-b from-[#fef08a] via-[#f59e0b] to-[#b45309] opacity-90 shadow-[0_0_16px_4px_rgba(245,158,11,0.45)]" />
          </div>
        ))}
      </div>
    );
  }

  // Falling golden-yellow marigold flowers (behind card text)
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden z-0" aria-hidden="true">
      {ITEMS.map((item, idx) => (
        <svg
          key={idx}
          viewBox="0 0 24 24"
          className="animate-petal absolute top-0"
          style={
            {
              left: item.left,
              width: `${item.size}px`,
              height: `${item.size}px`,
              '--dur': item.dur,
              '--delay': item.delay,
              '--drift-x': item.drift,
            } as React.CSSProperties
          }
        >
          <g fill="#f59e0b">
            <circle cx="12" cy="5" r="4" />
            <circle cx="17" cy="7.5" r="4" />
            <circle cx="18.5" cy="13" r="4" />
            <circle cx="15" cy="18" r="4" />
            <circle cx="9" cy="18" r="4" />
            <circle cx="5.5" cy="13" r="4" />
            <circle cx="7" cy="7.5" r="4" />
          </g>
          <circle cx="12" cy="12" r="5" fill="#fbbf24" />
          <circle cx="12" cy="12" r="2.2" fill="#d97706" />
        </svg>
      ))}
    </div>
  );
};
