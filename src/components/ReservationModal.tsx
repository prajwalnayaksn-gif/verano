import { AnimatePresence, motion } from 'framer-motion';
import {
  Armchair,
  Calendar,
  CheckCircle2,
  Clock,
  Users,
  X,
} from 'lucide-react';
import type { ReservationData } from './MenuAndReservationSection';
import { CAFE_INFO } from '../data/cafeData';

interface ReservationModalProps {
  reservation: ReservationData | null;
  onClose: () => void;
}

export default function ReservationModal({
  reservation,
  onClose,
}: ReservationModalProps) {
  return (
    <AnimatePresence>
      {reservation && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby="res-modal-title"
          className="fixed inset-0 z-[80] flex items-center justify-center bg-black/82 p-4 backdrop-blur-sm"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.93, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 10 }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-md rounded-3xl border border-[#D4AF37]/30 bg-[#1A1816] p-7 sm:p-8 shadow-2xl"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close confirmation"
              className="absolute top-4 right-4 inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#FAF6EE]/18 text-[#B8AFA3] hover:border-[#D4AF37] hover:text-[#FAF6EE] transition-colors cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#D4AF37]/14 text-[#D4AF37]">
              <CheckCircle2 className="h-6 w-6" />
            </div>

            <h3
              id="res-modal-title"
              className="mt-4 font-serif text-2xl font-semibold text-[#FAF6EE]"
            >
              Table Reserved Under the Stars
            </h3>
            <p className="mt-1.5 text-sm text-[#B8AFA3]">
              We look forward to welcoming {reservation.guestName} at{' '}
              {CAFE_INFO.name}, Tilakwadi.
            </p>

            <div className="mt-6 space-y-3 rounded-2xl border border-[#D4AF37]/20 bg-[#11100F]/85 p-4 text-sm">
              <div className="flex items-center justify-between text-[#B8AFA3]">
                <span>Reference</span>
                <span className="font-mono font-semibold text-[#E8C574]">
                  {reservation.id}
                </span>
              </div>
              <div className="flex items-center justify-between text-[#FAF6EE]/90">
                <span className="flex items-center gap-2 text-[#B8AFA3]">
                  <Users className="h-4 w-4 text-[#D4AF37]" />
                  Guests
                </span>
                <span>{reservation.guests}</span>
              </div>
              <div className="flex items-center justify-between text-[#FAF6EE]/90">
                <span className="flex items-center gap-2 text-[#B8AFA3]">
                  <Calendar className="h-4 w-4 text-[#D4AF37]" />
                  Date
                </span>
                <span className="tabular-nums">{reservation.date}</span>
              </div>
              <div className="flex items-center justify-between text-[#FAF6EE]/90">
                <span className="flex items-center gap-2 text-[#B8AFA3]">
                  <Clock className="h-4 w-4 text-[#D4AF37]" />
                  Time
                </span>
                <span className="tabular-nums">{reservation.time}</span>
              </div>
              <div className="flex items-center justify-between text-[#FAF6EE]/90">
                <span className="flex items-center gap-2 text-[#B8AFA3]">
                  <Armchair className="h-4 w-4 text-[#D4AF37]" />
                  Seating
                </span>
                <span>{reservation.seating}</span>
              </div>
              {reservation.specialRequest && (
                <div className="border-t border-[#FAF6EE]/10 pt-2.5 text-xs text-[#B8AFA3]">
                  <span className="font-medium text-[#FAF6EE]">Note: </span>
                  {reservation.specialRequest}
                </div>
              )}
            </div>

            <p className="mt-4 text-center text-xs text-[#B8AFA3]">
              Saved locally on your device · Zero booking fees
              {reservation.phone ? ` · SMS preview for ${reservation.phone}` : ''}
            </p>

            <button
              type="button"
              onClick={onClose}
              className="mt-6 w-full rounded-xl py-3 text-sm font-semibold gold-btn cursor-pointer"
            >
              Done
            </button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
