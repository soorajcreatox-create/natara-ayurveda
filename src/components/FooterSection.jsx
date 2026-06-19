import React, { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { cn } from "../lib/utils";

// Register ScrollTrigger safely for React
if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

// -------------------------------------------------------------------------
// 1. THEME-ADAPTIVE INLINE STYLES (Adapted for Natara Ayurveda)
// -------------------------------------------------------------------------
const STYLES = `
.cinematic-footer-wrapper {
  font-family: 'Poppins', sans-serif;
  -webkit-font-smoothing: antialiased;
  
  /* Dynamic Variables adapted to Natara Ayurveda Light Theme */
  --pill-bg-1: rgba(255, 255, 255, 0.7);
  --pill-bg-2: rgba(255, 255, 255, 0.5);
  --pill-shadow: rgba(0, 0, 0, 0.04);
  --pill-highlight: rgba(255, 255, 255, 0.8);
  --pill-inset-shadow: rgba(0, 0, 0, 0.02);
  --pill-border: rgba(122, 31, 61, 0.15); /* Soft maroon */
  
  --pill-bg-1-hover: rgba(255, 255, 255, 0.95);
  --pill-bg-2-hover: rgba(255, 255, 255, 0.85);
  --pill-border-hover: rgba(122, 31, 61, 0.3);
  --pill-shadow-hover: rgba(122, 31, 61, 0.15);
  --pill-highlight-hover: rgba(255, 255, 255, 1);
}

@keyframes footer-breathe {
  0% { transform: translate(-50%, -50%) scale(1); opacity: 0.4; }
  100% { transform: translate(-50%, -50%) scale(1.1); opacity: 0.7; }
}

@keyframes footer-scroll-marquee {
  from { transform: translateX(0); }
  to { transform: translateX(-50%); }
}

@keyframes footer-heartbeat {
  0%, 100% { transform: scale(1); filter: drop-shadow(0 0 5px rgba(122, 31, 61, 0.4)); }
  15%, 45% { transform: scale(1.2); filter: drop-shadow(0 0 10px rgba(122, 31, 61, 0.8)); }
  30% { transform: scale(1); }
}

.animate-footer-breathe {
  animation: footer-breathe 8s ease-in-out infinite alternate;
}

.animate-footer-scroll-marquee {
  animation: footer-scroll-marquee 40s linear infinite;
}

.animate-footer-heartbeat {
  animation: footer-heartbeat 2s cubic-bezier(0.25, 1, 0.5, 1) infinite;
}

/* Theme-adaptive Grid Background - Light Gold/Maroon mix */
.footer-bg-grid {
  background-size: 60px 60px;
  background-image: 
    linear-gradient(to right, rgba(201, 168, 76, 0.1) 1px, transparent 1px),
    linear-gradient(to bottom, rgba(201, 168, 76, 0.1) 1px, transparent 1px);
  mask-image: linear-gradient(to bottom, transparent, black 30%, black 70%, transparent);
  -webkit-mask-image: linear-gradient(to bottom, transparent, black 30%, black 70%, transparent);
}

/* Theme-adaptive Aurora Glow - Olive and Maroon */
.footer-aurora {
  background: radial-gradient(
    circle at 50% 50%, 
    rgba(122, 139, 60, 0.15) 0%, 
    rgba(122, 31, 61, 0.1) 40%, 
    transparent 70%
  );
}

/* Glass Pill Theming */
.footer-glass-pill {
  background: linear-gradient(145deg, var(--pill-bg-1) 0%, var(--pill-bg-2) 100%);
  box-shadow: 
      0 10px 30px -10px var(--pill-shadow), 
      inset 0 1px 1px var(--pill-highlight), 
      inset 0 -1px 2px var(--pill-inset-shadow);
  border: 1px solid var(--pill-border);
  backdrop-filter: blur(16px);
  -webkit-backdrop-filter: blur(16px);
  transition: all 0.4s cubic-bezier(0.16, 1, 0.3, 1);
}

.footer-glass-pill:hover {
  background: linear-gradient(145deg, var(--pill-bg-1-hover) 0%, var(--pill-bg-2-hover) 100%);
  border-color: var(--pill-border-hover);
  box-shadow: 
      0 20px 40px -10px var(--pill-shadow-hover), 
      inset 0 1px 1px var(--pill-highlight-hover);
  color: #7a1f3d;
}

/* Giant Background Text Masking - Natara Style */
.footer-giant-bg-text {
  font-size: 26vw;
  line-height: 0.75;
  font-weight: 900;
  letter-spacing: -0.05em;
  color: transparent;
  -webkit-text-stroke: 1px rgba(122, 139, 60, 0.15); /* Olive outline */
  background: linear-gradient(180deg, rgba(122, 139, 60, 0.2) 0%, transparent 60%);
  -webkit-background-clip: text;
  background-clip: text;
}

/* Metallic Text Glow - Maroon */
.footer-text-glow {
  background: linear-gradient(180deg, #7a1f3d 0%, #c9a84c 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  filter: drop-shadow(0px 0px 20px rgba(201, 168, 76, 0.3));
}
`;

// -------------------------------------------------------------------------
// 2. MAGNETIC BUTTON PRIMITIVE
// -------------------------------------------------------------------------
const MagneticButton = React.forwardRef(
  ({ className, children, as: Component = "button", ...props }, forwardedRef) => {
    const localRef = useRef(null);

    useEffect(() => {
      if (typeof window === "undefined") return;
      const element = localRef.current;
      if (!element) return;

      const ctx = gsap.context(() => {
        const handleMouseMove = (e) => {
          const rect = element.getBoundingClientRect();
          const h = rect.width / 2;
          const w = rect.height / 2;
          const x = e.clientX - rect.left - h;
          const y = e.clientY - rect.top - w;

          gsap.to(element, {
            x: x * 0.4,
            y: y * 0.4,
            rotationX: -y * 0.15,
            rotationY: x * 0.15,
            scale: 1.05,
            ease: "power2.out",
            duration: 0.4,
          });
        };

        const handleMouseLeave = () => {
          gsap.to(element, {
            x: 0,
            y: 0,
            rotationX: 0,
            rotationY: 0,
            scale: 1,
            ease: "elastic.out(1, 0.3)",
            duration: 1.2,
          });
        };

        element.addEventListener("mousemove", handleMouseMove);
        element.addEventListener("mouseleave", handleMouseLeave);

        return () => {
          element.removeEventListener("mousemove", handleMouseMove);
          element.removeEventListener("mouseleave", handleMouseLeave);
        };
      }, element);

      return () => ctx.revert();
    },[]);

    return (
      <Component
        ref={(node) => {
          localRef.current = node;
          if (typeof forwardedRef === "function") forwardedRef(node);
          else if (forwardedRef) forwardedRef.current = node;
        }}
        className={`cursor-pointer ${className}`}
        {...props}
      >
        {children}
      </Component>
    );
  }
);
MagneticButton.displayName = "MagneticButton";

// -------------------------------------------------------------------------
// 3. MAIN COMPONENT
// -------------------------------------------------------------------------
const MarqueeItem = () => (
  <div className="flex items-center space-x-12 px-6">
    <span>Cruelty Free</span> <span style={{ color: '#c9a84c' }}>✦</span>
    <span>Mineral Free</span> <span style={{ color: '#7a8b3c' }}>✦</span>
    <span>100% Ayurvedic</span> <span style={{ color: '#c9a84c' }}>✦</span>
    <span>Preservative Free</span> <span style={{ color: '#7a8b3c' }}>✦</span>
    <span>GMP Certified</span> <span style={{ color: '#c9a84c' }}>✦</span>
  </div>
);

export default function FooterSection() {
  const wrapperRef = useRef(null);
  const giantTextRef = useRef(null);
  const headingRef = useRef(null);
  const linksRef = useRef(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (!wrapperRef.current) return;

    // React strict mode compatible GSAP context cleanup
    const ctx = gsap.context(() => {
      // Background Parallax
      gsap.fromTo(
        giantTextRef.current,
        { y: "10vh", scale: 0.8, opacity: 0 },
        {
          y: "0vh",
          scale: 1,
          opacity: 1,
          ease: "power1.out",
          scrollTrigger: {
            trigger: wrapperRef.current,
            start: "top 80%",
            end: "bottom bottom",
            scrub: 1,
          },
        }
      );

      // Staggered Content Reveal
      gsap.fromTo(
        [headingRef.current, linksRef.current],
        { y: 50, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          stagger: 0.15,
          ease: "power3.out",
          scrollTrigger: {
            trigger: wrapperRef.current,
            start: "top 40%",
            end: "bottom bottom",
            scrub: 1,
          },
        }
      );
    }, wrapperRef);

    return () => ctx.revert();
  },[]);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: STYLES }} />
      
      {/* 
        The "Curtain Reveal" Wrapper:
        It sits in standard flow. Because it has clip-path, its contents
        are ONLY visible within its bounding box. 
      */}
      <div
        ref={wrapperRef}
        className="relative h-screen w-full"
        style={{ clipPath: "polygon(0% 0, 100% 0%, 100% 100%, 0 100%)", marginTop: '0px' }}
      >
        {/* The actual footer stays fixed to the viewport underneath everything */}
        <footer className="fixed bottom-0 left-0 flex h-screen w-full flex-col justify-between overflow-hidden cinematic-footer-wrapper" style={{ backgroundColor: '#f0ede5' }}>
          
          {/* Ambient Light & Grid Background */}
          <div className="footer-aurora absolute left-1/2 top-1/2 h-[60vh] w-[80vw] -translate-x-1/2 -translate-y-1/2 animate-footer-breathe rounded-[50%] blur-[80px] pointer-events-none z-0" />
          <div className="footer-bg-grid absolute inset-0 z-0 pointer-events-none" />

          {/* Giant background text */}
          <div
            ref={giantTextRef}
            className="footer-giant-bg-text absolute -bottom-[5vh] left-1/2 -translate-x-1/2 whitespace-nowrap z-0 pointer-events-none select-none"
            style={{ fontFamily: "'Cormorant Garamond', Georgia, serif" }}
          >
            NATARA
          </div>

          {/* 1. Diagonal Sleek Marquee (Top of footer) */}
          <div className="absolute top-12 left-0 w-full overflow-hidden border-y border-opacity-30 border-[#c9a84c] py-4 z-10 -rotate-2 scale-110 shadow-xl" style={{ background: 'rgba(250, 248, 244, 0.6)', backdropFilter: 'blur(12px)' }}>
            <div className="flex w-max animate-footer-scroll-marquee text-xs md:text-sm font-bold tracking-[0.3em] uppercase" style={{ color: '#6b6358' }}>
              <MarqueeItem />
              <MarqueeItem />
            </div>
          </div>

          {/* 2. Main Center Content */}
          <div className="relative z-10 flex flex-1 flex-col items-center justify-center px-6 mt-20 w-full max-w-5xl mx-auto">
            <h2
              ref={headingRef}
              className="text-5xl md:text-8xl font-black footer-text-glow tracking-tighter mb-12 text-center"
              style={{ fontFamily: "'Cormorant Garamond', Georgia, serif" }}
            >
              Ready for pure care?
            </h2>

            {/* Interactive Magnetic Pills Layout */}
            <div ref={linksRef} className="flex flex-col items-center gap-6 w-full">
              {/* Primary Actions */}
              <div className="flex flex-wrap justify-center gap-4 w-full">
                <MagneticButton as="a" href="https://nataraayurveda.com/" target="_blank" rel="noopener noreferrer" className="footer-glass-pill px-10 py-5 rounded-full font-bold text-sm md:text-base flex items-center gap-3 group" style={{ color: '#3d3529' }}>
                  <svg className="w-6 h-6 transition-colors group-hover:text-[#7a1f3d]" style={{ color: '#7a8b3c' }} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <circle cx="12" cy="12" r="10" />
                    <path d="M2 12h20M12 2a15.3 15.3 0 014 10 15.3 15.3 0 01-4 10 15.3 15.3 0 01-4-10 15.3 15.3 0 014-10z" />
                  </svg>
                  Visit our Website
                </MagneticButton>
                
                <MagneticButton as="a" href="mailto:info@nataraayurveda.com" className="footer-glass-pill px-10 py-5 rounded-full font-bold text-sm md:text-base flex items-center gap-3 group" style={{ color: '#3d3529' }}>
                  <svg className="w-6 h-6 transition-colors group-hover:text-[#7a1f3d]" style={{ color: '#7a8b3c' }} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <rect x="2" y="4" width="20" height="16" rx="2" />
                    <path d="M22 4L12 13 2 4" />
                  </svg>
                  Contact Us
                </MagneticButton>
              </div>

              {/* Secondary Social/Info Links */}
              <div className="flex flex-wrap justify-center gap-3 md:gap-6 w-full mt-4">
                <MagneticButton as="a" href="https://instagram.com/natara_ayurveda" target="_blank" rel="noopener noreferrer" className="footer-glass-pill px-6 py-3 rounded-full font-medium text-xs md:text-sm hover:text-[#E1306C]" style={{ color: '#6b6358' }}>
                  Instagram
                </MagneticButton>
                <MagneticButton as="a" href="https://facebook.com/NataraAyurveda" target="_blank" rel="noopener noreferrer" className="footer-glass-pill px-6 py-3 rounded-full font-medium text-xs md:text-sm hover:text-[#1877F2]" style={{ color: '#6b6358' }}>
                  Facebook
                </MagneticButton>
                <MagneticButton as="a" href="https://wa.me/918921112350" target="_blank" rel="noopener noreferrer" className="footer-glass-pill px-6 py-3 rounded-full font-medium text-xs md:text-sm hover:text-[#25D366]" style={{ color: '#6b6358' }}>
                  WhatsApp (+91 89211 12350)
                </MagneticButton>
              </div>
              
              {/* QR Code Embedded in Glass Pill */}
              <div className="mt-8 flex flex-col items-center justify-center opacity-80 hover:opacity-100 transition-opacity">
                <div className="w-24 h-24 rounded-2xl flex items-center justify-center p-2 footer-glass-pill">
                  {/* Simplified QR Representation */}
                  <svg viewBox="0 0 100 100" className="w-full h-full" aria-label="QR code linking to @NATARA_AYURVEDA on Instagram">
                    <rect x="5" y="5" width="25" height="25" rx="2" fill="#3d3529" />
                    <rect x="10" y="10" width="15" height="15" rx="1" fill="white" />
                    <rect x="13" y="13" width="9" height="9" rx="0.5" fill="#3d3529" />
                    
                    <rect x="70" y="5" width="25" height="25" rx="2" fill="#3d3529" />
                    <rect x="75" y="10" width="15" height="15" rx="1" fill="white" />
                    <rect x="78" y="13" width="9" height="9" rx="0.5" fill="#3d3529" />
                    
                    <rect x="5" y="70" width="25" height="25" rx="2" fill="#3d3529" />
                    <rect x="10" y="75" width="15" height="15" rx="1" fill="white" />
                    <rect x="13" y="78" width="9" height="9" rx="0.5" fill="#3d3529" />

                    <rect x="35" y="8" width="5" height="5" fill="#3d3529" />
                    <rect x="45" y="8" width="5" height="5" fill="#3d3529" />
                    <rect x="55" y="8" width="5" height="5" fill="#3d3529" />
                    <rect x="35" y="18" width="5" height="5" fill="#3d3529" />
                    <rect x="50" y="18" width="5" height="5" fill="#3d3529" />
                    <rect x="60" y="18" width="5" height="5" fill="#3d3529" />
                    
                    <rect x="8" y="35" width="5" height="5" fill="#3d3529" />
                    <rect x="18" y="35" width="5" height="5" fill="#3d3529" />
                    <rect x="28" y="40" width="5" height="5" fill="#3d3529" />
                    <rect x="38" y="35" width="5" height="5" fill="#3d3529" />
                    <rect x="48" y="40" width="5" height="5" fill="#3d3529" />
                    <rect x="58" y="35" width="5" height="5" fill="#3d3529" />
                    <rect x="68" y="40" width="5" height="5" fill="#3d3529" />
                    <rect x="78" y="35" width="5" height="5" fill="#3d3529" />
                    <rect x="88" y="40" width="5" height="5" fill="#3d3529" />

                    <rect x="35" y="50" width="5" height="5" fill="#3d3529" />
                    <rect x="45" y="50" width="5" height="5" fill="#3d3529" />
                    <rect x="60" y="50" width="5" height="5" fill="#3d3529" />
                    <rect x="38" y="60" width="5" height="5" fill="#3d3529" />
                    <rect x="50" y="55" width="5" height="5" fill="#3d3529" />
                    <rect x="55" y="60" width="5" height="5" fill="#3d3529" />

                    <rect x="35" y="70" width="5" height="5" fill="#3d3529" />
                    <rect x="45" y="75" width="5" height="5" fill="#3d3529" />
                    <rect x="55" y="70" width="5" height="5" fill="#3d3529" />
                    <rect x="65" y="75" width="5" height="5" fill="#3d3529" />
                    <rect x="75" y="70" width="5" height="5" fill="#3d3529" />
                    <rect x="85" y="80" width="5" height="5" fill="#3d3529" />
                    <rect x="70" y="85" width="5" height="5" fill="#3d3529" />
                    <rect x="80" y="88" width="5" height="5" fill="#3d3529" />
                    <rect x="88" y="88" width="7" height="7" rx="1" fill="#3d3529" />
                  </svg>
                </div>
                <span className="mt-2 text-[10px] tracking-widest uppercase font-semibold" style={{ color: '#9a9488' }}>@NATARA_AYURVEDA</span>
              </div>
            </div>
          </div>

          {/* 3. Bottom Bar / Credits */}
          <div className="relative z-20 w-full pb-8 px-6 md:px-12 flex flex-col md:flex-row items-center justify-between gap-6">
            
            {/* Copyright */}
            <div className="text-[10px] md:text-xs font-semibold tracking-widest uppercase order-2 md:order-1" style={{ color: '#9a9488' }}>
              © {new Date().getFullYear()} Natara Ayurveda.
            </div>

            {/* GMP Badge */}
            <div className="footer-glass-pill px-6 py-3 rounded-full flex items-center gap-2 order-1 md:order-2 cursor-default" style={{ borderColor: 'rgba(122,139,60,0.2)' }}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#7a8b3c" strokeWidth="2">
                <circle cx="12" cy="12" r="10" />
                <path d="M9 12l2 2 4-4" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              <span className="text-[10px] md:text-xs font-bold uppercase tracking-widest" style={{ color: '#7a8b3c' }}>GMP Certified</span>
            </div>

            {/* Back to top */}
            <MagneticButton
              as="button"
              onClick={scrollToTop}
              className="w-12 h-12 rounded-full footer-glass-pill flex items-center justify-center hover:text-[#7a1f3d] group order-3"
              style={{ color: '#9a9488' }}
            >
              <svg className="w-5 h-5 transform group-hover:-translate-y-1.5 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 10l7-7m0 0l7 7m-7-7v18"></path>
              </svg>
            </MagneticButton>

          </div>
        </footer>
      </div>
    </>
  );
}
