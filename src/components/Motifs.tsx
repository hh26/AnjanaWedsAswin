import React from 'react';
import { motion, useReducedMotion } from 'motion/react';

/**
 * Woven Kanjeevaram / Mysore Korvai temple-triangle border divider.
 */
export const KorvaiBorder: React.FC<{
  topColor?: string;
  bottomColor?: string;
  goldColor?: string;
  flip?: boolean;
}> = ({
  topColor = '#7e1416',
  bottomColor = '#0e4a3e',
  goldColor = '#c9a24a',
  flip = false,
}) => {
  return (
    <div
      className="w-full overflow-hidden leading-none select-none"
      style={{ transform: flip ? 'scaleY(-1)' : undefined }}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 600 28"
        preserveAspectRatio="none"
        className="block w-full h-6 sm:h-7"
      >
        <rect width="600" height="28" fill={bottomColor} />
        <rect width="600" height="5" fill={goldColor} />
        <path
          d={Array.from({ length: 20 })
            .map((_, i) => {
              const x = i * 30;
              return `M${x},5 L${x + 15},23 L${x + 30},5 Z`;
            })
            .join(' ')}
          fill={topColor}
          stroke={goldColor}
          strokeWidth="1.2"
        />
        <rect y="25" width="600" height="3" fill={goldColor} opacity="0.85" />
      </svg>
    </div>
  );
};

/**
 * Mango-leaf Thoranam with marigold & brass bells with a gentle breeze sway.
 */
export const MangoThoranam: React.FC = () => {
  const leaves = Array.from({ length: 13 });
  const reduceMotion = useReducedMotion();

  return (
    <div className="w-full overflow-hidden pointer-events-none select-none" aria-hidden="true">
      <svg viewBox="0 0 600 64" preserveAspectRatio="xMidYMin slice" className="w-full h-14 sm:h-16">
        {/* Braided gold & crimson rope */}
        <path
          d="M0,10 Q150,22 300,12 Q450,22 600,10"
          fill="none"
          stroke="#c9a24a"
          strokeWidth="4"
        />
        <path
          d="M0,10 Q150,22 300,12 Q450,22 600,10"
          fill="none"
          stroke="#7e1416"
          strokeWidth="1.5"
          strokeDasharray="6 6"
        />
        {leaves.map((_, idx) => {
          const cx = 24 + idx * 46;
          const cy = 14 + Math.sin((idx / 12) * Math.PI) * 4;
          return (
            <g key={idx} transform={`translate(${cx}, ${cy})`}>
              <motion.g
                style={{ originX: '0px', originY: '0px' }}
                animate={
                  reduceMotion
                    ? undefined
                    : { rotate: [-1.5, 1.5, -1.5] }
                }
                transition={{
                  duration: 3.6 + (idx % 3) * 0.5,
                  repeat: Infinity,
                  ease: 'easeInOut',
                  delay: idx * 0.14,
                }}
              >
                {/* Mango leaf */}
                <path
                  d="M0,0 C-10,14 -8,32 0,40 C8,32 10,14 0,0 Z"
                  fill="#1f6b3b"
                  stroke="#0f3d21"
                  strokeWidth="1"
                />
                <path d="M0,3 L0,35" stroke="#53a36a" strokeWidth="0.9" />
                {/* Tiny brass bell every 3rd leaf */}
                {idx % 3 === 1 && (
                  <g transform="translate(0, 41)">
                    <path d="M-4,0 L4,0 L6,8 L-6,8 Z" fill="#ebd38a" stroke="#9c7a2e" strokeWidth="0.7" />
                    <circle cx="0" cy="9" r="1.5" fill="#9c7a2e" />
                  </g>
                )}
              </motion.g>
              {/* Marigold rosette anchored to rope */}
              <circle cx="0" cy="0" r="6.5" fill="#e88d14" stroke="#b45309" strokeWidth="0.8" />
              <circle cx="0" cy="0" r="2.8" fill="#fbd38d" />
            </g>
          );
        })}
      </svg>
    </div>
  );
};

/**
 * Traditional South Indian Kolam geometric divider that draws on as it enters view.
 */
export const KolamDivider: React.FC<{ color?: string }> = ({ color = '#9c7a2e' }) => {
  const reduceMotion = useReducedMotion();

  return (
    <div className="flex items-center justify-center gap-3 my-6 select-none" aria-hidden="true">
      <motion.div
        className="h-[1.5px] flex-1 max-w-[96px] origin-right"
        style={{ backgroundColor: color }}
        initial={reduceMotion ? { opacity: 0.45 } : { scaleX: 0, opacity: 0 }}
        whileInView={{ scaleX: 1, opacity: 0.55 }}
        viewport={{ once: true, margin: '-60px' }}
        transition={{ duration: 0.9, ease: [0.23, 1, 0.32, 1] }}
      />
      <svg width="112" height="40" viewBox="0 0 112 40" fill="none">
        <motion.path
          d="M56 3 L70 20 L56 37 L42 20 Z"
          stroke={color}
          strokeWidth="1.8"
          fill="none"
          initial={reduceMotion ? { opacity: 0 } : { pathLength: 0, opacity: 0.2 }}
          whileInView={reduceMotion ? { opacity: 1 } : { pathLength: 1, opacity: 1 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 1.35, ease: [0.23, 1, 0.32, 1] }}
        />
        <motion.circle
          cx="56"
          cy="20"
          r="3.8"
          fill={color}
          initial={{ opacity: 0, scale: 0.6 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.5, delay: 0.45, ease: [0.23, 1, 0.32, 1] }}
        />
        <motion.path
          d="M22 20 Q32 8 42 20 Q32 32 22 20 Z M70 20 Q80 8 90 20 Q80 32 70 20 Z"
          stroke={color}
          strokeWidth="1.6"
          fill="none"
          initial={reduceMotion ? { opacity: 0 } : { pathLength: 0, opacity: 0.2 }}
          whileInView={reduceMotion ? { opacity: 1 } : { pathLength: 1, opacity: 1 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 1.4, delay: 0.2, ease: [0.23, 1, 0.32, 1] }}
        />
        <circle cx="12" cy="20" r="2.2" fill={color} />
        <circle cx="100" cy="20" r="2.2" fill={color} />
      </svg>
      <motion.div
        className="h-[1.5px] flex-1 max-w-[96px] origin-left"
        style={{ backgroundColor: color }}
        initial={reduceMotion ? { opacity: 0.45 } : { scaleX: 0, opacity: 0 }}
        whileInView={{ scaleX: 1, opacity: 0.55 }}
        viewport={{ once: true, margin: '-60px' }}
        transition={{ duration: 0.9, ease: [0.23, 1, 0.32, 1] }}
      />
    </div>
  );
};
