import React from 'react';
import { CalendarPlus, MapPin } from 'lucide-react';
import ganeshaImg from '../assets/artworks/ganesha.jpg';
import { WEDDING_DATA } from '../data/wedding';
import { buildCalendarUrl, buildMapsUrl } from '../utils/links';
import { KolamDivider, KorvaiBorder } from './Motifs';
import { ScrollReveal } from './ScrollReveal';

export const SaveTheDateAndInvite: React.FC = () => {
  const { keyDates, hero, families, couple } = WEDDING_DATA;

  return (
    <>
      {/* Save the Date */}
      <KorvaiBorder topColor="#ead6b0" bottomColor="#7e1416" />
      <section className="bg-[#7e1416] px-5 py-12 text-[#fbf3e2]">
        <ScrollReveal>
          <p className="font-indic text-center text-xs tracking-[0.2em] text-[#ebd38a]/85 uppercase">
            ಶುಭ ದಿನ
          </p>
          <h2 className="font-display mt-1 text-center text-3xl tracking-[0.12em] text-[#ebd38a]">
            Save the Date
          </h2>
        </ScrollReveal>

        <div className="mt-7 grid gap-4 sm:grid-cols-2">
          {keyDates.map((item, idx) => (
            <ScrollReveal key={item.label} delay={idx * 0.08}>
              <div className="flex h-full flex-col justify-between rounded-xl border border-[#c9a24a]/65 bg-[#0e4a3e] p-5 shadow-lg">
                <div>
                  <p className="font-display text-[11px] tracking-[0.18em] text-[#ebd38a] uppercase">
                    {item.label}
                  </p>
                  <p className="mt-2 font-serif-lyric text-xl font-semibold text-[#fbf3e2]">
                    {item.date}
                  </p>
                  <p className="text-sm text-[#fbf3e2]/85">{item.time}</p>
                  <p className="mt-2 text-xs text-[#ebd38a]/90">{item.venue}</p>
                </div>

                <div className="mt-4 flex flex-wrap gap-2">
                  <a
                    href={buildMapsUrl(item.mapsQuery)}
                    target="_blank"
                    rel="noreferrer"
                    className="btn-temple inline-flex items-center gap-1.5 rounded-full border border-[#c9a24a]/70 bg-[#08332a] px-3.5 py-1.5 text-xs font-medium text-[#ebd38a]"
                  >
                    <MapPin className="h-3.5 w-3.5" />
                    Directions
                  </a>
                  <a
                    href={buildCalendarUrl({
                      title: `${couple.bride} & ${couple.groom} — ${item.label}`,
                      startIso: item.calendarStartIso,
                      endIso: item.calendarEndIso,
                      location: item.venue,
                      details: `Wedding celebration of ${couple.brideFull} & ${couple.groomFull}`,
                    })}
                    target="_blank"
                    rel="noreferrer"
                    className="btn-temple inline-flex items-center gap-1.5 rounded-full bg-[#c9a24a] px-3.5 py-1.5 text-xs font-semibold text-[#2b140f]"
                  >
                    <CalendarPlus className="h-3.5 w-3.5" />
                    Save
                  </a>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </section>

      {/* Ganesha Blessing & Formal Invite */}
      <KorvaiBorder topColor="#7e1416" bottomColor="#fbf3e2" />
      <section className="parchment-bg px-6 py-12 text-center text-[#2b140f]">
        <ScrollReveal>
          <div className="mx-auto w-36 sm:w-44 overflow-hidden rounded-full border-2 border-[#c9a24a]/50 bg-[#fbf3e2] p-1.5 shadow-md">
            <img
              src={ganeshaImg}
              alt="Lord Ganesha blessing"
              className="h-full w-full rounded-full object-cover"
            />
          </div>

          <p className="font-indic mt-5 text-base font-semibold tracking-wide text-[#7e1416]">
            {hero.blessingSanskrit}
          </p>
          <p className="font-indic mt-1 text-xs text-[#5a0f10]/80">
            {hero.blessingKannada}
          </p>

          <p className="mx-auto mt-5 max-w-md font-serif-lyric text-base italic leading-relaxed text-[#2b140f]/85">
            {families.grandparentsLine}
          </p>

          <KolamDivider />

          <p className="font-display text-sm tracking-[0.26em] text-[#7e1416] uppercase">
            {families.inviteVerb}
          </p>
          <p className="mt-1 font-serif-lyric text-lg text-[#2b140f]/90">
            {families.inviteLine}
          </p>

          <h3 className="font-script mt-3 text-4xl sm:text-5xl text-[#5a0f10]">
            {couple.bride} &amp; {couple.groom}
          </h3>

          <div className="mt-7 grid gap-4 sm:grid-cols-2 text-sm">
            <div className="rounded-lg border border-[#c9a24a]/45 bg-[#fbf3e2]/80 px-4 py-3">
              <p className="font-display text-[11px] tracking-[0.16em] text-[#7e1416] uppercase">
                Bride’s Parents
              </p>
              <p className="mt-1 font-medium text-[#2b140f]">{families.brideParents}</p>
              <p className="text-xs text-[#2b140f]/70">{families.brideOrigin}</p>
            </div>
            <div className="rounded-lg border border-[#c9a24a]/45 bg-[#fbf3e2]/80 px-4 py-3">
              <p className="font-display text-[11px] tracking-[0.16em] text-[#7e1416] uppercase">
                Groom’s Parents
              </p>
              <p className="mt-1 font-medium text-[#2b140f]">{families.groomParents}</p>
              <p className="text-xs text-[#2b140f]/70">{families.groomOrigin}</p>
            </div>
          </div>
        </ScrollReveal>
      </section>
    </>
  );
};
