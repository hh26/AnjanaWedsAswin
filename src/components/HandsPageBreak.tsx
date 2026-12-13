import React, { useRef } from 'react';
import { motion, useScroll, useTransform, useReducedMotion } from 'motion/react';
import handsBreakImg from '../assets/custom/hands-break.png';
import inviteBackdropImg from '../assets/custom/invite-backdrop.png';
import { WEDDING_DATA } from '../data/wedding';

/**
 * Page-break transition featuring the oil-painted hands artwork (Gemini_Generated_Image (2))
 * bridging the Formal Invite and the Ceremony Chapters.
 */
export const HandsPageBreak: React.FC = () => {
  const ref = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });

  const y = useTransform(scrollYProgress, [0, 1], [-14, 14]);
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [0.95, 1.03, 0.98]);

  return (
    <section
      ref={ref}
      className="relative overflow-hidden bg-[#f6ead4] px-6 py-10 text-center text-[#2b140f] border-y border-[#c9a24a]/50"
    >
      <div
        className="pointer-events-none absolute inset-0 opacity-35 mix-blend-multiply"
        style={{
          backgroundImage: `url(${inviteBackdropImg})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto max-w-sm">
        <p className="font-indic text-xs tracking-[0.22em] text-[#8b1e20] uppercase">
          ॐ सप्तपदी · ऐक्यम्
        </p>
        <p className="font-serif-lyric mt-1 text-base italic text-[#2b140f]/80">
          Two hearts, two families, one sacred promise
        </p>

        <motion.div
          style={reduceMotion ? undefined : { y, scale }}
          className="mx-auto mt-4 w-56 sm:w-64 mix-blend-multiply"
        >
          <img
            src={handsBreakImg}
            alt="Sacred union of Aswin and Lakshmi hands"
            className="w-full h-auto object-contain drop-shadow-sm"
            loading="lazy"
          />
        </motion.div>

        <p className="font-script mt-3 text-3xl text-[#7e1416]">
          {WEDDING_DATA.couple.groom} &amp; {WEDDING_DATA.couple.bride}
        </p>
      </div>
    </section>
  );
};
