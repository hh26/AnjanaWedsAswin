import React from 'react';
import footerTempleImg from '../assets/artworks/footer-temple-night.jpg';
import { WEDDING_DATA } from '../data/wedding';
import { AmbientParticles } from './AmbientParticles';
import { KorvaiBorder } from './Motifs';
import { ScrollReveal } from './ScrollReveal';

export const CountdownFooter: React.FC = () => {
  return (
    <>
      <KorvaiBorder topColor="#fbf3e2" bottomColor="#02113e" />
      <footer className="relative overflow-hidden bg-gradient-to-b from-[#02113e] via-[#0e1a44] to-[#1a2552] pt-14 text-center text-[#fbf3e2]">
        <AmbientParticles kind="lanterns" />

        <div className="relative z-10 px-6">
          <ScrollReveal>
            <p className="font-indic text-xs tracking-[0.2em] text-[#ebd38a] uppercase">
              ॐ शुभमस्तु
            </p>
            <p className="mx-auto mt-3 max-w-sm font-serif-lyric text-lg italic text-[#fbf3e2]/90">
              {WEDDING_DATA.footer.closingMessage}
            </p>

            <p className="font-script mt-5 text-4xl text-[#ebd38a]">
              {WEDDING_DATA.couple.groom} &amp; {WEDDING_DATA.couple.bride}
            </p>
            <p className="font-display mt-1 text-xs tracking-[0.2em] text-[#ebd38a]/85">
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
