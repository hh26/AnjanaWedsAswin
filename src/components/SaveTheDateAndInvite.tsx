import React from 'react';
import { CalendarPlus, MapPin } from 'lucide-react';
import ganeshaImg from '../assets/artworks/ganesha.jpg';
import { WEDDING_DATA } from '../data/wedding';
import { buildCalendarUrl, buildMapsUrl } from '../utils/links';
import { KalamkariSlideFrame } from './KalamkariSlideFrame';
import { KolamDivider, KorvaiBorder } from './Motifs';
import { ScrollReveal } from './ScrollReveal';

export const SaveTheDateAndInvite: React.FC = () => {
  const { keyDates, hero, families, couple } = WEDDING_DATA;

  return (
    <>
      {/* Save the Date (Kalamkari Terracotta-Parchment Slide, no cards) */}
      <KorvaiBorder topColor="#ead6b0" bottomColor="#8b1e20" />
      <KalamkariSlideFrame
        bgColor="#f6e7cf"
        accentColor="#8b1e20"
        secondaryColor="#1f6b4e"
        className="px-8 sm:px-10 py-14 text-center text-[#2b140f]"
      >
        <ScrollReveal>
          <p className="font-display pt-4 text-xs tracking-[0.22em] text-[#8b1e20] uppercase">
            Mark Your Calendar
          </p>
          <h2 className="font-display mt-1 text-3xl tracking-[0.12em] text-[#5a0f10]">
            Save the Date
          </h2>
        </ScrollReveal>

        <div className="mt-7 grid gap-8 sm:grid-cols-2">
          {keyDates.map((item, idx) => (
            <ScrollReveal key={item.label} delay={idx * 0.08}>
              <div className="flex flex-col items-center">
                <p className="font-display text-[11px] tracking-[0.18em] text-[#8b1e20] uppercase">
                  {item.label}
                </p>
                <p className="mt-2 font-serif-lyric text-2xl font-semibold text-[#2b140f]">
                  {item.date}
                </p>
                <p className="text-sm text-[#2b140f]/85">{item.time}</p>
                <p className="mt-1.5 text-xs text-[#7e1416]">{item.venue}</p>

                <div className="mt-4 flex flex-wrap justify-center gap-2">
                  <a
                    href={buildMapsUrl(item.mapsQuery)}
                    target="_blank"
                    rel="noreferrer"
                    className="btn-temple inline-flex items-center gap-1.5 rounded-full border border-[#8b1e20]/50 bg-[#fbf3e2] px-3.5 py-1.5 text-xs font-medium text-[#8b1e20]"
                  >
                    <MapPin className="h-3.5 w-3.5" />
                    Directions
                  </a>
                  <a
                    href={buildCalendarUrl({
                      title: `${couple.groom} & ${couple.bride} — ${item.label}`,
                      startIso: item.calendarStartIso,
                      endIso: item.calendarEndIso,
                      location: item.venue,
                      details: `Wedding celebration of ${couple.groomFull} & ${couple.brideFull}`,
                    })}
                    target="_blank"
                    rel="noreferrer"
                    className="btn-temple inline-flex items-center gap-1.5 rounded-full bg-[#8b1e20] px-3.5 py-1.5 text-xs font-semibold text-[#fbf3e2]"
                  >
                    <CalendarPlus className="h-3.5 w-3.5" />
                    Save
                  </a>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </KalamkariSlideFrame>

      {/* Ganesha Blessing & Formal Family Invite (editorial typography, no cards) */}
      <KorvaiBorder topColor="#8b1e20" bottomColor="#fbf3e2" />
      <KalamkariSlideFrame
        bgColor="#fbf3e2"
        accentColor="#9c7a2e"
        secondaryColor="#8b1e20"
        showBells={false}
        className="px-8 sm:px-10 py-14 text-center text-[#2b140f]"
      >
        <ScrollReveal>
          <div className="mx-auto w-36 sm:w-44 overflow-hidden rounded-full border-2 border-[#c9a24a]/60 bg-[#fbf3e2] p-1.5 shadow-md">
            <img
              src={ganeshaImg}
              alt="Lord Ganesha blessing"
              className="h-full w-full rounded-full object-cover mix-blend-multiply"
            />
          </div>

          <p className="font-indic mt-5 text-base font-semibold tracking-wide text-[#7e1416]">
            {hero.blessingSanskrit}
          </p>

          <p className="mx-auto mt-4 max-w-md font-serif-lyric text-base italic leading-relaxed text-[#2b140f]/85">
            {families.grandparentsLine}
          </p>

          <KolamDivider />

          <p className="font-display text-sm tracking-[0.26em] text-[#7e1416] uppercase">
            To Celebrate the Aikyam of
          </p>

          <h3 className="font-display mt-2 text-3xl sm:text-4xl tracking-[0.1em] text-[#8b1e20]">
            {couple.groom.toUpperCase()} <span className="font-script text-3xl text-[#9c7a2e] lowercase">and</span> {couple.bride.toUpperCase()}
          </h3>

          <div className="mt-7 grid gap-6 sm:grid-cols-2 text-sm">
            <div>
              <p className="font-display text-[11px] tracking-[0.16em] text-[#8b1e20] uppercase">
                S/o
              </p>
              <p className="mt-1 font-semibold text-[#2b140f]">{families.groomParents}</p>
              <p className="mt-0.5 text-xs text-[#2b140f]/75">{families.groomSiblings}</p>
            </div>
            <div>
              <p className="font-display text-[11px] tracking-[0.16em] text-[#8b1e20] uppercase">
                D/o
              </p>
              <p className="mt-1 font-semibold text-[#2b140f]">{families.brideParents}</p>
              <p className="mt-0.5 text-xs text-[#2b140f]/75">{families.brideSiblings}</p>
            </div>
          </div>
        </ScrollReveal>
      </KalamkariSlideFrame>
    </>
  );
};
