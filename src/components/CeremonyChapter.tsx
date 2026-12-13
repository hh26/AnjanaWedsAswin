import React from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { CalendarPlus, MapPin, Sparkles } from 'lucide-react';
import vrithamImg from '../assets/artworks/ceremony-vritham.jpg';
import jaanavasamImg from '../assets/artworks/ceremony-jaanavasam.jpg';
import type { CeremonyEvent } from '../data/wedding';
import { WEDDING_DATA } from '../data/wedding';
import { buildCalendarUrl, buildMapsUrl } from '../utils/links';
import { AmbientParticles } from './AmbientParticles';
import { AnimatedCeremonyArt } from './AnimatedCeremonyArt';
import { ScrollReveal } from './ScrollReveal';

interface CeremonyChapterProps {
  event: CeremonyEvent;
  isFirst?: boolean;
}

export const CeremonyChapter: React.FC<CeremonyChapterProps> = ({ event, isFirst = false }) => {
  const reduceMotion = useReducedMotion();

  return (
    <section
      className="relative overflow-hidden px-6 py-14 text-center text-[#fbf3e2]"
      style={{ backgroundColor: event.themeBg }}
    >
      <AmbientParticles kind={event.particleKind} />

      <div className="relative z-10 mx-auto max-w-md">
        {isFirst && (
          <ScrollReveal>
            <p className="font-display mb-6 text-xs tracking-[0.26em] text-[#ebd38a] uppercase">
              Our Celebrations
            </p>
          </ScrollReveal>
        )}

        {/* Temple-Arch Framed Hand-Painted Illustration with Warm Diya Halo */}
        <motion.div
          initial={reduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.92, y: 18 }}
          whileInView={reduceMotion ? { opacity: 1 } : { opacity: 1, scale: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.75, ease: [0.23, 1, 0.32, 1] }}
          className="relative mx-auto w-64 sm:w-72"
        >
          <motion.div
            aria-hidden="true"
            animate={
              reduceMotion
                ? undefined
                : { opacity: [0.45, 0.9, 0.45], scale: [0.97, 1.05, 0.97] }
            }
            transition={{ duration: 3.8, repeat: Infinity, ease: 'easeInOut' }}
            className="pointer-events-none absolute -inset-6 rounded-t-full rounded-b-3xl bg-[radial-gradient(circle_at_50%_45%,rgba(253,224,130,0.68),transparent_68%)] blur-xl"
          />
          <div className="relative overflow-hidden rounded-t-full rounded-b-2xl border-2 border-[#ebd38a]/90 bg-black/20 p-1.5 shadow-[0_0_32px_rgba(235,211,138,0.28),0_18px_40px_rgba(0,0,0,0.42)]">
            {event.artworkKey === 'vritham' || event.artworkKey === 'jaanavasam' ? (
              <img
                src={event.artworkKey === 'vritham' ? vrithamImg : jaanavasamImg}
                alt={`${event.title} ceremony illustration`}
                className="h-72 sm:h-80 w-full rounded-t-full rounded-b-xl object-cover"
                loading="lazy"
              />
            ) : (
              <div className="h-72 sm:h-80 w-full overflow-hidden rounded-t-full rounded-b-xl">
                <AnimatedCeremonyArt kind={event.artworkKey} />
              </div>
            )}
          </div>
        </motion.div>

        <ScrollReveal delay={0.08}>
          <p className="font-indic mt-6 text-sm tracking-wide text-[#ebd38a]">
            {event.indicTitle}
          </p>
          <h3 className="font-display mt-1 text-3xl tracking-[0.14em] text-[#fbf3e2]">
            {event.title}
          </h3>
          <p className="font-serif-lyric mt-1 text-base italic text-[#ebd38a]/90">
            {event.subtitle}
          </p>
        </ScrollReveal>

        <ScrollReveal delay={0.14}>
          <div className="mt-5 rounded-xl border border-[#ebd38a]/35 bg-black/20 px-5 py-4 backdrop-blur-[2px]">
            <p className="font-display text-sm tracking-[0.12em] text-[#ebd38a]">
              {event.dateLabel} &nbsp;·&nbsp; {event.timeLabel}
            </p>
            <p className="mt-1.5 text-sm font-medium text-[#fbf3e2]">{event.venueName}</p>
            <p className="text-xs text-[#fbf3e2]/75">{event.venueAddress}</p>

            <p className="mt-3 text-sm leading-relaxed text-[#fbf3e2]/90">
              {event.description}
            </p>

            <div className="mt-3 inline-flex items-center gap-1.5 rounded-full border border-[#ebd38a]/35 bg-black/25 px-3 py-1 text-xs text-[#ebd38a]">
              <Sparkles className="h-3.5 w-3.5" />
              <span>{event.attire}</span>
            </div>
          </div>

          <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
            <a
              href={buildMapsUrl(event.mapsQuery)}
              target="_blank"
              rel="noreferrer"
              className="btn-temple inline-flex items-center gap-1.5 rounded-full border border-[#ebd38a]/75 bg-black/25 px-4 py-2 text-xs font-medium tracking-wider text-[#ebd38a] uppercase"
            >
              <MapPin className="h-3.5 w-3.5" />
              See the route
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
              className="btn-temple inline-flex items-center gap-1.5 rounded-full bg-[#ebd38a] px-4 py-2 text-xs font-semibold tracking-wider text-[#2b140f] uppercase"
            >
              <CalendarPlus className="h-3.5 w-3.5" />
              Add to calendar
            </a>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
};
