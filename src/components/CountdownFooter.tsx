import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import footerTempleImg from '../assets/artworks/footer-temple-night.jpg';
import { WEDDING_DATA } from '../data/wedding';
import { AmbientParticles } from './AmbientParticles';
import { KorvaiBorder } from './Motifs';
import { ScrollReveal } from './ScrollReveal';

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

function computeTimeLeft(targetIso: string): TimeLeft {
  const diff = Math.max(0, new Date(targetIso).getTime() - Date.now());
  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  };
}

export const CountdownFooter: React.FC = () => {
  const reduceMotion = useReducedMotion();
  const [timeLeft, setTimeLeft] = useState<TimeLeft>(() =>
    computeTimeLeft(WEDDING_DATA.muhurthamIso)
  );

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(computeTimeLeft(WEDDING_DATA.muhurthamIso));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const units = [
    { label: 'Days', value: timeLeft.days },
    { label: 'Hours', value: timeLeft.hours },
    { label: 'Minutes', value: timeLeft.minutes },
    { label: 'Seconds', value: timeLeft.seconds },
  ];

  return (
    <>
      <KorvaiBorder topColor="#fbf3e2" bottomColor="#02113e" />
      <footer className="relative overflow-hidden bg-gradient-to-b from-[#02113e] via-[#0e1a44] to-[#1a2552] pt-14 text-center text-[#fbf3e2]">
        <AmbientParticles kind="lanterns" />

        <div className="relative z-10 px-6">
          <ScrollReveal>
            <p className="font-display text-xs tracking-[0.24em] text-[#ebd38a] uppercase">
              Counting Down to the Muhurtham
            </p>

            {/* 4 Brass-Studded Maroon Countdown Medallions */}
            <div className="mt-7 grid grid-cols-4 gap-2.5 sm:gap-4 max-w-md mx-auto">
              {units.map((u) => {
                const formatted = String(u.value).padStart(2, '0');
                return (
                  <div
                    key={u.label}
                    className="flex flex-col items-center justify-center rounded-full aspect-square border-2 border-[#c9a24a] bg-[#5a0f10]/90 shadow-[0_10px_25px_rgba(0,0,0,0.45)] overflow-hidden"
                  >
                    <div className="relative h-7 sm:h-8 w-full flex items-center justify-center overflow-hidden">
                      <AnimatePresence mode="popLayout" initial={false}>
                        <motion.span
                          key={formatted}
                          initial={reduceMotion ? { opacity: 0 } : { y: 8, opacity: 0 }}
                          animate={reduceMotion ? { opacity: 1 } : { y: 0, opacity: 1 }}
                          exit={reduceMotion ? { opacity: 0 } : { y: -8, opacity: 0 }}
                          transition={{ duration: 0.2, ease: [0.23, 1, 0.32, 1] }}
                          className="font-display text-xl sm:text-2xl font-semibold text-[#ebd38a] tabular-nums"
                        >
                          {formatted}
                        </motion.span>
                      </AnimatePresence>
                    </div>
                    <span className="mt-0.5 text-[10px] tracking-[0.14em] text-[#fbf3e2]/80 uppercase">
                      {u.label}
                    </span>
                  </div>
                );
              })}
            </div>

            <p className="mx-auto mt-9 max-w-sm font-serif-lyric text-base italic text-[#fbf3e2]/90">
              {WEDDING_DATA.footer.closingMessage}
            </p>

            <p className="font-script mt-4 text-4xl text-[#ebd38a]">
              {WEDDING_DATA.couple.bride} &amp; {WEDDING_DATA.couple.groom}
            </p>
            <p className="font-display mt-1 text-xs tracking-[0.2em] text-[#ebd38a]/80">
              {WEDDING_DATA.couple.hashtag} · {WEDDING_DATA.couple.year}
            </p>
          </ScrollReveal>
        </div>

        {/* Illuminated Nighttime Temple Tank */}
        <div className="relative mt-10 w-full overflow-hidden">
          <div className="pointer-events-none absolute inset-x-0 top-0 z-10 h-16 bg-gradient-to-b from-[#1a2552] to-transparent" />
          <img
            src={footerTempleImg}
            alt="Illuminated South Indian temple gopuram at night reflected in the temple tank"
            className="block h-64 sm:h-80 w-full object-cover object-bottom"
            loading="lazy"
          />
        </div>
      </footer>
    </>
  );
};
