import React, { useEffect, useRef } from "react";
import logo from "../../assets/Natara_Full_Logo.png";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export type HeroScrubProps = {
  frameCount: number;
  frameUrl: (index: number) => string;
  titleTop: string;
  titleBottom: string;
  bgClassName?: string;
};

const HeroScrub: React.FC<HeroScrubProps> = ({
  frameCount,
  frameUrl,
  titleTop,
  titleBottom,
  bgClassName = "bg-[#faf8f4]",
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const imagesRef = useRef<HTMLImageElement[]>([]);

  // Preload images
  useEffect(() => {
    const imgs: HTMLImageElement[] = [];
    for (let i = 0; i < frameCount; i++) {
      const img = new Image();
      img.src = frameUrl(i);
      imgs.push(img);
    }
    imagesRef.current = imgs;
    // Set first frame as background initially
    if (imgs[0] && containerRef.current) {
      containerRef.current.style.backgroundImage = `url(${imgs[0].src})`;
    }
  }, [frameCount, frameUrl]);

  // Scroll‑based frame scrub
  useEffect(() => {
    if (!containerRef.current) return;
    const ctx = gsap.context(() => {
      const animObj = { frame: 0 };
      gsap.to(animObj, {
        frame: frameCount - 1,
        ease: "none",
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
        onUpdate: () => {
          const index = Math.round(animObj.frame);
          const img = imagesRef.current[index];
          if (img && containerRef.current) {
            containerRef.current.style.backgroundImage = `url(${img.src})`;
          }
        },
      });
    }, containerRef);
    return () => ctx.revert();
  }, [frameCount, frameUrl]);

  // Ensure container has a fallback background color and appropriate z-index
  const containerStyle = {
    backgroundColor: '#faf8f4', // light cream fallback
    backgroundImage: `url(${logo})`,
    backgroundSize: 'cover',
    backgroundPosition: 'center',
    zIndex: 10,
  };

  return (
    <section
      ref={containerRef}
      className={`relative z-20 flex flex-col items-center justify-center w-full h-[70vh] ${bgClassName} bg-cover bg-center transition-all duration-300`}
      style={containerStyle}
    >
      <h1 className="text-4xl md:text-6xl font-bold text-[#7a1f3d] mb-2" style={{ fontFamily: "'Cormorant Garamond', Georgia, serif" }}>
        {titleTop}
      </h1>
      <h2 className="text-2xl md:text-4xl font-light text-[#6b6358]" style={{ fontFamily: "'Poppins', sans-serif" }}>
        {titleBottom}
      </h2>
    </section>
  );
};

export default HeroScrub;
