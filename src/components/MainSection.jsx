import React from 'react';
import { motion } from 'framer-motion';
import { BrandLogo, FloatingSparkles } from './Logo';
import { useScrollReveal } from '../hooks/useScrollReveal';

// --- DATA ---
const badges = [
  {
    id: 'cruelty-free',
    label: 'Cruelty Free',
    icon: (
      <svg viewBox="0 0 48 48" fill="none" className="w-8 h-8 md:w-10 md:h-10">
        <circle cx="24" cy="18" r="6" stroke="currentColor" strokeWidth="1.5" fill="none" />
        <path d="M18 18c-3-1-6 0-8 3s-1 7 2 8" stroke="currentColor" strokeWidth="1.5" fill="none" strokeLinecap="round" />
        <path d="M30 18c3-1 6 0 8 3s1 7-2 8" stroke="currentColor" strokeWidth="1.5" fill="none" strokeLinecap="round" />
        <path d="M20 24c-1 4 0 8 4 10s8-2 8-2" stroke="currentColor" strokeWidth="1.5" fill="none" strokeLinecap="round" />
        <path d="M24 34v4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        <path d="M21 38h6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        <circle cx="22" cy="16" r="1" fill="currentColor" />
        <circle cx="26" cy="16" r="1" fill="currentColor" />
      </svg>
    ),
  },
  {
    id: 'mineral-free',
    label: 'Mineral Free',
    icon: (
      <svg viewBox="0 0 48 48" fill="none" className="w-8 h-8 md:w-10 md:h-10">
        <path d="M24 8L16 20h16L24 8z" stroke="currentColor" strokeWidth="1.5" fill="none" strokeLinejoin="round" />
        <path d="M16 20l-4 12h24l-4-12" stroke="currentColor" strokeWidth="1.5" fill="none" strokeLinejoin="round" />
        <path d="M12 32l4 8h16l4-8" stroke="currentColor" strokeWidth="1.5" fill="none" strokeLinejoin="round" />
        <path d="M6 22l36 14" stroke="#c9a84c" strokeWidth="1.5" strokeLinecap="round" opacity="0.7" />
        <path d="M6 28l36 8" stroke="#c9a84c" strokeWidth="1.5" strokeLinecap="round" opacity="0.7" />
      </svg>
    ),
  },
  {
    id: 'ayurvedic',
    label: '100% Ayurvedic',
    icon: (
      <svg viewBox="0 0 48 48" fill="none" className="w-8 h-8 md:w-10 md:h-10">
        <path d="M24 6C20 14 10 18 8 26C6 34 14 42 24 44C34 42 42 34 40 26C38 18 28 14 24 6Z" stroke="currentColor" strokeWidth="1.5" fill="none" />
        <path d="M24 12L24 38" stroke="currentColor" strokeWidth="1" opacity="0.5" />
        <path d="M16 24Q20 26 24 30" stroke="currentColor" strokeWidth="1" opacity="0.4" />
        <path d="M32 24Q28 26 24 30" stroke="currentColor" strokeWidth="1" opacity="0.4" />
        <path d="M18 32Q21 33 24 36" stroke="currentColor" strokeWidth="1" opacity="0.3" />
        <path d="M30 32Q27 33 24 36" stroke="currentColor" strokeWidth="1" opacity="0.3" />
      </svg>
    ),
  },
  {
    id: 'preservative-free',
    label: 'Preservative Free',
    icon: (
      <svg viewBox="0 0 48 48" fill="none" className="w-8 h-8 md:w-10 md:h-10">
        <rect x="14" y="12" width="20" height="28" rx="3" stroke="currentColor" strokeWidth="1.5" fill="none" />
        <path d="M18 12V9a2 2 0 012-2h8a2 2 0 012 2v3" stroke="currentColor" strokeWidth="1.5" fill="none" />
        <path d="M20 20h8M20 26h8M20 32h5" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" opacity="0.5" />
        <path d="M10 16l28 20" stroke="#c9a84c" strokeWidth="1.5" strokeLinecap="round" opacity="0.7" />
        <path d="M10 20l28 16" stroke="#c9a84c" strokeWidth="1.5" strokeLinecap="round" opacity="0.7" />
      </svg>
    ),
  },
  {
    id: 'gmp-certified',
    label: 'GMP Certified',
    icon: (
      <svg viewBox="0 0 48 48" fill="none" className="w-8 h-8 md:w-10 md:h-10">
        <circle cx="24" cy="24" r="16" stroke="currentColor" strokeWidth="1.5" fill="none" />
        <circle cx="24" cy="24" r="12" stroke="currentColor" strokeWidth="0.8" fill="none" opacity="0.4" />
        <path d="M18 24l4 4 8-8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M24 8v2M24 38v2M8 24h2M38 24h2" stroke="currentColor" strokeWidth="1" opacity="0.3" />
      </svg>
    ),
  },
];

const socialLinks = [
  {
    id: 'instagram',
    label: 'Instagram',
    href: 'https://instagram.com/natara_ayurveda',
    color: '#E1306C',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-5 h-5 md:w-6 md:h-6">
        <rect x="2" y="2" width="20" height="20" rx="5" />
        <circle cx="12" cy="12" r="5" />
        <circle cx="17.5" cy="6.5" r="1.5" fill="currentColor" stroke="none" />
      </svg>
    ),
  },
  {
    id: 'facebook',
    label: 'Facebook',
    href: 'https://facebook.com/NataraAyurveda',
    color: '#1877F2',
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5 md:w-6 md:h-6">
        <path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z" />
      </svg>
    ),
  },
  {
    id: 'whatsapp',
    label: 'WhatsApp',
    href: 'https://wa.me/918921112350',
    color: '#25D366',
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5 md:w-6 md:h-6">
        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
      </svg>
    ),
  },
  {
    id: 'website',
    label: 'Website',
    href: 'https://nataraayurveda.com/',
    color: '#7a1f3d',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-5 h-5 md:w-6 md:h-6">
        <circle cx="12" cy="12" r="10" />
        <path d="M2 12h20M12 2a15.3 15.3 0 014 10 15.3 15.3 0 01-4 10 15.3 15.3 0 01-4-10 15.3 15.3 0 014-10z" />
      </svg>
    ),
  },
];

// --- ANIMATIONS ---
const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.1 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, scale: 0.8, y: 20 },
  visible: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: { duration: 0.4, ease: 'easeOut' },
  },
};

const MainSection = () => {
  const [ref, isVisible] = useScrollReveal(0.1);

  return (
    <section
      id="main"
      ref={ref}
      className="leaf-pattern relative min-h-screen w-full flex flex-col lg:flex-row items-center justify-center gap-12 lg:gap-20 px-6 py-16 md:py-20 lg:py-24 overflow-hidden"
    >
      <FloatingSparkles />

      {/* ===== LEFT COLUMN: THANK YOU & QUOTE ===== */}
      <div className="flex flex-col items-center justify-center w-full lg:w-1/2 max-w-xl">
        {/* Logo */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
        >
          <BrandLogo />
        </motion.div>

        {/* Thank You Heading */}
        <motion.h2
          className="mt-8 md:mt-10 text-5xl md:text-7xl lg:text-8xl font-light text-center leading-tight"
          style={{
            fontFamily: "'Cormorant Garamond', Georgia, serif",
            color: '#7a1f3d',
          }}
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.3, ease: 'easeOut' }}
        >
          Thank You
        </motion.h2>

        {/* Decorative line */}
        <motion.div
          className="mt-4 md:mt-6 w-16 h-[1.5px] rounded-full"
          style={{ background: 'linear-gradient(90deg, transparent, #c9a84c, transparent)' }}
          initial={{ scaleX: 0, opacity: 0 }}
          animate={{ scaleX: 1, opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.8 }}
        />

        {/* Glassmorphism Quote Card */}
        <motion.div
          className="glass-card mt-8 md:mt-10 w-full rounded-2xl md:rounded-3xl p-6 md:p-10"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6, ease: 'easeOut' }}
        >
          <div
            className="text-5xl md:text-6xl leading-none -mb-4 -mt-2"
            style={{ fontFamily: "'Cormorant Garamond', Georgia, serif", color: '#c9a84c', opacity: 0.4 }}
            aria-hidden="true"
          >
            "
          </div>
          <p
            className="text-lg md:text-xl lg:text-2xl leading-relaxed md:leading-loose italic"
            style={{ fontFamily: "'Cormorant Garamond', Georgia, serif", color: '#3d3529', fontSize: 'clamp(1.2rem, 2.5vw, 1.5rem)' }}
          >
            Thank you for choosing Natara Ayurveda. When you chose us, you chose
            ancient wisdom, pure ingredients, and a doctor's care. Your trust means
            everything to us. We hope every drop brings you closer to the skin and
            hair you deserve. With love —
          </p>

          <p
            className="mt-4 md:mt-6 text-xl md:text-2xl font-semibold"
            style={{ fontFamily: "'Cormorant Garamond', Georgia, serif", color: '#7a1f3d' }}
          >
            Dr. Priya &amp; the Natara family.
          </p>

          <div className="mt-6 flex items-center justify-center gap-2" aria-hidden="true">
            <span className="block w-8 h-[1px] bg-gold/30" />
            <svg width="12" height="12" viewBox="0 0 16 16" fill="none">
              <path d="M8 0 L9.5 6.5 L16 8 L9.5 9.5 L8 16 L6.5 9.5 L0 8 L6.5 6.5Z" fill="#c9a84c" opacity="0.5" />
            </svg>
            <span className="block w-8 h-[1px] bg-gold/30" />
          </div>
        </motion.div>
      </div>

      {/* ===== RIGHT COLUMN: BADGES & SOCIAL ===== */}
      <div className="flex flex-col items-center justify-center w-full lg:w-1/2 max-w-xl space-y-12 lg:space-y-16 mt-8 lg:mt-0">
        {/* BADGES SECTION */}
        <div className="w-full flex flex-col items-center">
          <motion.div
            className="text-center mb-8"
            initial={{ opacity: 0, y: 20 }}
            animate={isVisible ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
          >
            <h3
              className="text-2xl md:text-3xl font-light"
              style={{ fontFamily: "'Cormorant Garamond', Georgia, serif", color: '#7a1f3d' }}
            >
              Our Promise to You
            </h3>
            <div className="mx-auto mt-2 w-10 h-[1.5px] rounded-full" style={{ background: 'linear-gradient(90deg, transparent, #c9a84c, transparent)' }} />
          </motion.div>

          <motion.div
            className="w-full grid grid-cols-3 sm:grid-cols-5 lg:grid-cols-3 gap-y-6 gap-x-4 md:gap-x-6 justify-center"
            variants={containerVariants}
            initial="hidden"
            animate={isVisible ? 'visible' : 'hidden'}
          >
            {badges.map((badge) => (
              <motion.div key={badge.id} variants={itemVariants} className="flex flex-col items-center gap-2 group cursor-default">
                <div
                  className="w-16 h-16 md:w-20 md:h-20 rounded-full flex items-center justify-center transition-all duration-300 ease-out group-hover:scale-110 group-hover:-translate-y-1"
                  style={{
                    background: 'rgba(255,255,255,0.7)',
                    border: '1.5px solid rgba(122,139,60,0.15)',
                    boxShadow: '0 2px 12px rgba(0,0,0,0.04)',
                    color: '#7a8b3c',
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.boxShadow = '0 8px 30px rgba(122,139,60,0.15)';
                    e.currentTarget.style.borderColor = 'rgba(122,139,60,0.3)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.boxShadow = '0 2px 12px rgba(0,0,0,0.04)';
                    e.currentTarget.style.borderColor = 'rgba(122,139,60,0.15)';
                  }}
                >
                  {badge.icon}
                </div>
                <span className="text-[10px] md:text-xs font-medium tracking-wide text-center leading-tight" style={{ fontFamily: "'Poppins', sans-serif", color: '#6b6358' }}>
                  {badge.label}
                </span>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* CONNECT SECTION */}
        <div className="w-full flex flex-col items-center">
          <motion.div
            className="text-center mb-8"
            initial={{ opacity: 0, y: 20 }}
            animate={isVisible ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h3
              className="text-2xl md:text-3xl font-light"
              style={{ fontFamily: "'Cormorant Garamond', Georgia, serif", color: '#7a1f3d' }}
            >
              Stay Connected
            </h3>
            <div className="mx-auto mt-2 w-10 h-[1.5px] rounded-full" style={{ background: 'linear-gradient(90deg, transparent, #c9a84c, transparent)' }} />
            <p className="mt-3 text-xs md:text-sm max-w-xs mx-auto text-center" style={{ fontFamily: "'Poppins', sans-serif", color: '#6b6358' }}>
              Follow us for Ayurvedic tips, new products, and exclusive offers
            </p>
          </motion.div>

          <motion.div
            className="flex flex-wrap items-center justify-center gap-4 md:gap-6"
            variants={containerVariants}
            initial="hidden"
            animate={isVisible ? 'visible' : 'hidden'}
          >
            {socialLinks.map((link) => (
              <motion.a
                key={link.id}
                variants={itemVariants}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Follow us on ${link.label}`}
                className="group relative flex flex-col items-center gap-2"
              >
                <span
                  className="flex items-center justify-center w-12 h-12 md:w-14 md:h-14 rounded-full transition-all duration-300 ease-out group-hover:scale-110 group-hover:-translate-y-1"
                  style={{
                    background: 'rgba(255,255,255,0.7)',
                    border: '1.5px solid rgba(122,31,61,0.1)',
                    boxShadow: '0 2px 12px rgba(0,0,0,0.04)',
                    color: '#6b6358',
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.background = link.color;
                    e.currentTarget.style.color = 'white';
                    e.currentTarget.style.borderColor = link.color;
                    e.currentTarget.style.boxShadow = `0 8px 30px ${link.color}33`;
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.background = 'rgba(255,255,255,0.7)';
                    e.currentTarget.style.color = '#6b6358';
                    e.currentTarget.style.borderColor = 'rgba(122,31,61,0.1)';
                    e.currentTarget.style.boxShadow = '0 2px 12px rgba(0,0,0,0.04)';
                  }}
                >
                  {link.icon}
                </span>
                <span className="text-[10px] md:text-[11px] font-medium tracking-wide" style={{ fontFamily: "'Poppins', sans-serif", color: '#9a9488' }}>
                  {link.label}
                </span>
              </motion.a>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default MainSection;
