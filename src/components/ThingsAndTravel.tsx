import React from 'react';
import { Car, Hash, MapPin, Plane, Shirt, Sun, Train } from 'lucide-react';
import bullockCartImg from '../assets/artworks/bullock-cart.jpg';
import chrompetImg from '../assets/custom/chrompet.png';
import venueMaligaiImg from '../assets/custom/venue-maligai.png';
import { WEDDING_DATA } from '../data/wedding';
import type { InfoTile } from '../data/wedding';
import { buildMapsUrl } from '../utils/links';
import { KalamkariSlideFrame } from './KalamkariSlideFrame';
import { KolamDivider } from './Motifs';
import { ScrollReveal } from './ScrollReveal';

const ICON_MAP: Record<InfoTile['icon'], React.ReactNode> = {
  hash: <Hash className="h-4 w-4 text-[#8b1e20]" />,
  sun: <Sun className="h-4 w-4 text-[#8b1e20]" />,
  shirt: <Shirt className="h-4 w-4 text-[#8b1e20]" />,
  car: <Car className="h-4 w-4 text-[#8b1e20]" />,
  utensils: <Sun className="h-4 w-4 text-[#8b1e20]" />,
  sparkles: <Sun className="h-4 w-4 text-[#8b1e20]" />,
};

function getTravelIcon(category: string) {
  if (category.includes('AIRPORT')) return <Plane className="h-4 w-4 text-[#7e1416]" />;
  return <Train className="h-4 w-4 text-[#7e1416]" />;
}

export const ThingsAndTravel: React.FC = () => {
  const { venue } = WEDDING_DATA;

  return (
    <KalamkariSlideFrame
      bgColor="#fbf3e2"
      accentColor="#8b1e20"
      secondaryColor="#9c7a2e"
      className="px-6 py-16 text-[#2b140f]"
    >
      {/* Wedding Location Showcase (Ananda Thirumana Maligai + Chrompet Station) */}
      <ScrollReveal>
        <p className="font-display pt-4 text-center text-xs tracking-[0.2em] text-[#8b1e20] uppercase">
          Venue &amp; Directions
        </p>
        <h2 className="font-display mt-1 text-center text-2xl sm:text-3xl tracking-[0.14em] text-[#5a0f10]">
          Wedding Location
        </h2>
        <p className="mt-1 text-center font-serif-lyric text-lg font-semibold text-[#8b1e20]">
          {venue.name}
        </p>
        <p className="mx-auto mt-1 max-w-sm text-center text-xs leading-relaxed text-[#2b140f]/80">
          {venue.address}
        </p>

        {/* Paired Venue + Chrompet Train Illustration (no box) */}
        <div className="mt-6 grid grid-cols-2 gap-3 items-end mix-blend-multiply">
          <img
            src={venueMaligaiImg}
            alt="Ananda Thirumana Maligai wedding hall"
            className="w-full h-36 sm:h-44 object-contain"
            loading="lazy"
          />
          <img
            src={chrompetImg}
            alt="Chrompet Railway Station and Chennai suburban train"
            className="w-full h-36 sm:h-44 object-contain"
            loading="lazy"
          />
        </div>

        <div className="mt-4 text-center">
          <a
            href={buildMapsUrl(venue.mapsQuery)}
            target="_blank"
            rel="noreferrer"
            className="btn-temple inline-flex items-center gap-1.5 rounded-full bg-[#8b1e20] px-5 py-2 text-xs font-semibold tracking-wider text-[#fbf3e2] uppercase shadow-sm"
          >
            <MapPin className="h-3.5 w-3.5" />
            Open Venue in Google Maps
          </a>
        </div>
      </ScrollReveal>

      <KolamDivider />

      {/* Decorated Bullock Cart & Things to Know */}
      <ScrollReveal>
        <div className="mx-auto w-52 sm:w-60 overflow-hidden rounded-2xl border border-[#c9a24a]/50 bg-[#fbf3e2] p-1 shadow-sm">
          <img
            src={bullockCartImg}
            alt="Traditional South Indian decorated bullock cart"
            className="w-full rounded-xl object-cover mix-blend-multiply"
            loading="lazy"
          />
        </div>

        <h2 className="font-display mt-5 text-center text-2xl sm:text-3xl tracking-[0.14em] text-[#5a0f10]">
          Things to Know
        </h2>
      </ScrollReveal>

      {/* 2x2 Parchment Info Tiles */}
      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        {WEDDING_DATA.thingsToKnow.map((tile, idx) => (
          <ScrollReveal key={tile.label} delay={idx * 0.06}>
            <div className="h-full rounded-xl border border-[#c9a24a]/65 bg-[#f6ead4]/90 p-4 text-[#2b140f] shadow-sm">
              <div className="flex items-center gap-2">
                {ICON_MAP[tile.icon]}
                <span className="font-display text-[11px] tracking-[0.18em] text-[#8b1e20] uppercase">
                  {tile.label}
                </span>
              </div>
              <p className="mt-2 font-serif-lyric text-lg font-semibold text-[#2b140f]">
                {tile.value}
              </p>
              <p className="mt-1 text-xs leading-relaxed text-[#2b140f]/80">
                {tile.detail}
              </p>
            </div>
          </ScrollReveal>
        ))}
      </div>

      <KolamDivider />

      {/* Travel Guide */}
      <ScrollReveal>
        <h2 className="font-display text-center text-2xl sm:text-3xl tracking-[0.14em] text-[#5a0f10]">
          Travel Guide
        </h2>
        <p className="mt-1 text-center font-serif-lyric text-base italic text-[#2b140f]/80">
          For our guests travelling from Bengaluru and beyond
        </p>
      </ScrollReveal>

      <div className="mt-6 space-y-3.5">
        {WEDDING_DATA.travelGuide.map((item, idx) => (
          <ScrollReveal key={item.title} delay={idx * 0.05}>
            <div className="rounded-xl border border-[#c9a24a]/60 bg-[#fbf3e2]/95 p-4 shadow-sm">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <div className="flex items-center gap-1.5">
                    {getTravelIcon(item.category)}
                    <span className="font-display text-[11px] tracking-[0.16em] text-[#8b1e20] uppercase">
                      {item.category}
                    </span>
                    <span className="text-xs text-[#9c7a2e]">· {item.distance}</span>
                  </div>
                  <h3 className="mt-1 font-serif-lyric text-lg font-semibold text-[#2b140f]">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-[#2b140f]/80">
                    {item.details}
                  </p>
                </div>
                {item.mapsQuery && (
                  <a
                    href={buildMapsUrl(item.mapsQuery)}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`Directions to ${item.title}`}
                    className="btn-temple shrink-0 inline-flex items-center gap-1 rounded-full border border-[#8b1e20]/40 bg-[#8b1e20] px-3 py-1.5 text-[11px] font-medium text-[#fbf3e2]"
                  >
                    <MapPin className="h-3 w-3" />
                    Map
                  </a>
                )}
              </div>
            </div>
          </ScrollReveal>
        ))}
      </div>
    </KalamkariSlideFrame>
  );
};
