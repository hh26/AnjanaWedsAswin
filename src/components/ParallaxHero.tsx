import React, { useRef } from 'react';
import { motion, useScroll, useTransform, useReducedMotion } from 'motion/react';
import heroTempleImg from '../assets/artworks/hero-temple-day.jpg';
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
  const textY = useTransform(scrollYProgress, [0, 1], ['0%', '-12%']);

  return (
    <section
      ref={containerRef}
      className="relative overflow-hidden bg-gradient-to-b from-[#fbf3e2] via-[#f5e8cf] to-[#ead6b0] text-[#2b140f]"
    >
      {/* Festive Mango-Leaf Thoranam */}
      <div className="relative z-20">
        <MangoThoranam />
      </div>

      <AmbientParticles kind="jasmine" />

      {/* Couple Header */}
      <motion.div
        style={reduceMotion ? undefined : { y: textY }}
        className="relative z-10 px-6 pt-4 pb-6 text-center"
      >
        <p className="font-display text-xs sm:text-sm tracking-[0.22em] text-[#7e1416] uppercase">
          {dateLine}
        </p>
        <h2 className="font-script mt-3 text-5xl sm:text-6xl text-[#5a0f10] drop-shadow-sm">
          {bride} <span className="text-3xl sm:text-4xl text-[#9c7a2e]">Weds</span> {groom}
        </h2>
        <p className="font-serif-lyric mt-2 text-base italic text-[#5a0f10]/80">
          {cityLine}
        </p>
      </motion.div>

      {/* Hand-Painted Dravidian Temple Gopuram with Scroll Parallax */}
      <div className="relative mx-auto w-full overflow-hidden">
        <motion.div
          style={reduceMotion ? undefined : { y: imageY }}
          className="relative w-full"
        >
          <img
            src={heroTempleImg}
            alt="Dravidian temple gopuram reflected in a sacred lotus pond"
            className="block w-full h-[380px] sm:h-[440px] object-cover object-center"
          />
          <div className="pointer-events-none absolute inset-x-0 top-0 h-14 bg-gradient-to-b from-[#f5e8cf] to-transparent" />
        </motion.div>
      </div>
    </section>
  );
};
