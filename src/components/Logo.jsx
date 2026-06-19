import React from 'react';

/** Leaf + sparkle logo mark SVG */
export const LeafLogo = ({ className = '', size = 64 }) => (
  <svg
    width={size}
    height={size * 1.2}
    viewBox="0 0 64 78"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    {/* Leaf shape */}
    <path
      d="M32 12 C26 22, 12 28, 8 38 C4 50, 14 62, 32 68 C50 62, 60 50, 56 38 C52 28, 38 22, 32 12Z"
      fill="#7a8b3c"
      opacity="0.9"
    />
    {/* Leaf vein - center */}
    <path
      d="M32 18 L32 60"
      stroke="white"
      strokeWidth="0.8"
      opacity="0.4"
    />
    {/* Leaf veins - left */}
    <path
      d="M18 35 Q25 38, 32 42"
      stroke="white"
      strokeWidth="0.5"
      opacity="0.3"
    />
    <path
      d="M14 45 Q23 47, 32 50"
      stroke="white"
      strokeWidth="0.5"
      opacity="0.3"
    />
    {/* Leaf veins - right */}
    <path
      d="M46 35 Q39 38, 32 42"
      stroke="white"
      strokeWidth="0.5"
      opacity="0.3"
    />
    <path
      d="M50 45 Q41 47, 32 50"
      stroke="white"
      strokeWidth="0.5"
      opacity="0.3"
    />
    {/* Sparkle 1 - top right */}
    <g className="sparkle" style={{ transformOrigin: '48px 8px' }}>
      <path
        d="M48 4 L49 7 L52 8 L49 9 L48 12 L47 9 L44 8 L47 7Z"
        fill="#c9a84c"
      />
    </g>
    {/* Sparkle 2 - top left */}
    <g className="sparkle-delayed" style={{ transformOrigin: '14px 14px' }}>
      <path
        d="M14 11 L14.7 13 L16.5 14 L14.7 15 L14 17 L13.3 15 L11.5 14 L13.3 13Z"
        fill="#c9a84c"
        opacity="0.7"
      />
    </g>
    {/* Sparkle 3 - right */}
    <g className="sparkle-delayed-2" style={{ transformOrigin: '56px 24px' }}>
      <circle cx="56" cy="24" r="1.5" fill="#c9a84c" opacity="0.6" />
    </g>
  </svg>
);

import logoImage from '../assets/Natara_Full_Logo.png';

/** Full brand logo with wordmark */
export const BrandLogo = ({ className = '' }) => (
  <div className={`flex flex-col items-center ${className}`}>
    <img 
      src={logoImage} 
      alt="Natara Ayurveda Logo" 
      className="max-h-32 md:max-h-40 w-auto object-contain drop-shadow-sm" 
    />
  </div>
);

/** Sparkle decorative elements that float near the logo */
export const FloatingSparkles = () => (
  <div className="absolute inset-0 pointer-events-none overflow-hidden" aria-hidden="true">
    {/* Sparkle particles */}
    <svg className="sparkle absolute top-[15%] left-[20%] w-3 h-3 md:w-4 md:h-4" viewBox="0 0 16 16" fill="none">
      <path d="M8 0 L9.5 6.5 L16 8 L9.5 9.5 L8 16 L6.5 9.5 L0 8 L6.5 6.5Z" fill="#c9a84c" opacity="0.4" />
    </svg>
    <svg className="sparkle-delayed absolute top-[10%] right-[25%] w-2.5 h-2.5 md:w-3 md:h-3" viewBox="0 0 16 16" fill="none">
      <path d="M8 0 L9.5 6.5 L16 8 L9.5 9.5 L8 16 L6.5 9.5 L0 8 L6.5 6.5Z" fill="#c9a84c" opacity="0.3" />
    </svg>
    <svg className="sparkle-delayed-2 absolute top-[25%] right-[15%] w-2 h-2" viewBox="0 0 16 16" fill="none">
      <path d="M8 0 L9.5 6.5 L16 8 L9.5 9.5 L8 16 L6.5 9.5 L0 8 L6.5 6.5Z" fill="#c9a84c" opacity="0.25" />
    </svg>
    <svg className="sparkle absolute bottom-[30%] left-[12%] w-2 h-2" viewBox="0 0 16 16" fill="none" style={{ animationDelay: '1.5s' }}>
      <path d="M8 0 L9.5 6.5 L16 8 L9.5 9.5 L8 16 L6.5 9.5 L0 8 L6.5 6.5Z" fill="#7a8b3c" opacity="0.2" />
    </svg>
    <svg className="sparkle-delayed absolute bottom-[20%] right-[18%] w-2.5 h-2.5" viewBox="0 0 16 16" fill="none" style={{ animationDelay: '2.5s' }}>
      <path d="M8 0 L9.5 6.5 L16 8 L9.5 9.5 L8 16 L6.5 9.5 L0 8 L6.5 6.5Z" fill="#7a8b3c" opacity="0.15" />
    </svg>
  </div>
);

export default BrandLogo;
