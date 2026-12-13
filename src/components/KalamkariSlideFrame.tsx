import React from 'react';
import inviteBackdropImg from '../assets/custom/invite-backdrop.png';

interface KalamkariSlideFrameProps {
  children: React.ReactNode;
  bgColor?: string;
  accentColor?: string;
  secondaryColor?: string;
  showBells?: boolean;
  className?: string;
}

/**
 * Ornamental Kalamkari slide frame inspired by Gemini_Generated_Image (4),
 * featuring a beaded/diamond border, corner lotus medallions, and hanging temple bells
 * whose colors adapt dynamically to each slide.
 */
export const KalamkariSlideFrame: React.FC<KalamkariSlideFrameProps> = ({
  children,
  bgColor = '#f8efe0',
  accentColor = '#8b1e20',
  secondaryColor = '#1f6b4e',
  showBells = true,
  className = '',
}) => {
  return (
    <div
      className={`relative overflow-hidden ${className}`}
      style={{ backgroundColor: bgColor }}
    >
      {/* Subtle Kalamkari parchment texture overlay */}
      <div
        className="pointer-events-none absolute inset-0 opacity-30 mix-blend-multiply"
        style={{
          backgroundImage: `url(${inviteBackdropImg})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
        aria-hidden="true"
      />

      {/* Outer & Inner Ornamental Border (inspired by Gemini_Generated_Image (4)) */}
      <div
        className="pointer-events-none absolute inset-2.5 sm:inset-3 z-20 border-2"
        style={{ borderColor: accentColor }}
        aria-hidden="true"
      >
        {/* Dashed beaded inner trim */}
        <div
          className="absolute inset-1 border border-dashed"
          style={{ borderColor: secondaryColor, opacity: 0.75 }}
        />

        {/* Corner Lotus Sunbursts */}
        {[
          'top-0 left-0',
          'top-0 right-0 -scale-x-100',
          'bottom-0 left-0 -scale-y-100',
          'bottom-0 right-0 -scale-x-100 -scale-y-100',
        ].map((pos, idx) => (
          <svg
            key={idx}
            width="44"
            height="44"
            viewBox="0 0 44 44"
            className={`absolute ${pos}`}
            fill="none"
          >
            <path d="M0 0 L40 0 A40 40 0 0 1 0 40 Z" fill={secondaryColor} fillOpacity="0.16" />
            <path d="M0 0 L28 0 A28 28 0 0 1 0 28 Z" fill={accentColor} fillOpacity="0.25" />
            <path d="M0 0 L16 0 A16 16 0 0 1 0 16 Z" fill="#c9a24a" fillOpacity="0.7" />
          </svg>
        ))}

        {/* Hanging Kalamkari Temple Bells at Top Center */}
        {showBells && (
          <svg
            width="160"
            height="42"
            viewBox="0 0 160 42"
            className="absolute top-0 left-1/2 -translate-x-1/2"
            fill="none"
          >
            {/* Central floral medallion */}
            <path d="M56 0 A24 24 0 0 0 104 0 Z" fill={accentColor} fillOpacity="0.22" stroke={accentColor} strokeWidth="1" />
            <path d="M66 0 A14 14 0 0 0 94 0 Z" fill="#c9a24a" fillOpacity="0.75" />
            {/* 3 hanging bells */}
            {[
              { x: 46, y: 20, s: 0.8 },
              { x: 80, y: 26, s: 1 },
              { x: 114, y: 20, s: 0.8 },
            ].map((b, i) => (
              <g key={i} transform={`translate(${b.x}, 0)`}>
                <line x1="0" y1="0" x2="0" y2={b.y - 6} stroke="#c9a24a" strokeWidth="1.2" />
                <g transform={`translate(0, ${b.y - 6}) scale(${b.s})`}>
                  <path
                    d="M-6 8 C-5 2 -2 0 0 0 C2 0 5 2 6 8 L8 11 L-8 11 Z"
                    fill="#ebd38a"
                    stroke={accentColor}
                    strokeWidth="1"
                  />
                  <circle cx="0" cy="13" r="1.8" fill={accentColor} />
                </g>
              </g>
            ))}
          </svg>
        )}
      </div>

      {/* Slide Content */}
      <div className="relative z-10">{children}</div>
    </div>
  );
};
