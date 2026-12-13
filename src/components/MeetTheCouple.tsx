import React, { useRef } from 'react';
import { motion, useScroll, useTransform, useReducedMotion } from 'motion/react';
import { WEDDING_DATA } from '../data/wedding';
import { AnimatedCeremonyArt } from './AnimatedCeremonyArt';
import { KorvaiBorder } from './Motifs';
import { ScrollReveal } from './ScrollReveal';

export const MeetTheCouple: React.FC = () => {
  const stageRef = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: stageRef,
    offset: ['start end', 'end start'],
  });

  // Gentle Thanjavur Thalaiyatti Bommai (nodding doll) sway linked to scroll
  const tilt = useTransform(scrollYProgress, [0, 0.35, 0.65, 1], [-4, 3, -3, 2]);
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [0.96, 1.02, 0.98]);

  return (
    <>
      <KorvaiBorder topColor="#1a2552" bottomColor="#0e4a3e" />
      <section
        ref={stageRef}
        className="bg-[#0e4a3e] px-6 py-14 text-center text-[#fbf3e2]"
      >
        <ScrollReveal>
          <p className="font-indic text-xs tracking-[0.2em] text-[#ebd38a]/90 uppercase">
            ವಧು ಮತ್ತು ವರ
          </p>
          <h2 className="font-display mt-1 text-2xl sm:text-3xl tracking-[0.14em] text-[#ebd38a]">
            Meet the Bride &amp; Groom
          </h2>
        </ScrollReveal>

        <motion.div
          style={reduceMotion ? undefined : { rotate: tilt, scale }}
          className="mx-auto mt-7 w-60 sm:w-68 overflow-hidden rounded-2xl border-2 border-[#c9a24a]/75 bg-[#08332a] p-1.5 shadow-xl"
        >
          <div className="h-72 w-full overflow-hidden rounded-xl">
            <AnimatedCeremonyArt kind="couple" />
          </div>
        </motion.div>

        <ScrollReveal delay={0.1}>
          <p className="font-script mt-6 text-4xl text-[#ebd38a]">
            {WEDDING_DATA.couple.brideFull} &amp; {WEDDING_DATA.couple.groomFull}
          </p>
          <p className="mx-auto mt-3 max-w-md font-serif-lyric text-base italic leading-relaxed text-[#fbf3e2]/90">
            {WEDDING_DATA.couple.storyNote}
          </p>
        </ScrollReveal>
      </section>
      <KorvaiBorder topColor="#0e4a3e" bottomColor="#fbf3e2" />
    </>
  );
};
