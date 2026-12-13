import React, { useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';
import doorPanelImg from '../assets/artworks/door-panel.jpg';

interface TempleDoorGateProps {
  bride: string;
  groom: string;
  onOpen: () => void;
}

export const TempleDoorGate: React.FC<TempleDoorGateProps> = ({ bride, groom, onOpen }) => {
  const [isOpening, setIsOpening] = useState(false);
  const [isGone, setIsGone] = useState(false);
  const reduceMotion = useReducedMotion();

  if (isGone) return null;

  const handleOpen = () => {
    if (isOpening) return;
    setIsOpening(true);
    onOpen();
    setTimeout(() => {
      setIsGone(true);
    }, reduceMotion ? 260 : 950);
  };

  return (
    <AnimatePresence>
      <div
        className="fixed inset-0 z-50 flex items-center justify-center overflow-hidden"
        role="dialog"
        aria-modal="true"
        aria-label="Wedding Invitation Entry Gate"
      >
        {/* Left Carved Temple Door */}
        <motion.div
          initial={{ x: 0, opacity: 1 }}
          animate={
            isOpening
              ? reduceMotion
                ? { opacity: 0 }
                : { x: '-100%' }
              : { x: 0, opacity: 1 }
          }
          transition={{ duration: reduceMotion ? 0.25 : 0.9, ease: [0.23, 1, 0.32, 1] }}
          className="relative h-full w-1/2 overflow-hidden border-r border-[#c9a24a]/60 bg-[#2b140f]"
        >
          <img
            src={doorPanelImg}
            alt=""
            className="h-full w-full object-cover object-right select-none"
          />
          <div className="absolute inset-0 bg-gradient-to-l from-black/35 via-transparent to-black/45" />
        </motion.div>

        {/* Right Carved Temple Door (mirrored) */}
        <motion.div
          initial={{ x: 0, opacity: 1 }}
          animate={
            isOpening
              ? reduceMotion
                ? { opacity: 0 }
                : { x: '100%' }
              : { x: 0, opacity: 1 }
          }
          transition={{ duration: reduceMotion ? 0.25 : 0.9, ease: [0.23, 1, 0.32, 1] }}
          className="relative h-full w-1/2 overflow-hidden border-l border-[#c9a24a]/60 bg-[#2b140f]"
        >
          <img
            src={doorPanelImg}
            alt=""
            className="h-full w-full object-cover object-right -scale-x-100 select-none"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/35 via-transparent to-black/45" />
        </motion.div>

        {/* Center Gold Light-Bloom Seam on Door Parting */}
        {isOpening && !reduceMotion && (
          <motion.div
            initial={{ opacity: 0, scaleY: 0.4 }}
            animate={{ opacity: [0, 0.9, 0], scaleY: [0.4, 1.1, 1.2] }}
            transition={{ duration: 0.85, ease: [0.23, 1, 0.32, 1] }}
            className="pointer-events-none absolute inset-y-0 left-1/2 z-[5] w-16 -translate-x-1/2 bg-gradient-to-r from-transparent via-[#ebd38a]/70 to-transparent blur-md"
            aria-hidden="true"
          />
        )}

        {/* Center Brass Medallion & Tap-to-Open Trigger */}
        <motion.button
          type="button"
          onClick={handleOpen}
          aria-label="Open the invitation"
          initial={{ opacity: 0, scale: 0.94 }}
          animate={
            isOpening
              ? { opacity: 0, scale: 0.96 }
              : { opacity: 1, scale: 1 }
          }
          whileHover={reduceMotion ? undefined : { scale: 1.02 }}
          whileTap={reduceMotion ? undefined : { scale: 0.98 }}
          transition={{ duration: 0.3, ease: [0.23, 1, 0.32, 1] }}
          className="group absolute z-10 flex aspect-square w-[264px] sm:w-[296px] flex-col items-center justify-center rounded-full border-2 border-[#ebd38a] bg-[#4a0c0e]/92 px-6 py-6 text-center shadow-[0_18px_50px_rgba(0,0,0,0.65)] backdrop-blur-sm cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#ebd38a]"
        >
          {/* Brass Temple Bell SVG with gentle ring swing */}
          <motion.svg
            width="34"
            height="34"
            viewBox="0 0 32 32"
            fill="none"
            style={{ originX: '16px', originY: '3px' }}
            animate={
              isOpening && !reduceMotion
                ? { rotate: [0, -16, 14, -10, 6, 0] }
                : undefined
            }
            whileHover={
              reduceMotion ? undefined : { rotate: [0, -10, 8, -4, 0] }
            }
            transition={{ duration: 0.65, ease: 'easeInOut' }}
            className="mb-3 text-[#ebd38a]"
            aria-hidden="true"
          >
            <path
              d="M16 3v3M10 14c0-4 2.5-7 6-7s6 3 6 7c0 4 2 6 3 7H7c1-1 3-3 3-7Z"
              stroke="currentColor"
              strokeWidth="1.6"
              fill="rgba(235,211,138,0.18)"
            />
            <circle cx="16" cy="24" r="2.2" fill="currentColor" />
          </motion.svg>

          <span className="font-display text-xs tracking-[0.24em] text-[#ebd38a]/90 uppercase">
            Shubha Vivaha
          </span>
          <h1 className="font-display mt-2 max-w-[230px] text-lg sm:text-xl leading-snug tracking-[0.12em] text-[#fbf3e2]">
            {bride.toUpperCase()} &amp; {groom.toUpperCase()}
          </h1>
          <span className="mt-4 inline-flex items-center gap-2 rounded-full border border-[#c9a24a]/70 bg-[#7e1416] px-5 py-1.5 text-xs font-medium tracking-[0.18em] text-[#ebd38a] uppercase">
            Tap to Open
          </span>
        </motion.button>
      </div>
    </AnimatePresence>
  );
};
