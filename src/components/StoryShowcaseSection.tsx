import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Move3d, Pause, Play } from 'lucide-react';
import { CAFE_INFO, SHOWCASE_ITEMS } from '../data/cafeData';
import DishTurntable3D from './DishTurntable3D';

interface StoryShowcaseSectionProps {
  onReserveDish: (dishName: string) => void;
}

export default function StoryShowcaseSection({
  onReserveDish,
}: StoryShowcaseSectionProps) {
  const [activeId, setActiveId] = useState<string>(SHOWCASE_ITEMS[0].id);
  const [autoRotate, setAutoRotate] = useState<boolean>(true);

  const activeSpec =
    SHOWCASE_ITEMS.find((item) => item.id === activeId) ?? SHOWCASE_ITEMS[0];

  return (
    <section
      id="story"
      className="relative w-full bg-[#11100F] py-16 sm:py-24 overflow-hidden"
    >
      {/* Subtle champagne gold hairline divider */}
      <div
        aria-hidden="true"
        className="mx-auto mb-12 sm:mb-16 h-px max-w-[1200px] bg-gradient-to-r from-transparent via-[#D4AF37]/25 to-transparent"
      />

      <div className="mx-auto grid max-w-[1200px] grid-cols-1 items-center gap-10 px-5 sm:px-8 lg:grid-cols-12 lg:gap-12">
        {/* Left: Café Verano Story & Active Dish Details */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-5"
        >
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#E8C574]">
            Our Story
          </p>
          <h2 className="mt-3 font-serif text-[clamp(2rem,3.6vw,3rem)] font-semibold leading-[1.12] text-[#FAF6EE] text-balance">
            Eat · Sip · Repeat
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#B8AFA3]">
            Own Creativity Shakes, Desserts &amp; Café in the heart of
            Tilakwadi, Belagavi. Crafted fresh in real green tender coconut
            shells, golden oven-warm brioche, and candlelit stoneware.
          </p>

          <div className="mt-7 border-t border-[#D4AF37]/22 pt-5">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeSpec.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
              >
                <div className="flex items-baseline justify-between gap-4">
                  <span className="text-xs font-medium text-[#E8C574]">
                    {activeSpec.accentLabel}
                  </span>
                  <span className="text-lg font-semibold text-[#FAF6EE] tabular-nums">
                    ₹{activeSpec.price}
                  </span>
                </div>

                <h3 className="mt-1.5 font-serif text-2xl font-semibold text-[#FAF6EE]">
                  {activeSpec.name}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#B8AFA3]">
                  {activeSpec.description}
                </p>

                <p className="mt-3 text-xs text-[#B8AFA3]/85">
                  {activeSpec.notes.join(' · ')}
                </p>

                <div className="mt-5 flex flex-wrap items-center gap-4">
                  <button
                    type="button"
                    onClick={() => onReserveDish(activeSpec.name)}
                    className="group/btn inline-flex items-center gap-1.5 rounded-xl px-5 py-2.5 text-sm font-semibold gold-btn whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <span>Reserve for {activeSpec.name.split(' ')[0]}</span>
                    <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
                  </button>
                  <span className="text-xs text-[#B8AFA3]">
                    {CAFE_INFO.landmark}
                  </span>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </motion.div>

        {/* Right: Compact 3D Floating Food Showcase Card + Selector Pills Directly Below */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-7"
        >
          <div className="overflow-hidden rounded-3xl border border-[#D4AF37]/24 bg-[radial-gradient(circle_at_50%_45%,#1F1B17_0%,#141210_70%,#11100F_100%)] shadow-[0_24px_60px_-22px_rgba(0,0,0,0.88)]">
            {/* Compact zero-waste WebGL viewport: 300px mobile, 360px desktop */}
            <div className="relative h-[300px] sm:h-[360px] w-full">
              <DishTurntable3D item={activeSpec} autoRotate={autoRotate} />
              <div className="pointer-events-none absolute top-3.5 left-4 flex items-center gap-1.5 text-[11px] sm:text-xs text-[#B8AFA3]/85">
                <Move3d className="h-3.5 w-3.5 text-[#D4AF37]" />
                <span>Drag to rotate · Scroll to zoom</span>
              </div>
              <button
                type="button"
                onClick={() => setAutoRotate((prev) => !prev)}
                className={`absolute top-3 right-3.5 inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-[11px] font-medium whitespace-nowrap transition-colors cursor-pointer ${
                  autoRotate
                    ? 'border-[#D4AF37]/50 bg-[#1A1816]/90 text-[#E8C574]'
                    : 'border-[#FAF6EE]/18 bg-[#1A1816]/90 text-[#B8AFA3] hover:text-[#FAF6EE]'
                }`}
              >
                {autoRotate ? (
                  <>
                    <Pause className="h-3 w-3 text-[#E8C574]" />
                    <span>Pause</span>
                  </>
                ) : (
                  <>
                    <Play className="h-3 w-3 text-[#D4AF37]" />
                    <span>Rotate</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Three Dish Selector Pills Directly Underneath */}
          <div
            role="tablist"
            aria-label="Signature dishes"
            className="mt-4 flex flex-wrap items-center justify-center gap-2"
          >
            {SHOWCASE_ITEMS.map((item) => {
              const isActive = item.id === activeId;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveId(item.id)}
                  className={`rounded-full px-4 py-2 text-xs font-medium whitespace-nowrap shrink-0 transition-all duration-200 cursor-pointer ${
                    isActive
                      ? 'bg-gradient-to-r from-[#D4AF37] to-[#E8C574] text-[#11100F] font-semibold shadow-[0_6px_18px_-6px_rgba(212,175,55,0.45)]'
                      : 'border border-[#FAF6EE]/14 bg-[#1A1816]/85 text-[#B8AFA3] hover:border-[#D4AF37]/45 hover:text-[#FAF6EE]'
                  }`}
                >
                  {item.id === 'coconut-shake'
                    ? 'Tender Coconut Shake'
                    : item.id === 'korean-bun'
                    ? 'Korean Bun'
                    : 'Pink Sauce Pasta'}
                </button>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
