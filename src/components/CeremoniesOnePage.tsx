import React, { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { Calendar, CalendarPlus, Clock, MapPin } from 'lucide-react';
import pallakImg from '../assets/custom/pallak.webp';
import { WEDDING_DATA } from '../data/wedding';
import { buildCalendarUrl, buildMapsUrl } from '../utils/links';
import { AmbientParticles } from './AmbientParticles';
import { KalamkariSlideFrame } from './KalamkariSlideFrame';
import { KolamDivider, KorvaiBorder } from './Motifs';
import { ScrollReveal } from './ScrollReveal';

export const CeremoniesOnePage: React.FC = () => {
  const pallakRef = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: pallakRef,
    offset: ['start end', 'end start'],
  });

  // Moves strictly from right (+12%) to left (-12%) in sync with page scroll, staying inside the page
  const pallakX = useTransform(scrollYProgress, [0, 1], ['12%', '-12%']);

  return (
    <div id="events" className="scroll-mt-8">
      <KorvaiBorder topColor="#5a0f10" bottomColor="#042244" />
      <KalamkariSlideFrame
        bgColor="#042244"
        accentColor="#ebd38a"
        secondaryColor="#c9a24a"
        className="py-14 text-[#fbf3e2]"
      >
        <AmbientParticles kind="marigold" />

        <div className="relative z-10 mx-auto max-w-md px-7 sm:px-9 pt-4">
          <ScrollReveal>
            <h2 className="font-display text-center text-3xl tracking-[0.14em] text-[#fbf3e2]">
              Our Celebrations
            </h2>
            <p className="mt-1.5 text-center font-serif-lyric text-base italic text-[#fbf3e2]/90">
              All ceremonies at {WEDDING_DATA.venue.name}, Chrompet
            </p>
          </ScrollReveal>
        </div>

        {/* Full-bleed scroll-linked right-to-left Pallak extending to the edges */}
        <div ref={pallakRef} className="relative z-10 my-6 w-full overflow-hidden py-2">
          <motion.div style={reduceMotion ? undefined : { x: pallakX }}>
            <img
              src={pallakImg}
              alt="Traditional South Indian Pallak palanquin procession"
              className="mx-auto block w-[114%] max-w-none -ml-[7%] h-auto object-contain brightness-[0.88] contrast-[1.04] drop-shadow-[0_8px_18px_rgba(0,0,0,0.4)]"
              loading="lazy"
            />
          </motion.div>
        </div>

        <div className="relative z-10 mx-auto max-w-md px-7 sm:px-9">
          <KolamDivider color="#ebd38a" />

          {/* All 4 Functions on One Page with Royal Sapphire & Gold Cards */}
          <div className="space-y-4">
            {WEDDING_DATA.ceremonies.map((event, idx) => (
              <ScrollReveal key={event.id} delay={idx * 0.06}>
                <article className="rounded-xl border border-[#ebd38a]/50 bg-[#072b54]/80 p-4 sm:p-5 text-left shadow-md backdrop-blur-[2px]">
                  <h3 className="font-display text-xl sm:text-2xl tracking-[0.1em] text-[#fbf3e2]">
                    {event.title}
                  </h3>

                  <div className="mt-2 inline-flex flex-wrap items-center gap-x-2.5 gap-y-1 rounded-md border border-[#ebd38a]/30 bg-[#042244]/70 px-2.5 py-1 text-[11px] font-medium tracking-wider text-[#ebd38a] uppercase">
                    <span className="inline-flex items-center gap-1">
                      <Calendar className="h-3 w-3 opacity-85" />
                      {event.dateLabel}
                    </span>
                    {event.timeLabel && (
                      <>
                        <span className="text-[#ebd38a]/40" aria-hidden="true">|</span>
                        <span className="inline-flex items-center gap-1">
                          <Clock className="h-3 w-3 opacity-85" />
                          {event.timeLabel}
                        </span>
                      </>
                    )}
                  </div>

                  <p className="font-serif-lyric mt-2.5 text-sm italic text-[#ebd38a]/95">
                    {event.subtitle}
                  </p>

                  <p className="mt-2.5 text-xs sm:text-sm leading-relaxed text-[#fbf3e2]/90">
                    {event.description}
                  </p>

                  <div className="mt-3.5 flex items-center justify-end gap-2.5 pt-3 border-t border-[#ebd38a]/25">
                    <a
                      href={buildMapsUrl(event.mapsQuery)}
                      target="_blank"
                      rel="noreferrer"
                      className="btn-temple inline-flex min-h-[40px] items-center gap-1.5 rounded-full border border-[#ebd38a]/55 bg-[#042244]/90 px-4 py-2 text-xs font-medium tracking-wider text-[#ebd38a] uppercase hover:border-[#ebd38a] hover:bg-[#0a386b]"
                    >
                      <MapPin className="h-3.5 w-3.5" />
                      Route
                    </a>
                    <a
                      href={buildCalendarUrl({
                        title: `${WEDDING_DATA.couple.bride} & ${WEDDING_DATA.couple.groom} — ${event.title}`,
                        startIso: event.calendarStartIso,
                        endIso: event.calendarEndIso,
                        location: `${event.venueName}, ${event.venueAddress}`,
                        details: event.description,
                      })}
                      target="_blank"
                      rel="noreferrer"
                      className="btn-temple inline-flex min-h-[40px] items-center gap-1.5 rounded-full border border-[#ebd38a]/80 bg-gradient-to-r from-[#d4af53] to-[#ebd38a] px-4 py-2 text-xs font-semibold tracking-wider text-[#042244] uppercase shadow-[0_2px_10px_rgba(235,211,138,0.28)]"
                    >
                      <CalendarPlus className="h-3.5 w-3.5" />
                      Save Date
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
