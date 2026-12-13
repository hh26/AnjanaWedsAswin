import React from 'react';
import { Car, MapPin, Plane, Sun, Train } from 'lucide-react';
import weddingLocationImg from '../assets/custom/wedding-location.webp';
import { WEDDING_DATA } from '../data/wedding';
import type { InfoTile } from '../data/wedding';
import { buildMapsUrl, buildRouteUrl } from '../utils/links';
import { KalamkariSlideFrame } from './KalamkariSlideFrame';
import { KolamDivider } from './Motifs';
import { ScrollReveal } from './ScrollReveal';

const ICON_MAP: Record<InfoTile['icon'], React.ReactNode> = {
  hash: <Sun className="h-4 w-4 text-[#ebd38a]" />,
  sun: <Sun className="h-4 w-4 text-[#ebd38a]" />,
  shirt: <Sun className="h-4 w-4 text-[#ebd38a]" />,
  car: <Car className="h-4 w-4 text-[#ebd38a]" />,
  utensils: <Sun className="h-4 w-4 text-[#ebd38a]" />,
  sparkles: <Sun className="h-4 w-4 text-[#ebd38a]" />,
};

function getTravelIcon(category: string) {
  if (category.includes('AIRPORT')) return <Plane className="h-4 w-4 text-[#ebd38a]" />;
  return <Train className="h-4 w-4 text-[#ebd38a]" />;
}

export const ThingsAndTravel: React.FC = () => {
  const { venue } = WEDDING_DATA;

  return (
    <KalamkariSlideFrame
      bgColor="#042244"
      accentColor="#ebd38a"
      secondaryColor="#c9a24a"
      className="px-7 sm:px-9 py-16 text-[#fbf3e2]"
    >
      {/* Wedding Location Showcase */}
      <ScrollReveal>
        <h2 id="location" className="scroll-mt-8 font-display pt-4 text-center text-2xl sm:text-3xl tracking-[0.14em] text-[#fbf3e2]">
          Wedding Location
        </h2>
        <p className="mt-1 text-center font-serif-lyric text-lg font-semibold text-[#ebd38a]">
          {venue.name}
        </p>
        <p className="mx-auto mt-1 max-w-sm text-center text-xs leading-relaxed text-[#fbf3e2]/90">
          {venue.address}
        </p>

        {/* Centered Uploaded Wedding Location Illustration */}
        <div className="mt-6 flex justify-center">
          <img
            src={weddingLocationImg}
            alt="Ananda Thirumana Maligai and Chrompet Railway Station"
            className="w-full max-w-sm h-auto object-contain brightness-[0.86] contrast-[1.04] drop-shadow-[0_10px_22px_rgba(0,0,0,0.45)]"
            loading="lazy"
          />
        </div>

        <div className="mt-5 text-center">
          <a
            href={buildMapsUrl(venue.mapsQuery)}
            target="_blank"
            rel="noreferrer"
            className="btn-temple inline-flex min-h-[42px] items-center gap-1.5 rounded-full border border-[#ebd38a]/80 bg-gradient-to-r from-[#d4af53] to-[#ebd38a] px-5 py-2.5 text-xs font-semibold tracking-wider text-[#042244] uppercase shadow-sm"
          >
            <MapPin className="h-3.5 w-3.5" />
            Open Venue in Google Maps
          </a>
        </div>
      </ScrollReveal>

      <KolamDivider color="#ebd38a" />

      {/* Things to Know (Bullock cart removed, text aligned) */}
      <ScrollReveal>
        <h2 className="font-display text-center text-2xl sm:text-3xl tracking-[0.14em] text-[#fbf3e2]">
          Things to Know
        </h2>
      </ScrollReveal>

      {/* 2x2 Royal Sapphire Info Tiles */}
      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        {WEDDING_DATA.thingsToKnow.map((tile, idx) => (
          <ScrollReveal key={tile.label} delay={idx * 0.06}>
            <div className="h-full rounded-xl border border-[#ebd38a]/55 bg-[#072b54]/80 p-4 text-left text-[#fbf3e2] shadow-sm backdrop-blur-[2px]">
              <div className="flex items-center gap-2">
                {ICON_MAP[tile.icon]}
                <span className="font-display text-[11px] tracking-[0.18em] text-[#ebd38a] uppercase">
                  {tile.label}
                </span>
              </div>
              <p className="mt-2 font-serif-lyric text-base sm:text-lg font-semibold leading-snug break-words text-[#fbf3e2]">
                {tile.value}
              </p>
              <p className="mt-1 text-xs leading-relaxed text-[#fbf3e2]/85">
                {tile.detail}
              </p>
            </div>
          </ScrollReveal>
        ))}
      </div>

      <KolamDivider color="#ebd38a" />

      {/* Travel Guide */}
      <ScrollReveal>
        <h2 id="travel" className="scroll-mt-8 font-display text-center text-2xl sm:text-3xl tracking-[0.14em] text-[#fbf3e2]">
          Travel Guide
        </h2>
        <p className="mt-1 text-center font-serif-lyric text-base italic text-[#fbf3e2]/90">
          For our guests travelling from Bengaluru and beyond
        </p>
      </ScrollReveal>

      <div className="mt-6 space-y-3.5">
        {WEDDING_DATA.travelGuide.map((item, idx) => (
          <ScrollReveal key={item.title} delay={idx * 0.05}>
            <div className="rounded-xl border border-[#ebd38a]/55 bg-[#072b54]/80 p-4 shadow-sm backdrop-blur-[2px]">
              <div className="flex flex-wrap items-center gap-1.5">
                {getTravelIcon(item.category)}
                <span className="font-display text-[11px] tracking-[0.16em] text-[#ebd38a] uppercase">
                  {item.category}
                </span>
                <span className="text-xs text-[#ebd38a]/80">· {item.distance}</span>
              </div>
              <h3 className="mt-1 font-serif-lyric text-lg font-semibold text-[#fbf3e2]">
                {item.title}
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-[#fbf3e2]/85">
                {item.details}
              </p>
              {item.mapsQuery && (
                <div className="mt-3 flex justify-end border-t border-[#ebd38a]/25 pt-2.5">
                  <a
                    href={buildRouteUrl(item.mapsQuery, venue.mapsQuery)}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`Route from ${item.title} to ${venue.name}`}
                    className="btn-temple inline-flex min-h-[40px] items-center gap-1.5 rounded-full border border-[#ebd38a]/80 bg-gradient-to-r from-[#d4af53] to-[#ebd38a] px-4 py-2 text-xs font-semibold tracking-wider text-[#042244] uppercase"
                  >
                    <MapPin className="h-3.5 w-3.5" />
                    Route
                  </a>
                </div>
              )}
            </div>
          </ScrollReveal>
        ))}
      </div>
    </KalamkariSlideFrame>
  );
};
