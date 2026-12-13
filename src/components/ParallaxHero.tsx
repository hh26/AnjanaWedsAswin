import React, { useRef } from 'react';
import { motion, useScroll, useTransform, useReducedMotion } from 'motion/react';
import gopuramImg from '../assets/custom/gopuram.png';
import inviteBackdropImg from '../assets/custom/invite-backdrop.png';
import { MangoThoranam } from './Motifs';
import { AmbientParticles } from './AmbientParticles';

interface ParallaxHeroProps {
  dateLine: string;
  bride: string;
  groom: string;
  cityLine: string;
}

export const ParallaxHero: React.FC<ParallaxHeroProps> = ({
  dateLine,
  bride,
  groom,
  cityLine,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start'],
  });

  const imageY = useTransform(scrollYProgress, [0, 1], ['0%', '14%']);
  const textY = useTransform(scrollYProgress, [0, 1], ['0%', '-10%']);

  return (
    <section
      ref={containerRef}
      className="relative overflow-hidden bg-[#f7ebd4] text-[#2b140f]"
    >
      {/* Kalamkari parchment texture */}
      <div
        className="pointer-events-none absolute inset-0 opacity-45 mix-blend-multiply"
        style={{
          backgroundImage: `url(${inviteBackdropImg})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
        aria-hidden="true"
      />

      {/* Festive Mango-Leaf Thoranam */}
      <div className="relative z-20">
        <MangoThoranam />
      </div>

      <AmbientParticles kind="jasmine" />

      {/* Couple Header (Save the Date aesthetic from Aswin x Anjana Video) */}
      <motion.div
        style={reduceMotion ? undefined : { y: textY }}
        className="relative z-10 px-6 pt-3 pb-4 text-center"
      >
        <p className="font-script text-3xl sm:text-4xl text-[#8b1e20]">
          Save the Date
        </p>
        <p className="font-display mt-1 text-xs sm:text-sm tracking-[0.2em] text-[#7e1416] uppercase">
          {dateLine}
        </p>
        <h2 className="font-display mt-3 text-3xl sm:text-4xl tracking-[0.1em] text-[#5a0f10]">
          {groom.toUpperCase()} <span className="font-script text-3xl text-[#9c7a2e] lowercase px-1">&amp;</span> {bride.toUpperCase()}
        </h2>
        <p className="font-serif-lyric mt-1.5 text-sm sm:text-base italic text-[#5a0f10]/85">
          {cityLine}
        </p>
      </motion.div>

      {/* Hand-Painted Kalamkari Temple Gopuram with Scroll Parallax */}
      <div className="relative mx-auto w-full overflow-hidden px-4 pb-6 mix-blend-multiply">
        <motion.div
          style={reduceMotion ? undefined : { y: imageY }}
          className="relative mx-auto max-w-md"
        >
          <img
            src={gopuramImg}
            alt="Kalamkari South Indian temple gopuram"
            className="block w-full h-[340px] sm:h-[400px] object-contain mx-auto"
          />
        </motion.div>
      </div>
    </section>
  );
};
