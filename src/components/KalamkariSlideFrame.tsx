import React from 'react';
import blueBgImg from '../assets/custom/blue-bg.jpg';
import blueTextureImg from '../assets/custom/blue-texture.jpg';
import border2Img from '../assets/custom/border-2.webp';

interface KalamkariSlideFrameProps {
  children: React.ReactNode;
  bgColor?: string;
  accentColor?: string;
  secondaryColor?: string;
  showBells?: boolean;
  className?: string;
}

/**
 * Page slide frame using cropped blue-bg.jpg + plaster texture overlay (blue-texture.jpg)
 * and border-2.png along the perimeter (used on all pages after the first hero page).
 */
export const KalamkariSlideFrame: React.FC<KalamkariSlideFrameProps> = ({
  children,
  bgColor = '#042244',
  className = '',
}) => {
  return (
    <div
      className={`relative overflow-hidden ${className}`}
      style={{ backgroundColor: bgColor }}
    >
      {/* Clean royal blue bokeh background (border lines cropped out) */}
      <div
        className="pointer-events-none absolute inset-0 opacity-80"
        style={{
          backgroundImage: `url(${blueBgImg})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
        aria-hidden="true"
      />

      {/* Tactile plaster/paper texture over the blue background */}
      <div
        className="pointer-events-none absolute inset-0 opacity-30 mix-blend-soft-light"
        style={{
          backgroundImage: `url(${blueTextureImg})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
        aria-hidden="true"
      />

      {/* Left & Right border-2.png vertical strips */}
      <div
        className="pointer-events-none absolute inset-y-0 left-0 z-20 w-2.5 sm:w-3 overflow-hidden"
        aria-hidden="true"
      >
        <div
          className="h-full w-full"
          style={{
            backgroundImage: `url(${border2Img})`,
            backgroundSize: 'auto 24px',
            backgroundRepeat: 'repeat-y',
          }}
        />
      </div>
      <div
        className="pointer-events-none absolute inset-y-0 right-0 z-20 w-2.5 sm:w-3 overflow-hidden"
        aria-hidden="true"
      >
        <div
          className="h-full w-full"
          style={{
            backgroundImage: `url(${border2Img})`,
            backgroundSize: 'auto 24px',
            backgroundRepeat: 'repeat-y',
          }}
        />
      </div>

      {/* Slide Content */}
      <div className="relative z-10">{children}</div>
    </div>
  );
};
