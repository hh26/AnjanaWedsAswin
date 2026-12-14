import React from 'react';
import handsBreakImg from '../assets/custom/hands-break.webp';
import { WEDDING_DATA } from '../data/wedding';
import { KalamkariSlideFrame } from './KalamkariSlideFrame';
import { KolamDivider, KorvaiBorder } from './Motifs';
import { ScrollReveal } from './ScrollReveal';

export const SaveTheDateAndInvite: React.FC = () => {
  const { families, couple } = WEDDING_DATA;

  return (
    <>
      {/* Horizontal Hands & Formal Family Invite */}
      <KorvaiBorder topColor="#c46d34" bottomColor="#042244" />
      <KalamkariSlideFrame
        bgColor="#042244"
        accentColor="#ebd38a"
        secondaryColor="#c9a24a"
        showBells={false}
        className="px-8 sm:px-10 py-14 text-center text-[#fbf3e2]"
      >
        <ScrollReveal>
          {/* Horizontal hands artwork extended edge-to-edge */}
          <div className="-mx-8 sm:-mx-10 flex h-44 sm:h-52 items-center justify-center overflow-hidden">
            <img
              src={handsBreakImg}
              alt="Sacred union of Lakshmi Krishna and Aswin hands"
              className="h-[540px] sm:h-[600px] w-auto object-contain -rotate-90 drop-shadow-[0_8px_18px_rgba(0,0,0,0.4)]"
              loading="lazy"
            />
          </div>

          <p className="mx-auto mt-3 max-w-md font-serif-lyric text-base italic leading-relaxed text-[#fbf3e2]/90">
            {families.grandparentsLine}
          </p>

          <KolamDivider color="#ebd38a" />

          <p className="font-display text-xs sm:text-sm tracking-[0.26em] text-[#ebd38a] uppercase">
            To Celebrate the Aikyam of
          </p>

          <h3 className="font-display mt-3 flex flex-col items-center text-2xl sm:text-3xl tracking-[0.12em] text-[#fbf3e2]">
            <span>{couple.bride.toUpperCase()}</span>
            <span className="font-script my-0.5 text-2xl sm:text-3xl text-[#ebd38a]">&amp;</span>
            <span>{couple.groom.toUpperCase()}</span>
          </h3>

          <div className="mt-8 grid grid-cols-2 gap-4 sm:gap-6 text-xs sm:text-sm">
            <div>
              <p className="font-display text-[11px] tracking-[0.18em] text-[#ebd38a] uppercase">
                D/o
              </p>
              <p className="mt-1.5 font-semibold leading-relaxed text-[#fbf3e2]">
                {families.brideFather}
                <br />
                {families.brideMother}
              </p>
              <p className="mt-1 text-xs text-[#fbf3e2]/80">{families.brideSister}</p>
            </div>
            <div>
              <p className="font-display text-[11px] tracking-[0.18em] text-[#ebd38a] uppercase">
                S/o
              </p>
              <p className="mt-1.5 font-semibold leading-relaxed text-[#fbf3e2]">
                {families.groomFather}
                <br />
                {families.groomMother}
              </p>
              <p className="mt-1 text-xs text-[#fbf3e2]/80">{families.groomSister}</p>
            </div>
          </div>
        </ScrollReveal>
      </KalamkariSlideFrame>
    </>
  );
};
