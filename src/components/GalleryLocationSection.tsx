import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Clock,
  ExternalLink,
  Instagram,
  Lock,
  MapPin,
  Navigation,
  Settings2,
  X,
} from 'lucide-react';
import {
  CAFE_INFO,
  GOOGLE_MAPS_URL,
  HERO_STOREFRONT_IMAGE,
  INSTAGRAM_URL,
  type GalleryItem,
} from '../data/cafeData';

interface GalleryLocationSectionProps {
  galleryItems: GalleryItem[];
  isAdmin: boolean;
  onNavigate: (sectionId: string) => void;
  onOpenAdminLogin: () => void;
  onManageGallery: () => void;
}

export default function GalleryLocationSection({
  galleryItems,
  isAdmin,
  onNavigate,
  onOpenAdminLogin,
  onManageGallery,
}: GalleryLocationSectionProps) {
  const [selectedPhoto, setSelectedPhoto] = useState<GalleryItem | null>(null);

  return (
    <>
      {/* GALLERY SECTION */}
      <section
        id="gallery"
        className="relative w-full bg-[#11100F] py-20 sm:py-28"
      >
        <div
          aria-hidden="true"
          className="mx-auto mb-16 sm:mb-20 h-px max-w-[1200px] bg-gradient-to-r from-transparent via-[#D4AF37]/25 to-transparent"
        />

        <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end"
          >
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#E8C574]">
                Evenings at {CAFE_INFO.instagramHandle}
              </p>
              <h2 className="mt-3 font-serif text-[clamp(2rem,3.6vw,3rem)] font-semibold leading-[1.12] text-[#FAF6EE] text-balance">
                Moments Under the Lights
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              {isAdmin && (
                <button
                  type="button"
                  onClick={onManageGallery}
                  className="inline-flex items-center gap-2 rounded-full border border-[#D4AF37]/45 bg-[#D4AF37]/12 px-4 py-2.5 text-xs sm:text-sm font-semibold text-[#E8C574] hover:bg-[#D4AF37]/20 transition-colors cursor-pointer"
                >
                  <Settings2 className="h-4 w-4" />
                  <span>Manage Gallery</span>
                </button>
              )}

              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-[#D4AF37]/30 bg-[#1A1816]/80 px-5 py-2.5 text-sm font-medium text-[#FAF6EE] transition-all hover:border-[#D4AF37] hover:bg-[#D4AF37]/10 whitespace-nowrap shrink-0"
              >
                <Instagram className="h-4 w-4 text-[#D4AF37]" />
                <span>Follow {CAFE_INFO.instagramHandle}</span>
                <ExternalLink className="h-3.5 w-3.5 text-[#B8AFA3]" />
              </a>
            </div>
          </motion.div>

          {/* Staggered Masonry Vibe Grid */}
          <div className="mt-12 columns-1 gap-5 sm:columns-2 lg:columns-3 space-y-5">
            {galleryItems.map((photo, index) => (
              <motion.figure
                key={photo.id}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.55,
                  delay: Math.min(index * 0.06, 0.3),
                  ease: [0.16, 1, 0.3, 1],
                }}
                onClick={() => setSelectedPhoto(photo)}
                className="group relative break-inside-avoid overflow-hidden rounded-2xl border border-[#D4AF37]/18 bg-[#1A1816] cursor-pointer transition-colors hover:border-[#D4AF37]/50"
              >
                <div
                  className={`relative w-full overflow-hidden ${photo.aspectClass}`}
                >
                  {photo.isCroppedHero ? (
                    <img
                      src={photo.image}
                      alt={photo.title}
                      loading="lazy"
                      referrerPolicy="no-referrer"
                      className="absolute max-w-none select-none object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                      style={{
                        width: '215%',
                        height: '146%',
                        left: '-100%',
                        top: '-22%',
                      }}
                    />
                  ) : (
                    <img
                      src={photo.image}
                      alt={photo.title}
                      loading="lazy"
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                    />
                  )}
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#11100F]/92 via-[#11100F]/18 to-transparent opacity-85 transition-opacity duration-300 group-hover:opacity-95"
                  />
                  <figcaption className="absolute inset-x-0 bottom-0 p-5">
                    <p className="text-[11px] font-medium text-[#E8C574]">
                      {photo.category} · {CAFE_INFO.instagramHandle}
                    </p>
                    <p className="mt-1 font-serif text-lg font-semibold text-[#FAF6EE]">
                      {photo.title}
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-[#B8AFA3]">
                      {photo.caption}
                    </p>
                  </figcaption>
                </div>
              </motion.figure>
            ))}
          </div>
        </div>
      </section>

      {/* LOCATION & CONTACT SECTION */}
      <section
        id="contact"
        className="relative w-full bg-[#11100F] pb-20 sm:pb-24"
      >
        <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
            className="glass-surface overflow-hidden rounded-3xl p-7 sm:p-10 lg:p-12 shadow-[0_28px_70px_-24px_rgba(0,0,0,0.9)]"
          >
            <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#E8C574]">
                  Visit Us in Belagavi
                </p>
                <h2 className="mt-3 font-serif text-[clamp(1.85rem,3.4vw,2.75rem)] font-semibold leading-[1.15] text-[#FAF6EE] text-balance">
                  Find Your Seat Under the Starlight
                </h2>

                <div className="mt-7 space-y-5 text-sm sm:text-base text-[#B8AFA3]">
                  <div className="flex items-start gap-3.5">
                    <MapPin className="mt-1 h-5 w-5 text-[#D4AF37] shrink-0" />
                    <div>
                      <p className="font-medium text-[#FAF6EE]">
                        {CAFE_INFO.address}
                      </p>
                      <p className="mt-1 text-sm text-[#B8AFA3]">
                        {CAFE_INFO.landmark}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <Clock className="mt-0.5 h-5 w-5 text-[#D4AF37] shrink-0" />
                    <p className="tabular-nums text-[#FAF6EE]">
                      {CAFE_INFO.hours}
                    </p>
                  </div>
                </div>

                <p className="mt-6 border-t border-[#D4AF37]/20 pt-5 text-xs sm:text-sm text-[#B8AFA3]">
                  {CAFE_INFO.features.join(' · ')}
                </p>

                <div className="mt-8 flex flex-wrap items-center gap-4">
                  <a
                    href={GOOGLE_MAPS_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl px-6 py-3.5 text-sm font-semibold gold-btn whitespace-nowrap shrink-0"
                  >
                    <Navigation className="h-4 w-4" />
                    <span>Get Directions (Google Maps)</span>
                  </a>
                  <a
                    href={INSTAGRAM_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl border border-[#FAF6EE]/20 bg-[#11100F]/70 px-6 py-3.5 text-sm font-medium text-[#FAF6EE] transition-all hover:border-[#D4AF37]/60 hover:bg-[#11100F]/92 whitespace-nowrap shrink-0"
                  >
                    <Instagram className="h-4 w-4 text-[#D4AF37]" />
                    <span>Follow {CAFE_INFO.instagramHandle}</span>
                  </a>
                </div>
              </div>

              {/* Right: Atmospheric Exterior Twilight Window */}
              <div className="lg:col-span-5">
                <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl border border-[#D4AF37]/22 bg-[#141210]">
                  <img
                    src={HERO_STOREFRONT_IMAGE}
                    alt="Café Verano storefront exterior at twilight in Tilakwadi, Belagavi"
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    className="absolute max-w-none select-none object-cover"
                    style={{
                      width: '198%',
                      height: '146%',
                      left: '-86%',
                      top: '-22%',
                    }}
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#11100F]/82 via-transparent to-transparent"
                  />
                  <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-xs text-[#FAF6EE]">
                    <span className="font-serif text-base">Café Verano</span>
                    <span className="text-[#E8C574]">Tilakwadi · Belagavi</span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* QUIET EDITORIAL FOOTER WITH SUBTLE ADMIN LINK */}
      <footer
        className={`border-t border-[#D4AF37]/15 bg-[#0D0C0B] py-10 ${
          isAdmin ? 'pb-24' : ''
        }`}
      >
        <div className="mx-auto flex max-w-[1200px] flex-col items-center justify-between gap-6 px-5 sm:flex-row sm:px-8">
          <div className="text-center sm:text-left">
            <p className="font-serif text-xl font-semibold text-[#FAF6EE]">
              Café Verano
            </p>
            <p className="mt-1 text-xs text-[#B8AFA3]">
              {CAFE_INFO.tagline} · Tilakwadi, Belagavi
            </p>
          </div>

          <nav
            aria-label="Footer"
            className="flex flex-wrap items-center justify-center gap-6 text-xs font-medium text-[#B8AFA3]"
          >
            {['home', 'menu', 'story', 'gallery', 'contact'].map((sec) => (
              <a
                key={sec}
                href={`#${sec}`}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(sec);
                }}
                className="capitalize transition-colors hover:text-[#E8C574] whitespace-nowrap"
              >
                {sec === 'story' ? 'Our Story' : sec}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-4 text-xs text-[#B8AFA3]/80">
            <span>© {new Date().getFullYear()} Café Verano</span>
            <span aria-hidden="true">·</span>
            <button
              type="button"
              onClick={isAdmin ? onManageGallery : onOpenAdminLogin}
              className="inline-flex items-center gap-1.5 text-[#B8AFA3] transition-colors hover:text-[#E8C574] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37] rounded"
            >
              <Lock className="h-3 w-3 text-[#D4AF37]" />
              <span>{isAdmin ? 'Admin Panel' : 'Admin'}</span>
            </button>
          </div>
        </div>
      </footer>

      {/* GALLERY LIGHTBOX MODAL */}
      <AnimatePresence>
        {selectedPhoto && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedPhoto(null)}
            className="fixed inset-0 z-[70] flex items-center justify-center bg-black/85 p-4 sm:p-6 backdrop-blur-sm"
            role="dialog"
            aria-modal="true"
            aria-label={selectedPhoto.title}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 10 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-2xl overflow-hidden rounded-3xl border border-[#D4AF37]/30 bg-[#1A1816] shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setSelectedPhoto(null)}
                aria-label="Close photo preview"
                className="absolute top-4 right-4 z-10 inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#FAF6EE]/25 bg-[#11100F]/80 text-[#FAF6EE] hover:border-[#D4AF37] transition-colors cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>

              <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#11100F]">
                {selectedPhoto.isCroppedHero ? (
                  <img
                    src={selectedPhoto.image}
                    alt={selectedPhoto.title}
                    referrerPolicy="no-referrer"
                    className="absolute max-w-none select-none object-cover"
                    style={{
                      width: '198%',
                      height: '146%',
                      left: '-86%',
                      top: '-22%',
                    }}
                  />
                ) : (
                  <img
                    src={selectedPhoto.image}
                    alt={selectedPhoto.title}
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover"
                  />
                )}
              </div>

              <div className="flex flex-col gap-4 p-6 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <p className="text-xs font-medium text-[#E8C574]">
                    {selectedPhoto.category} · {CAFE_INFO.instagramHandle}
                  </p>
                  <h3 className="mt-1 font-serif text-2xl font-semibold text-[#FAF6EE]">
                    {selectedPhoto.title}
                  </h3>
                  <p className="mt-1 text-sm text-[#B8AFA3]">
                    {selectedPhoto.caption}
                  </p>
                </div>

                <a
                  href={INSTAGRAM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold gold-btn whitespace-nowrap shrink-0"
                >
                  <Instagram className="h-4 w-4" />
                  <span>View on Instagram</span>
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
