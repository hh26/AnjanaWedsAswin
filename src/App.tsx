import { useEffect, useState } from 'react';
import { motion, useReducedMotion, useScroll, useSpring } from 'motion/react';
import silkBackdropImg from './assets/artworks/silk-backdrop.jpg';
import { CeremonyChapter } from './components/CeremonyChapter';
import { CountdownFooter } from './components/CountdownFooter';
import { MeetTheCouple } from './components/MeetTheCouple';
import { KorvaiBorder } from './components/Motifs';
import { MusicToggle } from './components/MusicToggle';
import { ParallaxHero } from './components/ParallaxHero';
import { SaveTheDateAndInvite } from './components/SaveTheDateAndInvite';
import { TempleDoorGate } from './components/TempleDoorGate';
import { ThingsAndTravel } from './components/ThingsAndTravel';
import { WEDDING_DATA } from './data/wedding';

export function App() {
  const [doorOpened, setDoorOpened] = useState(false);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual';
    }
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, []);

  useEffect(() => {
    document.body.style.overflow = doorOpened ? '' : 'hidden';
    return () => {
      document.body.style.overflow = '';
    };
  }, [doorOpened]);
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 24,
    restDelta: 0.001,
  });

  return (
    <div className="relative min-h-screen w-full bg-[#5a0f10]">
      {/* Full-bleed Kanjeevaram / Mysore Silk Backdrop on Desktop */}
      <div
        className="pointer-events-none fixed inset-0 z-0 opacity-75"
        style={{
          backgroundImage: `url(${silkBackdropImg})`,
          backgroundSize: '420px auto',
          backgroundRepeat: 'repeat',
        }}
        aria-hidden="true"
      />
      <div
        className="pointer-events-none fixed inset-0 z-0 bg-gradient-to-b from-black/25 via-transparent to-black/40"
        aria-hidden="true"
      />

      {/* Interactive Carved Temple Doors Gate */}
      <TempleDoorGate
        bride={WEDDING_DATA.couple.bride}
        groom={WEDDING_DATA.couple.groom}
        onOpen={() => setDoorOpened(true)}
      />

      {/* Floating Serene Music Toggle */}
      <MusicToggle autoStartSignal={doorOpened} />

      {/* Centered Vertical Invitation Scroll Column */}
      <main className="relative z-10 mx-auto min-h-screen w-full max-w-[540px] border-x border-[#c9a24a]/40 bg-[#fbf3e2] shadow-[0_0_65px_rgba(0,0,0,0.65)]">
        {/* Gold Zari Scroll-Progress Thread (sticky top bar + left zari thread, visible on all screens) */}
        {!reduceMotion && (
          <div className="sticky top-0 z-30 h-0 w-full pointer-events-none" aria-hidden="true">
            <motion.div
              style={{ scaleX: smoothProgress, originX: 0 }}
              className="h-1 w-full bg-gradient-to-r from-[#c9a24a] via-[#fde68a] to-[#c9a24a] shadow-[0_0_10px_rgba(235,211,138,0.85)]"
            />
            <motion.div
              style={{ scaleY: smoothProgress, originY: 0 }}
              className="absolute top-0 left-0 h-screen w-[3px] bg-gradient-to-b from-[#fde68a] via-[#c9a24a] to-[#fde68a] shadow-[0_0_8px_rgba(235,211,138,0.7)]"
            />
          </div>
        )}

        <ParallaxHero
          dateLine={WEDDING_DATA.hero.dateLine}
          bride={WEDDING_DATA.couple.bride}
          groom={WEDDING_DATA.couple.groom}
          cityLine={WEDDING_DATA.hero.cityLine}
        />

        <SaveTheDateAndInvite />

        {/* 5 Ceremony Chapters: Vritham, Nichiyadartham, Jaanavasam, Muhurtham, Reception */}
        {WEDDING_DATA.ceremonies.map((event, idx) => {
          const prevColor =
            idx === 0 ? '#fbf3e2' : WEDDING_DATA.ceremonies[idx - 1].themeBg;
          return (
            <div key={event.id}>
              <KorvaiBorder topColor={prevColor} bottomColor={event.themeBg} />
              <CeremonyChapter event={event} isFirst={idx === 0} />
            </div>
          );
        })}

        <MeetTheCouple />
        <ThingsAndTravel />
        <CountdownFooter />
      </main>
    </div>
  );
}

export default App;
