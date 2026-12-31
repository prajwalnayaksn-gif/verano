import { motion } from 'framer-motion';
import { ArrowRight, Armchair, Clock, Star } from 'lucide-react';
import { HERO_STOREFRONT_IMAGE } from '../data/cafeData';
import HeroStarlightCanvas from './HeroStarlightCanvas';

interface HeroSectionProps {
  onExploreMenu: () => void;
  onBookTable: () => void;
}

export default function HeroSection({
  onExploreMenu,
  onBookTable,
}: HeroSectionProps) {
  return (
    <section
      id="home"
      className="relative flex min-h-screen w-full flex-col justify-between overflow-hidden bg-[#11100F] pt-28 pb-8 sm:pt-32 sm:pb-10"
    >
      {/* Cropped Exterior Twilight Photo of Café Verano (right side focal anchor) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 w-full md:w-[74%] lg:w-[68%] overflow-hidden z-[1]"
      >
        <div className="relative h-full w-full overflow-hidden">
          <img
            src={HERO_STOREFRONT_IMAGE}
            alt="Café Verano illuminated twilight storefront with hanging star string lights"
            referrerPolicy="no-referrer"
            className="absolute max-w-none select-none object-cover"
            style={{
              width: '186%',
              height: '142%',
              left: '-77%',
              top: '-19.5%',
            }}
          />
          {/* Subtle warm breathing glow behind the Café Verano oval sign area */}
          <div
            className="animate-sign-glow pointer-events-none absolute rounded-full blur-3xl"
            style={{
              width: '44%',
              height: '38%',
              left: '16%',
              top: '28%',
              background:
                'radial-gradient(circle, rgba(212, 175, 55, 0.32) 0%, rgba(232, 197, 116, 0.09) 55%, transparent 78%)',
            }}
          />
        </div>
      </div>

      {/* Left-to-right Deep Espresso Charcoal gradient scrim */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[2]"
        style={{
          background:
            'linear-gradient(90deg, rgba(17,16,15,0.98) 0%, rgba(17,16,15,0.94) 30%, rgba(17,16,15,0.72) 48%, rgba(17,16,15,0.18) 76%, rgba(17,16,15,0.12) 100%)',
        }}
      />
      {/* Top & bottom subtle vignettes */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[2]"
        style={{
          background:
            'linear-gradient(180deg, rgba(17,16,15,0.72) 0%, rgba(17,16,15,0.08) 18%, rgba(17,16,15,0.04) 76%, #11100F 100%)',
        }}
      />

      {/* Interactive Three.js champagne-gold starlight particles */}
      <HeroStarlightCanvas />

      {/* Main Left-Aligned Hero Content */}
      <div className="relative z-10 mx-auto flex w-full max-w-[1200px] flex-1 items-center px-5 sm:px-8">
        <div className="max-w-xl py-10 sm:py-14">
          <motion.p
            initial={{ opacity: 1, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="text-xs sm:text-[13px] font-semibold uppercase tracking-[0.22em] text-[#E8C574]"
          >
            Welcome to Café Verano
          </motion.p>

          <motion.h1
            initial={{ opacity: 1, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="mt-4 font-serif text-[clamp(2.65rem,5.2vw,4.25rem)] font-semibold leading-[1.06] tracking-[-0.015em] text-[#FAF6EE] text-balance"
          >
            Warm Evenings,
            <br />
            Crafted Flavors
          </motion.h1>

          <motion.p
            initial={{ opacity: 1, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
            className="mt-5 max-w-md text-base sm:text-lg leading-relaxed text-[#B8AFA3]"
          >
            Experience artisan coffee, fresh bites, and cozy twilight ambiance
            at Café Verano.
          </motion.p>

          <motion.div
            initial={{ opacity: 1, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.24, ease: [0.16, 1, 0.3, 1] }}
            className="mt-8 flex flex-wrap items-center gap-4"
          >
            <button
              type="button"
              onClick={onExploreMenu}
              className="group inline-flex items-center gap-2 rounded-xl px-6 py-3.5 text-sm sm:text-[15px] font-semibold gold-btn whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FAF6EE]"
            >
              <span>Explore Menu</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
            </button>

            <button
              type="button"
              onClick={onBookTable}
              className="inline-flex items-center justify-center rounded-xl border border-[#FAF6EE]/20 bg-[#1A1816]/75 px-6 py-3.5 text-sm sm:text-[15px] font-medium text-[#FAF6EE] transition-all duration-200 hover:border-[#D4AF37]/60 hover:bg-[#1A1816]/92 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37]"
            >
              Book a Table
            </button>
          </motion.div>
        </div>
      </div>

      {/* Bottom Centered Frosted Pill Quick-Info Bar */}
      <motion.div
        initial={{ opacity: 1, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.65, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-10 mx-auto mt-6 w-full max-w-[1200px] px-5 sm:px-8"
      >
        <div className="mx-auto flex w-fit max-w-full flex-col sm:flex-row items-center justify-center gap-3 sm:gap-0 rounded-2xl sm:rounded-full border border-[#D4AF37]/22 bg-[#1A1816]/85 px-6 py-3 text-xs sm:text-sm text-[#FAF6EE]/92 shadow-[0_18px_42px_-12px_rgba(0,0,0,0.85)]">
          <div className="flex items-center gap-2 sm:px-5 whitespace-nowrap tabular-nums">
            <Clock className="h-4 w-4 text-[#D4AF37] shrink-0" />
            <span>Open Daily: 11 AM – 11 PM</span>
          </div>

          <span
            aria-hidden="true"
            className="hidden sm:block h-4 w-px bg-[#FAF6EE]/16"
          />

          <div className="flex items-center gap-2 sm:px-5 whitespace-nowrap tabular-nums">
            <Star className="h-4 w-4 text-[#D4AF37] fill-[#D4AF37] shrink-0" />
            <span className="font-semibold text-[#FAF6EE]">4.9</span>
            <span className="text-[#E8C574]" aria-hidden="true">
              ★
            </span>
            <span className="text-[#B8AFA3]">Customer Rating</span>
          </div>

          <span
            aria-hidden="true"
            className="hidden sm:block h-4 w-px bg-[#FAF6EE]/16"
          />

          <div className="flex items-center gap-2 sm:px-5 whitespace-nowrap">
            <Armchair className="h-4 w-4 text-[#D4AF37] shrink-0" />
            <span>Outdoor &amp; Cozy Seating</span>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
