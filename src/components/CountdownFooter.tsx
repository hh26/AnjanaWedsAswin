import React from 'react';
import sathyabamaKrishnaImg from '../assets/custom/sathyabama-krishna.webp';
import { WEDDING_DATA } from '../data/wedding';
import { KalamkariSlideFrame } from './KalamkariSlideFrame';
import { KorvaiBorder } from './Motifs';

export const CountdownFooter: React.FC = () => {
  return (
    <>
      <KorvaiBorder topColor="#042244" bottomColor="#042244" />
      <KalamkariSlideFrame
        bgColor="#042244"
        className="pt-12 text-center text-[#fbf3e2]"
      >
        <footer>
          <div className="px-8 sm:px-10">
            <p className="mx-auto max-w-sm font-serif-lyric text-lg italic text-[#fbf3e2]/95">
              {WEDDING_DATA.footer.closingMessage}
            </p>

            <p className="font-display mt-5 text-2xl sm:text-3xl tracking-[0.08em] text-[#ebd38a]">
              {WEDDING_DATA.couple.bride} &amp; {WEDDING_DATA.couple.groom}
            </p>
            <p className="font-display mt-1.5 text-xs tracking-[0.16em] text-[#ebd38a]/85">
              {WEDDING_DATA.couple.hashtag} · {WEDDING_DATA.couple.year}
            </p>
          </div>

          <div className="mt-8 w-full">
            <img
              src={sathyabamaKrishnaImg}
              alt="Sathyabama and Krishna blessing the wedding"
              className="block w-full h-auto object-cover object-bottom brightness-[0.9] contrast-[1.03]"
              loading="lazy"
            />
          </div>
        </footer>
      </KalamkariSlideFrame>
    </>
  );
};
