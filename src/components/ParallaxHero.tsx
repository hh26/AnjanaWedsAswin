import React, { useRef } from 'react';
import { motion, useScroll, useTransform, useReducedMotion } from 'motion/react';
import gopuramImg from '../assets/custom/gopuram.webp';
import marriageImg from '../assets/custom/marriage.webp';
import blueBgImg from '../assets/custom/blue-bg.jpg';
import blueTextureImg from '../assets/custom/blue-texture.jpg';
import { MangoThoranam } from './Motifs';
import { AmbientParticles } from './AmbientParticles';

interface ParallaxHeroProps {
  bride: string;
  groom: string;
  cityLine: string;
}

export const ParallaxHero: React.FC<ParallaxHeroProps> = ({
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

  const gopuramY = useTransform(scrollYProgress, [0, 1], ['0%', '12%']);
  const marriageY = useTransform(scrollYProgress, [0, 1], ['0%', '4%']);
  const textY = useTransform(scrollYProgress, [0, 1], ['0%', '-10%']);

  return (
    <section
      ref={containerRef}
      className="relative overflow-hidden bg-[#042244] text-[#fbf3e2]"
    >
      {/* Royal blue background texture (blue-bg.jpg) + plaster texture overlay */}
      <div
        className="pointer-events-none absolute inset-0 opacity-85"
        style={{
          backgroundImage: `url(${blueBgImg})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-0 opacity-30 mix-blend-soft-light"
        style={{
          backgroundImage: `url(${blueTextureImg})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
        aria-hidden="true"
      />

      {/* Festive Mango-Leaf Thoranam */}
      <div className="relative z-20">
        <MangoThoranam />
      </div>

      <AmbientParticles kind="marigold" />

      {/* Couple Header */}
      <motion.div
        style={reduceMotion ? undefined : { y: textY }}
        className="relative z-10 px-6 pt-3 pb-2 text-center"
      >
        <p className="font-script text-3xl sm:text-4xl text-[#ebd38a]">
          Save the Date
        </p>
        <p className="font-display mt-1 text-xs sm:text-sm tracking-[0.2em] text-[#fbf3e2]/90 uppercase">
          Wednesday, 10<sup className="text-[0.7em] lowercase">th</sup> March 2027
        </p>
        <h2 className="font-display mt-3 flex flex-col items-center text-2xl sm:text-3xl tracking-[0.09em] text-[#fbf3e2]">
          <span>{bride.toUpperCase()}</span>
          <span className="font-script my-0.5 text-2xl sm:text-3xl text-[#ebd38a]">
            <span className="text-[0.8em]">W</span>eds
          </span>
          <span>{groom.toUpperCase()}</span>
        </h2>
        <p className="font-serif-lyric mt-1.5 text-sm sm:text-base italic text-[#ebd38a]">
          {cityLine}
        </p>
      </motion.div>

      {/* Gopuram with Marriage.png in Front (original colors, transparent PNGs, no halo) */}
      <div className="relative mx-auto w-full overflow-hidden px-4 pb-8 pt-2">
        <div className="relative mx-auto max-w-md">
          {/* Gopuram Layer */}
          <motion.div
            style={reduceMotion ? undefined : { y: gopuramY }}
            className="relative z-10"
          >
            <img
              src={gopuramImg}
              alt="Kalamkari South Indian temple gopuram"
              className="block w-full h-[320px] sm:h-[380px] object-contain mx-auto brightness-[0.86] contrast-[1.04]"
            />
          </motion.div>

          {/* Marriage.png Layer in front of the Gopuram */}
          <motion.div
            style={reduceMotion ? undefined : { y: marriageY }}
            className="relative z-20 -mt-36 sm:-mt-44"
          >
            <img
              src={marriageImg}
              alt="Divine South Indian wedding procession in front of the gopuram"
              className="block w-full max-w-[400px] h-auto object-contain mx-auto brightness-[0.86] contrast-[1.04] drop-shadow-[0_10px_24px_rgba(0,0,0,0.45)]"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
};
