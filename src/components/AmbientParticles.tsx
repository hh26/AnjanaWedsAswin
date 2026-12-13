import React from 'react';

interface AmbientParticlesProps {
  kind: 'petals' | 'marigold' | 'jasmine' | 'lights' | 'lanterns';
}

const ITEMS = [
  { left: '8%', dur: '11s', delay: '-1s', drift: '28px', size: 10 },
  { left: '21%', dur: '14s', delay: '-5s', drift: '-22px', size: 12 },
  { left: '36%', dur: '10s', delay: '-3s', drift: '18px', size: 9 },
  { left: '52%', dur: '13s', delay: '-7s', drift: '-30px', size: 11 },
  { left: '68%', dur: '12s', delay: '-2s', drift: '24px', size: 10 },
  { left: '83%', dur: '15s', delay: '-6s', drift: '-18px', size: 12 },
  { left: '92%', dur: '11.5s', delay: '-4s', drift: '-26px', size: 9 },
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
                width: `${item.size * 0.65}px`,
                height: `${item.size * 0.65}px`,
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
        {ITEMS.slice(0, 5).map((item, idx) => (
          <div
            key={idx}
            className="animate-lantern absolute bottom-10"
            style={
              {
                left: item.left,
                '--dur': `${13 + idx * 1.5}s`,
                '--delay': `${idx * -2.8}s`,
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

  const colorMap = {
    petals: '#e11d48',
    marigold: '#f59e0b',
    jasmine: '#fef3c7',
  };

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      {ITEMS.map((item, idx) => (
        <span
          key={idx}
          className="animate-petal absolute top-0 rounded-tl-full rounded-br-full"
          style={
            {
              left: item.left,
              width: `${item.size}px`,
              height: `${item.size * 0.72}px`,
              backgroundColor: colorMap[kind],
              opacity: 0.72,
              '--dur': item.dur,
              '--delay': item.delay,
              '--drift-x': item.drift,
            } as React.CSSProperties
          }
        />
      ))}
    </div>
  );
};
