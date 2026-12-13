import React from 'react';
import { motion, useReducedMotion } from 'motion/react';

type SceneKind = 'nichayathartham' | 'jaanavasam' | 'muhurtham' | 'reception' | 'couple';

interface AnimatedCeremonyArtProps {
  kind: SceneKind;
}

/**
 * Stylized 2D animated South Indian Kannadiga bride & groom illustrations
 * (replaces realistic photos with crisp, living vector animation).
 */
export const AnimatedCeremonyArt: React.FC<AnimatedCeremonyArtProps> = ({ kind }) => {
  const reduceMotion = useReducedMotion();

  const sway = (deg = 2, dur = 3.2) =>
    reduceMotion
      ? undefined
      : {
          animate: { rotate: [-deg, deg, -deg] },
          transition: { duration: dur, repeat: Infinity, ease: 'easeInOut' as const },
        };

  const flicker = reduceMotion
    ? undefined
    : {
        animate: { scaleY: [0.92, 1.12, 0.96, 1.08, 0.92], opacity: [0.85, 1, 0.9, 1, 0.85] },
        transition: { duration: 1.4, repeat: Infinity, ease: 'easeInOut' as const },
      };

  const bgMap: Record<SceneKind, { top: string; bottom: string }> = {
    nichayathartham: { top: '#08332a', bottom: '#115e4b' },
    jaanavasam: { top: '#3b180c', bottom: '#7a3b1e' },
    muhurtham: { top: '#4a0c0e', bottom: '#8c1d20' },
    reception: { top: '#091236', bottom: '#233575' },
    couple: { top: '#08332a', bottom: '#0e4a3e' },
  };

  const palette = bgMap[kind];

  const brideSaree =
    kind === 'nichayathartham'
      ? '#15803d'
      : kind === 'reception'
        ? '#1e3a8a'
        : '#991b1b';

  const groomKurta =
    kind === 'reception' ? '#1e293b' : '#fbf3e2';
  const groomAccent =
    kind === 'reception' ? '#c9a24a' : '#7e1416';

  return (
    <svg
      viewBox="0 0 300 360"
      className="h-full w-full select-none"
      role="img"
      aria-label={`Animated illustration for ${kind}`}
    >
      <defs>
        <linearGradient id={`bg-${kind}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={palette.top} />
          <stop offset="100%" stopColor={palette.bottom} />
        </linearGradient>
        <radialGradient id={`glow-${kind}`} cx="50%" cy="45%" r="50%">
          <stop offset="0%" stopColor="#fde68a" stopOpacity="0.35" />
          <stop offset="100%" stopColor="#fde68a" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Background */}
      <rect width="300" height="360" fill={`url(#bg-${kind})`} />
      <circle cx="150" cy="175" r="125" fill={`url(#glow-${kind})`} />

      {/* Decorative Temple Arch / Mandapam Backdrop */}
      <path
        d="M32 360 L32 135 Q32 38 150 28 Q268 38 268 135 L268 360"
        fill="none"
        stroke="#ebd38a"
        strokeWidth="2.5"
        opacity="0.45"
      />

      {/* Twinkling Stars / Festoon Lights for Reception & Jaanavasam */}
      {(kind === 'reception' || kind === 'jaanavasam') && (
        <g>
          <path
            d="M25 65 Q150 102 275 65"
            fill="none"
            stroke="#c9a24a"
            strokeWidth="1.5"
            opacity="0.8"
          />
          {[50, 90, 130, 170, 210, 250].map((lx, i) => {
            const ly = 72 + Math.sin((i / 5) * Math.PI) * 14;
            return (
              <motion.circle
                key={lx}
                cx={lx}
                cy={ly}
                r="4.2"
                fill="#fde047"
                animate={
                  reduceMotion
                    ? undefined
                    : { opacity: [0.45, 1, 0.45], scale: [0.88, 1.15, 0.88] }
                }
                transition={{ duration: 2.2, delay: i * 0.25, repeat: Infinity }}
              />
            );
          })}
        </g>
      )}

      {/* Jasmine & Marigold Garland Arch for Muhurtham & Nichiyadartham */}
      {(kind === 'muhurtham' || kind === 'nichayathartham') && (
        <g>
          <path
            d="M36 72 Q150 112 264 72"
            fill="none"
            stroke="#fef3c7"
            strokeWidth="7"
            strokeLinecap="round"
            strokeDasharray="2 10"
          />
          {[60, 105, 150, 195, 240].map((gx, i) => (
            <circle
              key={gx}
              cx={gx}
              cy={79 + Math.sin((i / 4) * Math.PI) * 14}
              r="6"
              fill={i % 2 === 0 ? '#f59e0b' : '#dc2626'}
            />
          ))}
        </g>
      )}

      {/* Jaanavasam Vintage Procession Car Silhouette */}
      {kind === 'jaanavasam' && (
        <g transform="translate(32, 238)">
          <rect x="18" y="24" width="200" height="44" rx="14" fill="#7e1416" stroke="#ebd38a" strokeWidth="2" />
          <path d="M52 24 L74 4 L162 4 L184 24 Z" fill="#5a0f10" stroke="#ebd38a" strokeWidth="1.5" />
          <circle cx="64" cy="70" r="16" fill="#1e1b18" stroke="#ebd38a" strokeWidth="2.5" />
          <circle cx="172" cy="70" r="16" fill="#1e1b18" stroke="#ebd38a" strokeWidth="2.5" />
          <circle cx="64" cy="70" r="6" fill="#ebd38a" />
          <circle cx="172" cy="70" r="6" fill="#ebd38a" />
        </g>
      )}

      {/* Animated Groom (Left) */}
      <g transform={kind === 'jaanavasam' ? 'translate(88, 128)' : 'translate(68, 132)'}>
        {/* Torso / Kurta or Bandhgala */}
        <path
          d="M12 108 C12 78 68 78 68 108 L74 200 L6 200 Z"
          fill={groomKurta}
          stroke="#c9a24a"
          strokeWidth="2"
        />
        {/* Angavastram / Stole */}
        <path
          d="M22 84 L58 84 L52 168 L28 168 Z"
          fill={groomAccent}
          opacity="0.9"
        />
        {/* Animated Jasmine & Rose Garland */}
        <motion.path
          d="M24 88 Q40 128 56 88"
          fill="none"
          stroke="#fef3c7"
          strokeWidth="6"
          strokeLinecap="round"
          style={{ originX: '40px', originY: '88px' }}
          {...sway(1.8, 3.4)}
        />
        {/* Animated Head (gentle nod) */}
        <motion.g style={{ originX: '40px', originY: '74px' }} {...sway(2.4, 3.6)}>
          {/* Hair */}
          <path d="M18 44 C18 20 62 20 62 44 Z" fill="#1c1917" />
          {/* Face */}
          <circle cx="40" cy="50" r="20" fill="#d99b66" />
          {/* Mysore Peta / Traditional Forehead Tilak */}
          <path d="M39 36 L41 36 L41 43 L39 43 Z" fill="#b91c1c" />
          {/* Blinking Eyes */}
          <motion.g
            animate={reduceMotion ? undefined : { scaleY: [1, 1, 0.1, 1, 1] }}
            transition={{ duration: 4.2, repeat: Infinity, times: [0, 0.9, 0.94, 0.98, 1] }}
            style={{ originY: '48px' }}
          >
            <circle cx="33" cy="48" r="2.2" fill="#1c1917" />
            <circle cx="47" cy="48" r="2.2" fill="#1c1917" />
          </motion.g>
          {/* Warm Smile */}
          <path d="M34 56 Q40 62 46 56" fill="none" stroke="#5a0f10" strokeWidth="1.8" strokeLinecap="round" />
        </motion.g>
      </g>

      {/* Animated Bride (Right) — omitted in Jaanavasam procession or shown smiling */}
      {kind !== 'jaanavasam' && (
        <g transform="translate(152, 136)">
          {/* Saree Body */}
          <path
            d="M12 104 C12 76 68 76 68 104 L76 196 L4 196 Z"
            fill={brideSaree}
            stroke="#ebd38a"
            strokeWidth="2"
          />
          {/* Gold Zari Pallu */}
          <path
            d="M18 84 L62 140 L52 194 L12 194 Z"
            fill="#ebd38a"
            opacity="0.28"
          />
          {/* Necklace */}
          <path d="M28 84 Q40 98 52 84" fill="none" stroke="#fde047" strokeWidth="3" />
          {/* Animated Garland */}
          <motion.path
            d="M24 86 Q40 124 56 86"
            fill="none"
            stroke="#f59e0b"
            strokeWidth="5.5"
            strokeLinecap="round"
            style={{ originX: '40px', originY: '86px' }}
            {...sway(-1.8, 3.4)}
          />
          {/* Animated Head */}
          <motion.g style={{ originX: '40px', originY: '70px' }} {...sway(-2.4, 3.8)}>
            {/* Hair & Jasmine Veni */}
            <circle cx="40" cy="44" r="22" fill="#1c1917" />
            <path
              d="M18 46 Q40 24 62 46"
              fill="none"
              stroke="#fef3c7"
              strokeWidth="4.5"
              strokeDasharray="3 3"
            />
            {/* Face */}
            <circle cx="40" cy="48" r="18.5" fill="#e5ab77" />
            {/* Bindi */}
            <circle cx="40" cy="41" r="2.2" fill="#b91c1c" />
            {/* Blinking Eyes */}
            <motion.g
              animate={reduceMotion ? undefined : { scaleY: [1, 1, 0.1, 1, 1] }}
              transition={{ duration: 4.5, delay: 0.4, repeat: Infinity, times: [0, 0.9, 0.94, 0.98, 1] }}
              style={{ originY: '47px' }}
            >
              <circle cx="33.5" cy="47" r="2.1" fill="#1c1917" />
              <circle cx="46.5" cy="47" r="2.1" fill="#1c1917" />
            </motion.g>
            {/* Smile */}
            <path d="M35 55 Q40 60 45 55" fill="none" stroke="#5a0f10" strokeWidth="1.7" strokeLinecap="round" />
            {/* Jhumka Earrings */}
            <circle cx="20" cy="54" r="3" fill="#ebd38a" />
            <circle cx="60" cy="54" r="3" fill="#ebd38a" />
          </motion.g>
        </g>
      )}

      {/* Glowing Brass Kuthuvilakku / Sacred Homam Flame in Foreground */}
      {(kind === 'nichayathartham' || kind === 'muhurtham') && (
        <g transform="translate(150, 296)">
          <rect x="-12" y="28" width="24" height="6" rx="3" fill="#c9a24a" />
          <path d="M-4 28 L-2 8 L2 8 L4 28 Z" fill="#ebd38a" />
          <ellipse cx="0" cy="8" rx="14" ry="5" fill="#c9a24a" />
          <motion.path
            d="M0 -14 C6 -4 6 4 0 6 C-6 4 -6 -4 0 -14 Z"
            fill="#fde047"
            style={{ originX: '0px', originY: '6px' }}
            {...flicker}
          />
        </g>
      )}
    </svg>
  );
};
