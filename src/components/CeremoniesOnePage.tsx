import React, { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { CalendarPlus, MapPin } from 'lucide-react';
import pallakImg from '../assets/custom/pallak.png';
import { WEDDING_DATA } from '../data/wedding';
import { buildCalendarUrl, buildMapsUrl } from '../utils/links';
import { AmbientParticles } from './AmbientParticles';
import { KalamkariSlideFrame } from './KalamkariSlideFrame';
import { KolamDivider } from './Motifs';
import { ScrollReveal } from './ScrollReveal';

export const CeremoniesOnePage: React.FC = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  const pallakX = useTransform(scrollYProgress, [0, 1], ['-10%', '10%']);

  return (
    <div ref={sectionRef}>
      <KalamkariSlideFrame
        bgColor="#f8efe0"
        accentColor="#8b1e20"
        secondaryColor="#0e4a3e"
        className="px-7 sm:px-9 py-14 text-[#2b140f]"
      >
        <AmbientParticles kind="petals" />

        <div className="relative z-10 mx-auto max-w-md pt-4">
          <ScrollReveal>
            <p className="font-display text-center text-xs tracking-[0.22em] text-[#8b1e20] uppercase">
              Wedding Events
            </p>
            <h2 className="font-display mt-1 text-center text-3xl tracking-[0.14em] text-[#5a0f10]">
              Our Celebrations
            </h2>
            <p className="mt-1 text-center font-serif-lyric text-base italic text-[#2b140f]/80">
              All ceremonies at {WEDDING_DATA.venue.name}, Chrompet
            </p>
          </ScrollReveal>

          {/* Gliding Pallak (Gemini_Generated_Image (3)) Header Illustration */}
          <div className="my-5 overflow-hidden mix-blend-multiply">
            <motion.div style={reduceMotion ? undefined : { x: pallakX }}>
              <img
                src={pallakImg}
                alt="Traditional South Indian Pallak palanquin procession"
                className="mx-auto w-full max-w-xs h-auto object-contain drop-shadow-sm"
                loading="lazy"
              />
            </motion.div>
          </div>

          <KolamDivider />

          {/* All 4 Functions on One Cohesive Page with Consistent Card Design */}
          <div className="space-y-4">
            {WEDDING_DATA.ceremonies.map((event, idx) => (
              <ScrollReveal key={event.id} delay={idx * 0.06}>
                <article className="rounded-xl border-2 border-[#c9a24a]/75 bg-[#fbf3e2]/95 p-4 sm:p-5 text-left shadow-sm">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="font-display text-xl sm:text-2xl tracking-[0.1em] text-[#5a0f10]">
                      {event.title}
                    </h3>
                    <span className="rounded-full bg-[#8b1e20] px-3 py-1 text-[11px] font-semibold tracking-wider text-[#fbf3e2]">
                      {event.dateLabel} · {event.timeLabel}
                    </span>
                  </div>

                  <p className="font-serif-lyric mt-1 text-sm italic text-[#8b1e20]/85">
                    {event.subtitle}
                  </p>

                  <p className="mt-2.5 text-xs sm:text-sm leading-relaxed text-[#2b140f]/90">
                    {event.description}
                  </p>

                  <div className="mt-3 flex items-center justify-end gap-2 pt-2.5 border-t border-[#c9a24a]/35">
                    <a
                      href={buildMapsUrl(event.mapsQuery)}
                      target="_blank"
                      rel="noreferrer"
                      className="btn-temple inline-flex items-center gap-1 rounded-full border border-[#8b1e20]/60 bg-[#fbf3e2] px-3 py-1 text-[11px] font-medium text-[#8b1e20]"
                    >
                      <MapPin className="h-3 w-3" />
                      Route
                    </a>
                    <a
                      href={buildCalendarUrl({
                        title: `${WEDDING_DATA.couple.groom} & ${WEDDING_DATA.couple.bride} — ${event.title}`,
                        startIso: event.calendarStartIso,
                        endIso: event.calendarEndIso,
                        location: `${event.venueName}, ${event.venueAddress}`,
                        details: event.description,
                      })}
                      target="_blank"
                      rel="noreferrer"
                      className="btn-temple inline-flex items-center gap-1 rounded-full bg-[#8b1e20] px-3 py-1 text-[11px] font-semibold text-[#fbf3e2]"
                    >
                      <CalendarPlus className="h-3 w-3" />
                      Save
                    </a>
                  </div>
                </article>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </KalamkariSlideFrame>
    </div>
  );
};
