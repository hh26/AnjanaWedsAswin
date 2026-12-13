import React from 'react';
import { Car, Hash, MapPin, Plane, Shirt, Sun, Train } from 'lucide-react';
import bullockCartImg from '../assets/artworks/bullock-cart.jpg';
import { WEDDING_DATA } from '../data/wedding';
import type { InfoTile } from '../data/wedding';
import { buildMapsUrl } from '../utils/links';
import { KolamDivider } from './Motifs';
import { ScrollReveal } from './ScrollReveal';

const ICON_MAP: Record<InfoTile['icon'], React.ReactNode> = {
  hash: <Hash className="h-4 w-4 text-[#ebd38a]" />,
  sun: <Sun className="h-4 w-4 text-[#ebd38a]" />,
  shirt: <Shirt className="h-4 w-4 text-[#ebd38a]" />,
  car: <Car className="h-4 w-4 text-[#ebd38a]" />,
  utensils: <Sun className="h-4 w-4 text-[#ebd38a]" />,
  sparkles: <Sun className="h-4 w-4 text-[#ebd38a]" />,
};

function getTravelIcon(category: string) {
  if (category.includes('AIRPORT')) return <Plane className="h-4 w-4 text-[#7e1416]" />;
  return <Train className="h-4 w-4 text-[#7e1416]" />;
}

export const ThingsAndTravel: React.FC = () => {
  return (
    <section className="parchment-bg px-6 py-14 text-[#2b140f]">
      {/* Decorated Bullock Cart Illustration */}
      <ScrollReveal>
        <div className="mx-auto w-56 sm:w-64 overflow-hidden rounded-2xl border border-[#c9a24a]/45 bg-[#fbf3e2] p-1 shadow-sm">
          <img
            src={bullockCartImg}
            alt="Traditional South Indian decorated bullock cart"
            className="w-full rounded-xl object-cover"
            loading="lazy"
          />
        </div>

        <h2 className="font-display mt-6 text-center text-2xl sm:text-3xl tracking-[0.14em] text-[#7e1416]">
          Things to Know
        </h2>
      </ScrollReveal>

      {/* 2x2 Emerald Info Tiles */}
      <div className="mt-7 grid gap-4 sm:grid-cols-2">
        {WEDDING_DATA.thingsToKnow.map((tile, idx) => (
          <ScrollReveal key={tile.label} delay={idx * 0.06}>
            <div className="h-full rounded-xl border border-[#c9a24a]/60 bg-[#0e4a3e] p-4 text-[#fbf3e2] shadow-md">
              <div className="flex items-center gap-2">
                {ICON_MAP[tile.icon]}
                <span className="font-display text-[11px] tracking-[0.18em] text-[#ebd38a] uppercase">
                  {tile.label}
                </span>
              </div>
              <p className="mt-2 font-serif-lyric text-lg font-semibold text-[#fbf3e2]">
                {tile.value}
              </p>
              <p className="mt-1 text-xs leading-relaxed text-[#fbf3e2]/80">
                {tile.detail}
              </p>
            </div>
          </ScrollReveal>
        ))}
      </div>

      <KolamDivider />

      {/* Travel Guide */}
      <ScrollReveal>
        <p className="font-indic text-center text-xs tracking-[0.2em] text-[#7e1416]/85 uppercase">
          ಪ್ರಯಾಣ ಮಾರ್ಗದರ್ಶಿ
        </p>
        <h2 className="font-display mt-1 text-center text-2xl sm:text-3xl tracking-[0.14em] text-[#7e1416]">
          Travel Guide
        </h2>
        <p className="mt-1 text-center font-serif-lyric text-base italic text-[#2b140f]/80">
          For our guests travelling from Bengaluru and beyond
        </p>
      </ScrollReveal>

      <div className="mt-6 space-y-3.5">
        {WEDDING_DATA.travelGuide.map((item, idx) => (
          <ScrollReveal key={item.title} delay={idx * 0.05}>
            <div className="rounded-xl border border-[#c9a24a]/55 bg-[#fbf3e2]/90 p-4 shadow-sm">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <div className="flex items-center gap-1.5">
                    {getTravelIcon(item.category)}
                    <span className="font-display text-[11px] tracking-[0.16em] text-[#7e1416] uppercase">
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
                    className="btn-temple shrink-0 inline-flex items-center gap-1 rounded-full border border-[#7e1416]/40 bg-[#7e1416] px-3 py-1.5 text-[11px] font-medium text-[#ebd38a]"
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
    </section>
  );
};
