import React from 'react';
import engagementCoupleImg from '../assets/custom/engagement-couple.jpg';
import { WEDDING_DATA } from '../data/wedding';
import { KalamkariSlideFrame } from './KalamkariSlideFrame';
import { KorvaiBorder } from './Motifs';

export const MeetTheCouple: React.FC = () => {
  return (
    <>
      <KorvaiBorder topColor="#5a0f10" bottomColor="#042244" />
      <KalamkariSlideFrame
        bgColor="#042244"
        className="px-6 py-14 text-center text-[#fbf3e2]"
      >
        <div>
          <h2 className="font-display text-2xl sm:text-3xl tracking-[0.14em] text-[#ebd38a]">
            Meet the Bride &amp; Groom
          </h2>

          <div className="mx-auto mt-7 w-72 sm:w-80 h-60 sm:h-68 overflow-hidden rounded-2xl border-2 border-[#c9a24a]/75 bg-[#042244] p-1.5 shadow-xl">
            <div className="h-full w-full overflow-hidden rounded-xl">
              <img
                src={engagementCoupleImg}
                alt="Lakshmi Krishna and Aswin"
                className="h-full w-full object-cover object-[50%_58%] scale-[1.18]"
                loading="lazy"
              />
            </div>
          </div>

          <p className="font-display mt-6 text-2xl sm:text-3xl tracking-[0.08em] text-[#ebd38a]">
            {WEDDING_DATA.couple.brideFull} &amp; {WEDDING_DATA.couple.groomFull}
          </p>
          <div className="mx-auto mt-3 max-w-md space-y-3 font-serif-lyric text-base italic leading-relaxed text-[#fbf3e2]/90">
            {WEDDING_DATA.couple.storyNote.split('\n\n').map((para, idx) => (
              <p key={idx}>{para}</p>
            ))}
          </div>
        </div>
      </KalamkariSlideFrame>
      <KorvaiBorder topColor="#5a0f10" bottomColor="#042244" />
    </>
  );
};
