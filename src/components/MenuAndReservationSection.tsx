import {
  useRef,
  useState,
  type FormEvent,
  type MouseEvent as ReactMouseEvent,
} from 'react';
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useSpring,
  useTransform,
} from 'framer-motion';
import {
  Armchair,
  Calendar,
  CheckCircle2,
  Clock,
  Coffee,
  Pencil,
  Sparkles,
  Users,
} from 'lucide-react';
import {
  MENU_CATEGORIES,
  type MenuCategory,
  type MenuItem,
} from '../data/cafeData';

export interface ReservationData {
  id: string;
  guests: string;
  date: string;
  time: string;
  seating: 'Outdoor Starlight Patio' | 'Cozy Indoor Lounge';
  guestName: string;
  phone: string;
  specialRequest: string;
  createdAt: string;
}

interface MenuAndReservationSectionProps {
  menuItems: MenuItem[];
  isAdmin: boolean;
  onAdminEditItem: (itemId: string) => void;
  specialRequest: string;
  onSpecialRequestChange: (value: string) => void;
  onConfirmReservation: (reservation: ReservationData) => void;
  lastReservation: ReservationData | null;
}

const TIME_SLOTS = ['6:30 PM', '8:00 PM', '9:30 PM'] as const;
const SEATING_OPTIONS: Array<'Outdoor Starlight Patio' | 'Cozy Indoor Lounge'> = [
  'Outdoor Starlight Patio',
  'Cozy Indoor Lounge',
];

function getTodayIso(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

interface TiltMenuCardProps {
  item: MenuItem;
  index: number;
  isAdmin: boolean;
  onAdminEdit: (id: string) => void;
  onAddNote: (dishName: string) => void;
}

function TiltMenuCard({
  item,
  index,
  isAdmin,
  onAdminEdit,
  onAddNote,
}: TiltMenuCardProps) {
  const cardRef = useRef<HTMLElement>(null);
  const [imgFailed, setImgFailed] = useState(false);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [5.5, -5.5]), {
    stiffness: 260,
    damping: 22,
  });
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-5.5, 5.5]), {
    stiffness: 260,
    damping: 22,
  });

  const handleMouseMove = (e: ReactMouseEvent<HTMLElement>) => {
    const rect = cardRef.current?.getBoundingClientRect();
    if (!rect) return;
    mouseX.set((e.clientX - rect.left) / rect.width - 0.5);
    mouseY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <motion.article
      ref={cardRef}
      layout
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.96 }}
      transition={{
        duration: 0.35,
        delay: Math.min(index * 0.04, 0.2),
        ease: [0.16, 1, 0.3, 1],
      }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        rotateX,
        rotateY,
        transformPerspective: 900,
      }}
      className="group relative flex flex-col overflow-hidden rounded-2xl border border-[#D4AF37]/20 bg-[#1A1816]/88 transition-colors duration-200 hover:border-[#D4AF37]/50 hover:shadow-[0_22px_50px_-18px_rgba(0,0,0,0.85)]"
    >
      {isAdmin && (
        <button
          type="button"
          onClick={() => onAdminEdit(item.id)}
          aria-label={`Edit ${item.name}`}
          className="absolute top-3 right-3 z-20 inline-flex items-center gap-1 rounded-full border border-[#D4AF37]/50 bg-[#11100F]/90 px-3 py-1 text-[11px] font-semibold text-[#E8C574] shadow-lg hover:bg-[#D4AF37] hover:text-[#11100F] transition-colors cursor-pointer"
        >
          <Pencil className="h-3 w-3" />
          <span>Edit</span>
        </button>
      )}

      {/* Dish Image with resilient CSS fallback */}
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#141210]">
        {!imgFailed ? (
          <img
            src={item.image}
            alt={item.name}
            loading="lazy"
            referrerPolicy="no-referrer"
            onError={() => setImgFailed(true)}
            className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-gradient-to-br from-[#24201A] to-[#11100F] p-4 text-center">
            <Coffee className="h-7 w-7 text-[#D4AF37]" />
            <span className="font-serif text-base text-[#FAF6EE]">
              {item.name}
            </span>
          </div>
        )}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#1A1816]/90 via-transparent to-transparent"
        />
      </div>

      {/* Card Body with Zero-Pill Unboxed Metadata */}
      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-start justify-between gap-3">
          <h4 className="font-serif text-lg font-semibold leading-snug text-[#FAF6EE]">
            {item.name}
          </h4>
          <span className="text-base font-semibold text-[#E8C574] tabular-nums shrink-0">
            ₹{item.price}
          </span>
        </div>

        <p className="mt-1.5 text-xs text-[#B8AFA3]">
          <span>{item.diet}</span>
          <span aria-hidden="true" className="mx-1.5">
            ·
          </span>
          <span>{item.prepNote}</span>
          {item.tag && (
            <>
              <span aria-hidden="true" className="mx-1.5">
                ·
              </span>
              <span className="text-[#E8C574]">{item.tag}</span>
            </>
          )}
        </p>

        <p className="mt-3 flex-1 text-sm leading-relaxed text-[#B8AFA3]">
          {item.description}
        </p>

        <button
          type="button"
          onClick={() => onAddNote(item.name)}
          className="mt-4 inline-flex w-fit items-center text-xs font-medium text-[#D4AF37] underline-offset-4 hover:text-[#E8C574] hover:underline transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37] rounded"
        >
          Request for your table
        </button>
      </div>
    </motion.article>
  );
}

export default function MenuAndReservationSection({
  menuItems,
  isAdmin,
  onAdminEditItem,
  specialRequest,
  onSpecialRequestChange,
  onConfirmReservation,
  lastReservation,
}: MenuAndReservationSectionProps) {
  const [selectedCategory, setSelectedCategory] = useState<MenuCategory>('All');
  const [guests, setGuests] = useState('2 Guests');
  const [date, setDate] = useState<string>(getTodayIso);
  const [timeSlot, setTimeSlot] = useState<string>('8:00 PM');
  const [seating, setSeating] = useState<
    'Outdoor Starlight Patio' | 'Cozy Indoor Lounge'
  >('Outdoor Starlight Patio');
  const [guestName, setGuestName] = useState('');
  const [phone, setPhone] = useState('');
  const [formError, setFormError] = useState<string | null>(null);

  const filteredItems =
    selectedCategory === 'All'
      ? menuItems
      : menuItems.filter((item) => item.category === selectedCategory);

  const handleRequestDish = (dishName: string) => {
    const note = `Would love to order ${dishName}`;
    onSpecialRequestChange(
      specialRequest.trim().length === 0
        ? note
        : specialRequest.includes(dishName)
        ? specialRequest
        : `${specialRequest.trim()}, ${dishName}`
    );
    const reserveEl = document.getElementById('reserve');
    reserveEl?.scrollIntoView({ behavior: 'smooth', block: 'center' });
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setFormError(null);

    if (!date) {
      setFormError('Please pick a date for your visit.');
      return;
    }

    const cleanedPhone = phone.replace(/\s+/g, '');
    if (cleanedPhone && !/^[+]?[\d-]{8,15}$/.test(cleanedPhone)) {
      setFormError('Please enter a valid phone number or leave it blank.');
      return;
    }

    const reservation: ReservationData = {
      id: `CV-${Math.floor(1000 + Math.random() * 9000)}`,
      guests,
      date,
      time: timeSlot,
      seating,
      guestName: guestName.trim() || 'Guest',
      phone: cleanedPhone,
      specialRequest: specialRequest.trim(),
      createdAt: new Date().toISOString(),
    };

    onConfirmReservation(reservation);
    setGuestName('');
    setPhone('');
    onSpecialRequestChange('');
  };

  return (
    <section
      id="menu"
      className="relative w-full bg-[#11100F] py-20 sm:py-28"
    >
      <div
        aria-hidden="true"
        className="mx-auto mb-16 sm:mb-20 h-px max-w-[1200px] bg-gradient-to-r from-transparent via-[#D4AF37]/25 to-transparent"
      />

      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        {/* Centered Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="mx-auto max-w-2xl text-center"
        >
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#E8C574]">
            Explore &amp; Experience
          </p>
          <h2 className="mt-3 font-serif text-[clamp(2rem,3.8vw,3.15rem)] font-semibold leading-[1.12] text-[#FAF6EE] text-balance">
            Crafted Menu &amp; Reservations
          </h2>
          <p className="mt-3.5 text-base text-[#B8AFA3]">
            Indulge in handcrafted flavors and secure your evening under the
            starlight.
          </p>
        </motion.div>

        {/* 2-Column Split Grid (65% Left / 35% Right on desktop) */}
        <div className="mt-14 grid grid-cols-1 items-start gap-10 lg:grid-cols-[1.85fr_1fr] lg:gap-9">
          {/* LEFT COLUMN: Interactive Signature Menu */}
          <div>
            <div className="flex flex-col gap-5 border-b border-[#D4AF37]/15 pb-6">
              <div>
                <h3 className="font-serif text-2xl sm:text-[26px] font-semibold text-[#FAF6EE]">
                  Signature Menu
                </h3>
                <p className="mt-1 text-sm text-[#B8AFA3]">
                  Artisan creations prepared daily
                </p>
              </div>

              {/* Category Filter Controls */}
              <div
                role="tablist"
                aria-label="Menu categories"
                className="flex flex-wrap items-center gap-2"
              >
                {MENU_CATEGORIES.map((category) => {
                  const isActive = selectedCategory === category;
                  return (
                    <button
                      key={category}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setSelectedCategory(category)}
                      className={`rounded-full px-4 py-2 text-xs sm:text-[13px] font-medium whitespace-nowrap shrink-0 transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37] ${
                        isActive
                          ? 'bg-gradient-to-r from-[#D4AF37] to-[#E8C574] text-[#11100F] font-semibold shadow-[0_6px_18px_-6px_rgba(212,175,55,0.48)]'
                          : 'border border-[#FAF6EE]/14 bg-[#1A1816]/80 text-[#B8AFA3] hover:border-[#D4AF37]/45 hover:text-[#FAF6EE]'
                      }`}
                    >
                      {category}
                    </button>
                  );
                })}
              </div>
            </div>

            {filteredItems.length === 0 ? (
              <div className="mt-8 rounded-2xl border border-[#D4AF37]/18 bg-[#1A1816]/60 p-10 text-center">
                <p className="font-serif text-xl text-[#FAF6EE]">
                  No items in {selectedCategory} yet
                </p>
                <p className="mt-2 text-sm text-[#B8AFA3]">
                  Try another category or add a new dish in Admin Mode.
                </p>
              </div>
            ) : (
              <motion.div
                layout
                className="mt-7 grid grid-cols-1 gap-5 sm:grid-cols-2"
              >
                <AnimatePresence mode="popLayout">
                  {filteredItems.map((item, idx) => (
                    <TiltMenuCard
                      key={item.id}
                      item={item}
                      index={idx}
                      isAdmin={isAdmin}
                      onAdminEdit={onAdminEditItem}
                      onAddNote={handleRequestDish}
                    />
                  ))}
                </AnimatePresence>
              </motion.div>
            )}
          </div>

          {/* RIGHT COLUMN: Interactive "Reserve a Table" Card */}
          <motion.aside
            id="reserve"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
            className="glass-surface rounded-3xl p-6 sm:p-7 lg:sticky lg:top-24 shadow-[0_28px_65px_-22px_rgba(0,0,0,0.9)]"
          >
            <h3 className="font-serif text-2xl sm:text-[26px] font-semibold text-[#FAF6EE]">
              Reserve a Table
            </h3>
            <p className="mt-1 text-sm text-[#B8AFA3]">
              Secure your spot for tonight or upcoming days
            </p>

            <form onSubmit={handleSubmit} className="mt-6 space-y-5" noValidate>
              {/* Guests & Date Row */}
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
                <div>
                  <label
                    htmlFor="res-guests"
                    className="mb-1.5 flex items-center gap-1.5 text-xs font-medium text-[#FAF6EE]/88"
                  >
                    <Users className="h-3.5 w-3.5 text-[#D4AF37]" />
                    <span>Guests</span>
                  </label>
                  <select
                    id="res-guests"
                    value={guests}
                    onChange={(e) => setGuests(e.target.value)}
                    className="w-full rounded-xl border border-[#FAF6EE]/14 bg-[#11100F]/92 px-3.5 py-2.5 text-sm text-[#FAF6EE] transition-colors focus:border-[#D4AF37] focus:outline-none cursor-pointer"
                  >
                    <option value="2 Guests">2 Guests</option>
                    <option value="4 Guests">4 Guests</option>
                    <option value="6+ Group">6+ Group</option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="res-date"
                    className="mb-1.5 flex items-center gap-1.5 text-xs font-medium text-[#FAF6EE]/88"
                  >
                    <Calendar className="h-3.5 w-3.5 text-[#D4AF37]" />
                    <span>Date</span>
                  </label>
                  <input
                    id="res-date"
                    type="date"
                    min={getTodayIso()}
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className="w-full rounded-xl border border-[#FAF6EE]/14 bg-[#11100F]/92 px-3.5 py-2.5 text-sm text-[#FAF6EE] transition-colors focus:border-[#D4AF37] focus:outline-none [color-scheme:dark] tabular-nums"
                  />
                </div>
              </div>

              {/* Select Time Clickable Pills */}
              <div>
                <span className="mb-2 flex items-center gap-1.5 text-xs font-medium text-[#FAF6EE]/88">
                  <Clock className="h-3.5 w-3.5 text-[#D4AF37]" />
                  <span>Select Time</span>
                </span>
                <div className="grid grid-cols-3 gap-2">
                  {TIME_SLOTS.map((slot) => {
                    const isActive = timeSlot === slot;
                    return (
                      <button
                        key={slot}
                        type="button"
                        onClick={() => setTimeSlot(slot)}
                        className={`rounded-xl py-2.5 text-xs font-semibold tabular-nums whitespace-nowrap transition-all duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37] ${
                          isActive
                            ? 'bg-gradient-to-r from-[#D4AF37] to-[#E8C574] text-[#11100F] shadow-[0_6px_16px_-6px_rgba(212,175,55,0.48)]'
                            : 'border border-[#FAF6EE]/14 bg-[#11100F]/70 text-[#B8AFA3] hover:border-[#D4AF37]/50 hover:text-[#FAF6EE]'
                        }`}
                      >
                        {slot}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Seating Area Selector */}
              <div>
                <span className="mb-2 flex items-center gap-1.5 text-xs font-medium text-[#FAF6EE]/88">
                  <Armchair className="h-3.5 w-3.5 text-[#D4AF37]" />
                  <span>Seating Area</span>
                </span>
                <div className="grid grid-cols-1 gap-2">
                  {SEATING_OPTIONS.map((area) => {
                    const isSelected = seating === area;
                    return (
                      <button
                        key={area}
                        type="button"
                        onClick={() => setSeating(area)}
                        className={`flex items-center justify-between rounded-xl border px-3.5 py-2.5 text-left text-sm transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37] ${
                          isSelected
                            ? 'border-[#D4AF37] bg-[#D4AF37]/12 text-[#FAF6EE]'
                            : 'border-[#FAF6EE]/12 bg-[#11100F]/65 text-[#B8AFA3] hover:border-[#D4AF37]/40 hover:text-[#FAF6EE]'
                        }`}
                      >
                        <span>{area}</span>
                        {isSelected && (
                          <CheckCircle2 className="h-4 w-4 text-[#E8C574] shrink-0" />
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Name & WhatsApp Number */}
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
                <div>
                  <label
                    htmlFor="res-name"
                    className="mb-1.5 block text-xs font-medium text-[#FAF6EE]/88"
                  >
                    Your Name
                  </label>
                  <input
                    id="res-name"
                    type="text"
                    placeholder="e.g. Aarav"
                    value={guestName}
                    onChange={(e) => setGuestName(e.target.value)}
                    className="w-full rounded-xl border border-[#FAF6EE]/14 bg-[#11100F]/92 px-3.5 py-2.5 text-sm text-[#FAF6EE] placeholder:text-[#787066] transition-colors focus:border-[#D4AF37] focus:outline-none"
                  />
                </div>
                <div>
                  <label
                    htmlFor="res-phone"
                    className="mb-1.5 block text-xs font-medium text-[#FAF6EE]/88"
                  >
                    WhatsApp / Phone
                  </label>
                  <input
                    id="res-phone"
                    type="tel"
                    placeholder="+91 98..."
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full rounded-xl border border-[#FAF6EE]/14 bg-[#11100F]/92 px-3.5 py-2.5 text-sm text-[#FAF6EE] placeholder:text-[#787066] transition-colors focus:border-[#D4AF37] focus:outline-none tabular-nums"
                  />
                </div>
              </div>

              {/* Special Request */}
              <div>
                <label
                  htmlFor="res-request"
                  className="mb-1.5 block text-xs font-medium text-[#FAF6EE]/88"
                >
                  Special Request (Optional)
                </label>
                <textarea
                  id="res-request"
                  rows={2}
                  placeholder="Birthday setup, corner starlight table, or favorite dish..."
                  value={specialRequest}
                  onChange={(e) => onSpecialRequestChange(e.target.value)}
                  className="w-full resize-none rounded-xl border border-[#FAF6EE]/14 bg-[#11100F]/92 px-3.5 py-2.5 text-sm text-[#FAF6EE] placeholder:text-[#787066] transition-colors focus:border-[#D4AF37] focus:outline-none"
                />
              </div>

              {formError && (
                <p
                  role="alert"
                  className="rounded-lg border border-amber-500/40 bg-amber-500/10 px-3 py-2 text-xs text-amber-200"
                >
                  {formError}
                </p>
              )}

              <button
                type="submit"
                className="w-full rounded-xl py-3.5 text-sm font-semibold gold-btn cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FAF6EE]"
              >
                Confirm Reservation
              </button>
            </form>

            <p className="mt-4 flex items-center justify-center gap-1.5 text-center text-[11px] leading-snug text-[#B8AFA3]">
              <Sparkles className="h-3 w-3 text-[#D4AF37] shrink-0" />
              <span>
                No booking fees · Instant confirmation via WhatsApp &amp; SMS
              </span>
            </p>

            {lastReservation && (
              <div className="mt-5 border-t border-[#D4AF37]/20 pt-4 text-xs text-[#FAF6EE]/85">
                <p className="font-medium text-[#E8C574]">
                  Last saved booking · {lastReservation.id}
                </p>
                <p className="mt-1 tabular-nums text-[#B8AFA3]">
                  {lastReservation.guests} · {lastReservation.date} at{' '}
                  {lastReservation.time}
                </p>
                <p className="mt-0.5 text-[#B8AFA3]">
                  {lastReservation.seating}
                </p>
              </div>
            )}
          </motion.aside>
        </div>
      </div>
    </section>
  );
}
