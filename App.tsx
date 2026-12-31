import { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'framer-motion';
import {
  CheckCircle2,
  Image as ImageIcon,
  LogOut,
  ShieldCheck,
  UtensilsCrossed,
} from 'lucide-react';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import StoryShowcaseSection from './components/StoryShowcaseSection';
import MenuAndReservationSection, {
  type ReservationData,
} from './components/MenuAndReservationSection';
import GalleryLocationSection from './components/GalleryLocationSection';
import ReservationModal from './components/ReservationModal';
import AdminLoginModal from './components/AdminLoginModal';
import AdminDashboardModal, {
  type AdminTab,
} from './components/AdminDashboardModal';
import {
  GALLERY_ITEMS as DEFAULT_GALLERY_ITEMS,
  MENU_ITEMS as DEFAULT_MENU_ITEMS,
  type GalleryItem,
  type MenuItem,
} from './data/cafeData';

const RES_STORAGE_KEY = 'cafe-verano-latest-reservation';
const MENU_STORAGE_KEY = 'cafe-verano-menu-v2';
const GALLERY_STORAGE_KEY = 'cafe-verano-gallery-v2';

function loadStoredArray<T>(key: string, fallback: T[]): T[] {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) && parsed.length > 0 ? (parsed as T[]) : fallback;
  } catch {
    return fallback;
  }
}

export default function App() {
  const [activeSection, setActiveSection] = useState('home');
  const [specialRequest, setSpecialRequest] = useState('');
  const [confirmedModal, setConfirmedModal] = useState<ReservationData | null>(
    null
  );
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Dynamic CMS edits persist in localStorage across refreshes
  const [menuItems, setMenuItems] = useState<MenuItem[]>(() =>
    loadStoredArray(MENU_STORAGE_KEY, DEFAULT_MENU_ITEMS)
  );
  const [galleryItems, setGalleryItems] = useState<GalleryItem[]>(() =>
    loadStoredArray(GALLERY_STORAGE_KEY, DEFAULT_GALLERY_ITEMS)
  );

  // Admin auth state is STRICTLY in memory — never persisted to localStorage or sessionStorage
  const [isAdminAuthenticated, setIsAdminAuthenticated] = useState(false);
  const [adminLoginOpen, setAdminLoginOpen] = useState(false);
  const [dashboardOpen, setDashboardOpen] = useState(false);
  const [dashboardTab, setDashboardTab] = useState<AdminTab>('menu');
  const [editingMenuId, setEditingMenuId] = useState<string | null>(null);

  const [lastReservation, setLastReservation] =
    useState<ReservationData | null>(() => {
      try {
        const saved = localStorage.getItem(RES_STORAGE_KEY);
        return saved ? (JSON.parse(saved) as ReservationData) : null;
      } catch {
        return null;
      }
    });

  // Clean up any legacy persisted admin key from previous versions
  useEffect(() => {
    try {
      localStorage.removeItem('cafe-verano-admin-active');
      sessionStorage.removeItem('cafe-verano-admin-active');
    } catch {
      // ignore
    }
  }, []);

  const logoutAdmin = useCallback((message?: string) => {
    setIsAdminAuthenticated(false);
    setDashboardOpen(false);
    setEditingMenuId(null);
    if (message) {
      setToastMessage(message);
    }
  }, []);

  const navigateTo = useCallback(
    (sectionId: string) => {
      // Auto-logout whenever navigating back to Home (nav link, logo, or footer link)
      if (sectionId === 'home' && isAdminAuthenticated) {
        logoutAdmin('Signed out of Admin Mode upon returning Home.');
      }

      const target = document.getElementById(sectionId);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
      setActiveSection(sectionId === 'reserve' ? 'menu' : sectionId);
    },
    [isAdminAuthenticated, logoutAdmin]
  );

  // Scroll spy for smooth active nav underline
  useEffect(() => {
    const sectionIds = ['home', 'story', 'menu', 'gallery', 'contact'];
    const handleScroll = () => {
      const scrollPos = window.scrollY + window.innerHeight * 0.32;
      let current = 'home';
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= scrollPos) {
          current = id;
        }
      }
      setActiveSection(current);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Dismiss toast automatically
  useEffect(() => {
    if (!toastMessage) return;
    const t = window.setTimeout(() => setToastMessage(null), 4200);
    return () => window.clearTimeout(t);
  }, [toastMessage]);

  const handleSaveMenu = useCallback((items: MenuItem[]) => {
    setMenuItems(items);
    try {
      localStorage.setItem(MENU_STORAGE_KEY, JSON.stringify(items));
    } catch {
      setToastMessage('Storage full — try a smaller image file.');
    }
  }, []);

  const handleSaveGallery = useCallback((items: GalleryItem[]) => {
    setGalleryItems(items);
    try {
      localStorage.setItem(GALLERY_STORAGE_KEY, JSON.stringify(items));
    } catch {
      setToastMessage('Storage full — try a smaller image file.');
    }
  }, []);

  const handleResetDefaults = useCallback(() => {
    setMenuItems(DEFAULT_MENU_ITEMS);
    setGalleryItems(DEFAULT_GALLERY_ITEMS);
    try {
      localStorage.removeItem(MENU_STORAGE_KEY);
      localStorage.removeItem(GALLERY_STORAGE_KEY);
    } catch {
      // ignore
    }
    setToastMessage('Restored default Café Verano menu and gallery.');
  }, []);

  const handleAdminLoginSuccess = useCallback(() => {
    setIsAdminAuthenticated(true);
    setAdminLoginOpen(false);
    setEditingMenuId(null);
    setDashboardTab('menu');
    setDashboardOpen(true);
    setToastMessage('Admin Mode Active — live editing unlocked.');
  }, []);

  const handleCloseDashboardAndLogout = useCallback(() => {
    logoutAdmin('Changes saved. Signed out of Admin Mode.');
    const homeEl = document.getElementById('home');
    homeEl?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    setActiveSection('home');
  }, [logoutAdmin]);

  const handleOpenMenuEditor = useCallback((itemId: string | null) => {
    setEditingMenuId(itemId);
    setDashboardTab('menu');
    setDashboardOpen(true);
  }, []);

  const handleOpenGalleryEditor = useCallback(() => {
    setEditingMenuId(null);
    setDashboardTab('gallery');
    setDashboardOpen(true);
  }, []);

  const handleReserveDish = useCallback((dishName: string) => {
    setSpecialRequest(`Excited to try ${dishName}`);
    const reserveEl = document.getElementById('reserve');
    reserveEl?.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }, []);

  const handleConfirmReservation = useCallback((reservation: ReservationData) => {
    setLastReservation(reservation);
    setConfirmedModal(reservation);
    setToastMessage(
      `Table confirmed for ${reservation.guests} at ${reservation.time} (${reservation.id})`
    );
    try {
      localStorage.setItem(RES_STORAGE_KEY, JSON.stringify(reservation));
    } catch {
      // ignore
    }
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen w-full bg-[#11100F] text-[#FAF6EE]">
        <Navbar activeSection={activeSection} onNavigate={navigateTo} />

        <main>
          <HeroSection
            onExploreMenu={() => navigateTo('menu')}
            onBookTable={() => navigateTo('reserve')}
          />

          <StoryShowcaseSection onReserveDish={handleReserveDish} />

          <MenuAndReservationSection
            menuItems={menuItems}
            isAdmin={isAdminAuthenticated}
            onAdminEditItem={handleOpenMenuEditor}
            specialRequest={specialRequest}
            onSpecialRequestChange={setSpecialRequest}
            onConfirmReservation={handleConfirmReservation}
            lastReservation={lastReservation}
          />

          <GalleryLocationSection
            galleryItems={galleryItems}
            isAdmin={isAdminAuthenticated}
            onNavigate={navigateTo}
            onOpenAdminLogin={() => setAdminLoginOpen(true)}
            onManageGallery={handleOpenGalleryEditor}
          />
        </main>

        <ReservationModal
          reservation={confirmedModal}
          onClose={() => setConfirmedModal(null)}
        />

        <AdminLoginModal
          open={adminLoginOpen}
          onClose={() => setAdminLoginOpen(false)}
          onSuccess={handleAdminLoginSuccess}
        />

        <AdminDashboardModal
          open={dashboardOpen}
          initialTab={dashboardTab}
          editingMenuId={editingMenuId}
          menuItems={menuItems}
          galleryItems={galleryItems}
          onClose={handleCloseDashboardAndLogout}
          onSaveMenu={handleSaveMenu}
          onSaveGallery={handleSaveGallery}
          onResetDefaults={handleResetDefaults}
          onNotify={setToastMessage}
        />

        {/* Floating Admin Mode Active Bar (visible only while authenticated in memory) */}
        <AnimatePresence>
          {isAdminAuthenticated && (
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 24 }}
              transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
              className="fixed bottom-4 left-1/2 z-[65] flex w-[calc(100%-2rem)] max-w-fit -translate-x-1/2 flex-wrap items-center justify-center gap-2 sm:gap-3 rounded-2xl sm:rounded-full border border-[#D4AF37]/45 bg-[#1A1816]/95 px-4 py-2.5 shadow-[0_18px_48px_-10px_rgba(0,0,0,0.92)] backdrop-blur-md"
            >
              <span className="inline-flex items-center gap-1.5 pr-1 text-xs font-semibold text-[#E8C574] whitespace-nowrap">
                <ShieldCheck className="h-4 w-4 text-[#D4AF37]" />
                <span>Admin Mode Active</span>
              </span>

              <span
                aria-hidden="true"
                className="hidden sm:block h-4 w-px bg-[#FAF6EE]/16"
              />

              <button
                type="button"
                onClick={() => handleOpenMenuEditor(null)}
                className="inline-flex items-center gap-1.5 rounded-full bg-[#D4AF37]/16 px-3 py-1.5 text-xs font-medium text-[#FAF6EE] hover:bg-[#D4AF37] hover:text-[#11100F] transition-colors whitespace-nowrap cursor-pointer"
              >
                <UtensilsCrossed className="h-3.5 w-3.5" />
                <span>Manage Menu</span>
              </button>

              <button
                type="button"
                onClick={handleOpenGalleryEditor}
                className="inline-flex items-center gap-1.5 rounded-full bg-[#D4AF37]/16 px-3 py-1.5 text-xs font-medium text-[#FAF6EE] hover:bg-[#D4AF37] hover:text-[#11100F] transition-colors whitespace-nowrap cursor-pointer"
              >
                <ImageIcon className="h-3.5 w-3.5" />
                <span>Manage Gallery</span>
              </button>

              <button
                type="button"
                onClick={() => logoutAdmin('Exited Admin Mode safely.')}
                className="inline-flex items-center gap-1.5 rounded-full border border-[#FAF6EE]/18 px-3 py-1.5 text-xs font-medium text-[#B8AFA3] hover:border-red-400/60 hover:text-red-300 transition-colors whitespace-nowrap cursor-pointer"
              >
                <LogOut className="h-3.5 w-3.5" />
                <span>Logout</span>
              </button>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Subtle Bottom-Right Toast */}
        <AnimatePresence>
          {toastMessage && (
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 12 }}
              transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
              role="status"
              aria-live="polite"
              className={`fixed right-5 z-[95] flex max-w-sm items-center gap-2.5 rounded-2xl border border-[#D4AF37]/40 bg-[#1A1816]/96 px-4 py-3 text-xs sm:text-sm text-[#FAF6EE] shadow-2xl ${
                isAdminAuthenticated ? 'bottom-20' : 'bottom-5'
              }`}
            >
              <CheckCircle2 className="h-4 w-4 text-[#D4AF37] shrink-0" />
              <span>{toastMessage}</span>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </MotionConfig>
  );
}
