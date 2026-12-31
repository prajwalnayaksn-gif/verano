import { useEffect, useState, type ChangeEvent, type FormEvent } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowDown,
  ArrowUp,
  Image as ImageIcon,
  Pencil,
  Plus,
  RotateCcw,
  Trash2,
  Upload,
  UtensilsCrossed,
  X,
} from 'lucide-react';
import type { GalleryItem, MenuCategory, MenuItem } from '../data/cafeData';

export type AdminTab = 'menu' | 'gallery';

interface AdminDashboardModalProps {
  open: boolean;
  initialTab: AdminTab;
  editingMenuId: string | null;
  menuItems: MenuItem[];
  galleryItems: GalleryItem[];
  onClose: () => void;
  onSaveMenu: (items: MenuItem[]) => void;
  onSaveGallery: (items: GalleryItem[]) => void;
  onResetDefaults: () => void;
  onNotify: (msg: string) => void;
}

const EDITABLE_CATEGORIES: Array<Exclude<MenuCategory, 'All'>> = [
  'Shakes & Coffee',
  'Burgers & Subs',
  'Pizza & Pasta',
  'Snacks & Desserts',
];

export default function AdminDashboardModal({
  open,
  initialTab,
  editingMenuId,
  menuItems,
  galleryItems,
  onClose,
  onSaveMenu,
  onSaveGallery,
  onResetDefaults,
  onNotify,
}: AdminDashboardModalProps) {
  const [activeTab, setActiveTab] = useState<AdminTab>(initialTab);

  // Menu form state
  const [editItemId, setEditItemId] = useState<string | null>(null);
  const [dishName, setDishName] = useState('');
  const [dishCategory, setDishCategory] =
    useState<Exclude<MenuCategory, 'All'>>('Shakes & Coffee');
  const [dishPrice, setDishPrice] = useState('160');
  const [dishDiet, setDishDiet] = useState<'Veg' | 'Non-Veg'>('Veg');
  const [dishPrep, setDishPrep] = useState('Freshly prepared');
  const [dishTag, setDishTag] = useState('');
  const [dishDesc, setDishDesc] = useState('');
  const [dishImage, setDishImage] = useState('');
  const [dishError, setDishError] = useState<string | null>(null);

  // Gallery form state
  const [editPhotoId, setEditPhotoId] = useState<string | null>(null);
  const [photoTitle, setPhotoTitle] = useState('');
  const [photoCaption, setPhotoCaption] = useState('');
  const [photoCategory, setPhotoCategory] = useState('Ambiance');
  const [photoAspect, setPhotoAspect] = useState('aspect-[4/3]');
  const [photoImage, setPhotoImage] = useState('');
  const [photoError, setPhotoError] = useState<string | null>(null);

  useEffect(() => {
    setActiveTab(initialTab);
  }, [initialTab, open]);

  useEffect(() => {
    if (open && editingMenuId) {
      const target = menuItems.find((m) => m.id === editingMenuId);
      if (target) {
        setActiveTab('menu');
        populateMenuForm(target);
      }
    }
  }, [open, editingMenuId, menuItems]);

  const clearMenuForm = () => {
    setEditItemId(null);
    setDishName('');
    setDishCategory('Shakes & Coffee');
    setDishPrice('160');
    setDishDiet('Veg');
    setDishPrep('Freshly prepared');
    setDishTag('');
    setDishDesc('');
    setDishImage('');
    setDishError(null);
  };

  const populateMenuForm = (item: MenuItem) => {
    setEditItemId(item.id);
    setDishName(item.name);
    setDishCategory(item.category);
    setDishPrice(String(item.price));
    setDishDiet(item.diet);
    setDishPrep(item.prepNote);
    setDishTag(item.tag ?? '');
    setDishDesc(item.description);
    setDishImage(item.image);
    setDishError(null);
  };

  const clearGalleryForm = () => {
    setEditPhotoId(null);
    setPhotoTitle('');
    setPhotoCaption('');
    setPhotoCategory('Ambiance');
    setPhotoAspect('aspect-[4/3]');
    setPhotoImage('');
    setPhotoError(null);
  };

  const populateGalleryForm = (photo: GalleryItem) => {
    setEditPhotoId(photo.id);
    setPhotoTitle(photo.title);
    setPhotoCaption(photo.caption);
    setPhotoCategory(photo.category);
    setPhotoAspect(photo.aspectClass);
    setPhotoImage(photo.image);
    setPhotoError(null);
  };

  const handleFileRead = (
    e: ChangeEvent<HTMLInputElement>,
    onResult: (dataUrl: string) => void
  ) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 3 * 1024 * 1024) {
      onNotify('Please select an image under 3 MB for local storage persistence.');
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        onResult(reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleMenuSubmit = (e: FormEvent) => {
    e.preventDefault();
    setDishError(null);

    const trimmedName = dishName.trim();
    const numericPrice = Number(dishPrice);
    if (!trimmedName) {
      setDishError('Please enter a dish name.');
      return;
    }
    if (!Number.isFinite(numericPrice) || numericPrice <= 0) {
      setDishError('Please enter a valid price in ₹.');
      return;
    }
    if (!dishDesc.trim()) {
      setDishError('Please add a short description for the dish.');
      return;
    }

    const finalImage =
      dishImage.trim() ||
      '/src/assets/images/tender_coconut_shell_shake_1798640357904.jpg';

    if (editItemId) {
      const updated = menuItems.map((m) =>
        m.id === editItemId
          ? {
              ...m,
              name: trimmedName,
              category: dishCategory,
              price: Math.round(numericPrice),
              diet: dishDiet,
              prepNote: dishPrep.trim() || 'Freshly prepared',
              tag: dishTag.trim() || undefined,
              description: dishDesc.trim(),
              image: finalImage,
            }
          : m
      );
      onSaveMenu(updated);
      onNotify(`Updated "${trimmedName}"`);
    } else {
      const newItem: MenuItem = {
        id: `dish-${Date.now()}`,
        name: trimmedName,
        category: dishCategory,
        price: Math.round(numericPrice),
        diet: dishDiet,
        prepNote: dishPrep.trim() || 'Freshly prepared',
        tag: dishTag.trim() || undefined,
        description: dishDesc.trim(),
        image: finalImage,
      };
      onSaveMenu([newItem, ...menuItems]);
      onNotify(`Added "${trimmedName}" to Signature Menu`);
    }
    clearMenuForm();
  };

  const handleDeleteMenu = (item: MenuItem) => {
    const updated = menuItems.filter((m) => m.id !== item.id);
    onSaveMenu(updated);
    if (editItemId === item.id) clearMenuForm();
    onNotify(`Removed "${item.name}"`);
  };

  const handleGallerySubmit = (e: FormEvent) => {
    e.preventDefault();
    setPhotoError(null);

    if (!photoTitle.trim()) {
      setPhotoError('Please enter a title for the photo.');
      return;
    }
    if (!photoImage.trim()) {
      setPhotoError('Please upload an image or paste an image URL.');
      return;
    }

    if (editPhotoId) {
      const updated = galleryItems.map((g) =>
        g.id === editPhotoId
          ? {
              ...g,
              title: photoTitle.trim(),
              caption: photoCaption.trim(),
              category: photoCategory.trim() || 'Gallery',
              aspectClass: photoAspect,
              image: photoImage.trim(),
              isCroppedHero:
                g.isCroppedHero && photoImage.trim() === g.image,
            }
          : g
      );
      onSaveGallery(updated);
      onNotify(`Updated gallery photo "${photoTitle.trim()}"`);
    } else {
      const newPhoto: GalleryItem = {
        id: `photo-${Date.now()}`,
        title: photoTitle.trim(),
        caption: photoCaption.trim() || 'Captured at Café Verano, Belagavi.',
        category: photoCategory.trim() || 'Moments',
        aspectClass: photoAspect,
        image: photoImage.trim(),
      };
      onSaveGallery([newPhoto, ...galleryItems]);
      onNotify(`Added "${photoTitle.trim()}" to Gallery`);
    }
    clearGalleryForm();
  };

  const handleDeletePhoto = (photo: GalleryItem) => {
    const updated = galleryItems.filter((g) => g.id !== photo.id);
    onSaveGallery(updated);
    if (editPhotoId === photo.id) clearGalleryForm();
    onNotify(`Removed "${photo.title}"`);
  };

  const movePhoto = (index: number, direction: -1 | 1) => {
    const targetIdx = index + direction;
    if (targetIdx < 0 || targetIdx >= galleryItems.length) return;
    const copy = [...galleryItems];
    const [moved] = copy.splice(index, 1);
    copy.splice(targetIdx, 0, moved);
    onSaveGallery(copy);
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label="Café Verano Admin Dashboard"
          className="fixed inset-0 z-[90] flex items-center justify-center bg-black/82 p-3 sm:p-6 backdrop-blur-sm"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 12 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="flex max-h-[90vh] w-full max-w-5xl flex-col overflow-hidden rounded-3xl border border-[#D4AF37]/30 bg-[#1A1816] shadow-2xl"
          >
            {/* Header */}
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#D4AF37]/20 px-6 py-4 bg-[#141210]">
              <div>
                <h2 className="font-serif text-xl sm:text-2xl font-semibold text-[#FAF6EE]">
                  Café Verano Studio Manager
                </h2>
                <p className="text-xs text-[#B8AFA3]">
                  Live changes save automatically to your browser storage.
                </p>
              </div>

              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => {
                    onResetDefaults();
                    clearMenuForm();
                    clearGalleryForm();
                  }}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-[#FAF6EE]/15 px-3 py-2 text-xs font-medium text-[#B8AFA3] hover:border-[#D4AF37]/50 hover:text-[#FAF6EE] transition-colors cursor-pointer"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  <span>Reset Defaults</span>
                </button>

                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close dashboard"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#FAF6EE]/20 text-[#FAF6EE] hover:border-[#D4AF37] transition-colors cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Tabs */}
            <div className="flex items-center gap-2 border-b border-[#D4AF37]/15 px-6 py-3 bg-[#171513]">
              <button
                type="button"
                onClick={() => setActiveTab('menu')}
                className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
                  activeTab === 'menu'
                    ? 'bg-[#D4AF37] text-[#11100F]'
                    : 'bg-white/5 text-[#B8AFA3] hover:text-[#FAF6EE]'
                }`}
              >
                <UtensilsCrossed className="h-4 w-4" />
                <span>Manage Menu ({menuItems.length})</span>
              </button>

              <button
                type="button"
                onClick={() => setActiveTab('gallery')}
                className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
                  activeTab === 'gallery'
                    ? 'bg-[#D4AF37] text-[#11100F]'
                    : 'bg-white/5 text-[#B8AFA3] hover:text-[#FAF6EE]'
                }`}
              >
                <ImageIcon className="h-4 w-4" />
                <span>Manage Gallery ({galleryItems.length})</span>
              </button>
            </div>

            {/* Body */}
            <div className="flex-1 overflow-y-auto p-5 sm:p-6">
              {activeTab === 'menu' ? (
                <div className="grid grid-cols-1 gap-8 lg:grid-cols-[1fr_1.15fr]">
                  {/* Add / Edit Dish Form */}
                  <form
                    onSubmit={handleMenuSubmit}
                    className="space-y-4 rounded-2xl border border-[#D4AF37]/20 bg-[#11100F]/80 p-5 h-fit"
                  >
                    <div className="flex items-center justify-between">
                      <h3 className="font-serif text-lg font-semibold text-[#FAF6EE]">
                        {editItemId ? 'Edit Dish' : 'Add New Dish'}
                      </h3>
                      {editItemId && (
                        <button
                          type="button"
                          onClick={clearMenuForm}
                          className="text-xs text-[#E8C574] hover:underline cursor-pointer"
                        >
                          Cancel edit
                        </button>
                      )}
                    </div>

                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                      <div>
                        <label className="mb-1 block text-xs text-[#B8AFA3]">
                          Dish Name
                        </label>
                        <input
                          type="text"
                          placeholder="e.g. Hazelnut Cold Coffee"
                          value={dishName}
                          onChange={(e) => setDishName(e.target.value)}
                          className="w-full rounded-xl border border-[#FAF6EE]/15 bg-[#1A1816] px-3 py-2 text-sm text-[#FAF6EE] focus:border-[#D4AF37] focus:outline-none"
                        />
                      </div>

                      <div>
                        <label className="mb-1 block text-xs text-[#B8AFA3]">
                          Price (₹)
                        </label>
                        <input
                          type="number"
                          min="1"
                          value={dishPrice}
                          onChange={(e) => setDishPrice(e.target.value)}
                          className="w-full rounded-xl border border-[#FAF6EE]/15 bg-[#1A1816] px-3 py-2 text-sm text-[#FAF6EE] tabular-nums focus:border-[#D4AF37] focus:outline-none"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                      <div>
                        <label className="mb-1 block text-xs text-[#B8AFA3]">
                          Category
                        </label>
                        <select
                          value={dishCategory}
                          onChange={(e) =>
                            setDishCategory(
                              e.target.value as Exclude<MenuCategory, 'All'>
                            )
                          }
                          className="w-full rounded-xl border border-[#FAF6EE]/15 bg-[#1A1816] px-3 py-2 text-sm text-[#FAF6EE] focus:border-[#D4AF37] focus:outline-none"
                        >
                          {EDITABLE_CATEGORIES.map((cat) => (
                            <option key={cat} value={cat}>
                              {cat}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label className="mb-1 block text-xs text-[#B8AFA3]">
                          Diet
                        </label>
                        <select
                          value={dishDiet}
                          onChange={(e) =>
                            setDishDiet(e.target.value as 'Veg' | 'Non-Veg')
                          }
                          className="w-full rounded-xl border border-[#FAF6EE]/15 bg-[#1A1816] px-3 py-2 text-sm text-[#FAF6EE] focus:border-[#D4AF37] focus:outline-none"
                        >
                          <option value="Veg">Veg</option>
                          <option value="Non-Veg">Non-Veg</option>
                        </select>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                      <div>
                        <label className="mb-1 block text-xs text-[#B8AFA3]">
                          Prep Note
                        </label>
                        <input
                          type="text"
                          placeholder="e.g. Served chilled"
                          value={dishPrep}
                          onChange={(e) => setDishPrep(e.target.value)}
                          className="w-full rounded-xl border border-[#FAF6EE]/15 bg-[#1A1816] px-3 py-2 text-sm text-[#FAF6EE] focus:border-[#D4AF37] focus:outline-none"
                        />
                      </div>
                      <div>
                        <label className="mb-1 block text-xs text-[#B8AFA3]">
                          Highlight (Optional)
                        </label>
                        <input
                          type="text"
                          placeholder="e.g. Chef Special"
                          value={dishTag}
                          onChange={(e) => setDishTag(e.target.value)}
                          className="w-full rounded-xl border border-[#FAF6EE]/15 bg-[#1A1816] px-3 py-2 text-sm text-[#FAF6EE] focus:border-[#D4AF37] focus:outline-none"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="mb-1 block text-xs text-[#B8AFA3]">
                        Description
                      </label>
                      <textarea
                        rows={2}
                        placeholder="Short appetizing description..."
                        value={dishDesc}
                        onChange={(e) => setDishDesc(e.target.value)}
                        className="w-full resize-none rounded-xl border border-[#FAF6EE]/15 bg-[#1A1816] px-3 py-2 text-sm text-[#FAF6EE] focus:border-[#D4AF37] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label className="mb-1 block text-xs text-[#B8AFA3]">
                        Image (Upload from device or paste URL)
                      </label>
                      <div className="flex flex-col gap-2 sm:flex-row">
                        <input
                          type="text"
                          placeholder="https://... or /src/assets/..."
                          value={dishImage}
                          onChange={(e) => setDishImage(e.target.value)}
                          className="flex-1 rounded-xl border border-[#FAF6EE]/15 bg-[#1A1816] px-3 py-2 text-xs text-[#FAF6EE] focus:border-[#D4AF37] focus:outline-none"
                        />
                        <label className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-[#D4AF37]/40 bg-[#D4AF37]/10 px-3.5 py-2 text-xs font-medium text-[#E8C574] hover:bg-[#D4AF37]/20 transition-colors cursor-pointer shrink-0">
                          <Upload className="h-3.5 w-3.5" />
                          <span>Upload</span>
                          <input
                            type="file"
                            accept="image/*"
                            onChange={(e) => handleFileRead(e, setDishImage)}
                            className="hidden"
                          />
                        </label>
                      </div>
                      {dishImage && (
                        <div className="mt-2.5 overflow-hidden rounded-xl border border-[#D4AF37]/20 aspect-[16/9] w-full bg-[#1A1816]">
                          <img
                            src={dishImage}
                            alt="Dish preview"
                            className="h-full w-full object-cover"
                          />
                        </div>
                      )}
                    </div>

                    {dishError && (
                      <p className="text-xs text-amber-200">{dishError}</p>
                    )}

                    <button
                      type="submit"
                      className="inline-flex w-full items-center justify-center gap-2 rounded-xl py-2.5 text-sm font-semibold gold-btn cursor-pointer"
                    >
                      <Plus className="h-4 w-4" />
                      <span>{editItemId ? 'Save Changes' : 'Add to Menu'}</span>
                    </button>
                  </form>

                  {/* Existing Menu List */}
                  <div className="space-y-3">
                    <h3 className="font-serif text-lg font-semibold text-[#FAF6EE]">
                      Current Menu Items
                    </h3>
                    <div className="space-y-2.5">
                      {menuItems.map((item) => (
                        <div
                          key={item.id}
                          className="flex items-center gap-3.5 rounded-2xl border border-[#D4AF37]/18 bg-[#11100F]/75 p-3"
                        >
                          <img
                            src={item.image}
                            alt={item.name}
                            className="h-16 w-16 rounded-xl object-cover shrink-0 bg-[#1A1816]"
                          />
                          <div className="min-w-0 flex-1">
                            <div className="flex items-baseline justify-between gap-2">
                              <p className="truncate font-serif text-base font-semibold text-[#FAF6EE]">
                                {item.name}
                              </p>
                              <span className="text-sm font-semibold text-[#E8C574] tabular-nums shrink-0">
                                ₹{item.price}
                              </span>
                            </div>
                            <p className="truncate text-xs text-[#B8AFA3]">
                              {item.category} · {item.diet}
                            </p>
                          </div>
                          <div className="flex items-center gap-1.5 shrink-0">
                            <button
                              type="button"
                              onClick={() => populateMenuForm(item)}
                              aria-label={`Edit ${item.name}`}
                              className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#FAF6EE]/15 text-[#FAF6EE] hover:border-[#D4AF37] hover:text-[#E8C574] cursor-pointer"
                            >
                              <Pencil className="h-3.5 w-3.5" />
                            </button>
                            <button
                              type="button"
                              onClick={() => handleDeleteMenu(item)}
                              aria-label={`Delete ${item.name}`}
                              className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#FAF6EE]/15 text-[#B8AFA3] hover:border-red-400/60 hover:text-red-300 cursor-pointer"
                            >
                              <Trash2 className="h-3.5 w-3.5" />
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              ) : (
                <div className="grid grid-cols-1 gap-8 lg:grid-cols-[1fr_1.15fr]">
                  {/* Add / Edit Gallery Form */}
                  <form
                    onSubmit={handleGallerySubmit}
                    className="space-y-4 rounded-2xl border border-[#D4AF37]/20 bg-[#11100F]/80 p-5 h-fit"
                  >
                    <div className="flex items-center justify-between">
                      <h3 className="font-serif text-lg font-semibold text-[#FAF6EE]">
                        {editPhotoId ? 'Edit Gallery Photo' : 'Upload New Photo'}
                      </h3>
                      {editPhotoId && (
                        <button
                          type="button"
                          onClick={clearGalleryForm}
                          className="text-xs text-[#E8C574] hover:underline cursor-pointer"
                        >
                          Cancel edit
                        </button>
                      )}
                    </div>

                    <div>
                      <label className="mb-1 block text-xs text-[#B8AFA3]">
                        Photo Title
                      </label>
                      <input
                        type="text"
                        placeholder="e.g. Friday Night Acoustic Vibe"
                        value={photoTitle}
                        onChange={(e) => setPhotoTitle(e.target.value)}
                        className="w-full rounded-xl border border-[#FAF6EE]/15 bg-[#1A1816] px-3 py-2 text-sm text-[#FAF6EE] focus:border-[#D4AF37] focus:outline-none"
                      />
                    </div>

                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                      <div>
                        <label className="mb-1 block text-xs text-[#B8AFA3]">
                          Category
                        </label>
                        <input
                          type="text"
                          placeholder="Ambiance / Shakes / Kitchen"
                          value={photoCategory}
                          onChange={(e) => setPhotoCategory(e.target.value)}
                          className="w-full rounded-xl border border-[#FAF6EE]/15 bg-[#1A1816] px-3 py-2 text-sm text-[#FAF6EE] focus:border-[#D4AF37] focus:outline-none"
                        />
                      </div>

                      <div>
                        <label className="mb-1 block text-xs text-[#B8AFA3]">
                          Card Shape
                        </label>
                        <select
                          value={photoAspect}
                          onChange={(e) => setPhotoAspect(e.target.value)}
                          className="w-full rounded-xl border border-[#FAF6EE]/15 bg-[#1A1816] px-3 py-2 text-sm text-[#FAF6EE] focus:border-[#D4AF37] focus:outline-none"
                        >
                          <option value="aspect-[4/3]">Landscape (4:3)</option>
                          <option value="aspect-[4/5]">Portrait (4:5)</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="mb-1 block text-xs text-[#B8AFA3]">
                        Caption
                      </label>
                      <textarea
                        rows={2}
                        placeholder="Describe this evening moment..."
                        value={photoCaption}
                        onChange={(e) => setPhotoCaption(e.target.value)}
                        className="w-full resize-none rounded-xl border border-[#FAF6EE]/15 bg-[#1A1816] px-3 py-2 text-sm text-[#FAF6EE] focus:border-[#D4AF37] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label className="mb-1 block text-xs text-[#B8AFA3]">
                        Photo (Upload from device or paste URL)
                      </label>
                      <div className="flex flex-col gap-2 sm:flex-row">
                        <input
                          type="text"
                          placeholder="https://... or upload file"
                          value={photoImage}
                          onChange={(e) => setPhotoImage(e.target.value)}
                          className="flex-1 rounded-xl border border-[#FAF6EE]/15 bg-[#1A1816] px-3 py-2 text-xs text-[#FAF6EE] focus:border-[#D4AF37] focus:outline-none"
                        />
                        <label className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-[#D4AF37]/40 bg-[#D4AF37]/10 px-3.5 py-2 text-xs font-medium text-[#E8C574] hover:bg-[#D4AF37]/20 transition-colors cursor-pointer shrink-0">
                          <Upload className="h-3.5 w-3.5" />
                          <span>Upload</span>
                          <input
                            type="file"
                            accept="image/*"
                            onChange={(e) => handleFileRead(e, setPhotoImage)}
                            className="hidden"
                          />
                        </label>
                      </div>
                      {photoImage && (
                        <div className="mt-2.5 overflow-hidden rounded-xl border border-[#D4AF37]/20 aspect-[16/9] w-full bg-[#1A1816]">
                          <img
                            src={photoImage}
                            alt="Gallery preview"
                            className="h-full w-full object-cover"
                          />
                        </div>
                      )}
                    </div>

                    {photoError && (
                      <p className="text-xs text-amber-200">{photoError}</p>
                    )}

                    <button
                      type="submit"
                      className="inline-flex w-full items-center justify-center gap-2 rounded-xl py-2.5 text-sm font-semibold gold-btn cursor-pointer"
                    >
                      <Plus className="h-4 w-4" />
                      <span>
                        {editPhotoId ? 'Save Photo Changes' : 'Add to Gallery'}
                      </span>
                    </button>
                  </form>

                  {/* Existing Gallery List with Reorder */}
                  <div className="space-y-3">
                    <h3 className="font-serif text-lg font-semibold text-[#FAF6EE]">
                      Gallery Order &amp; Photos
                    </h3>
                    <div className="space-y-2.5">
                      {galleryItems.map((photo, idx) => (
                        <div
                          key={photo.id}
                          className="flex items-center gap-3.5 rounded-2xl border border-[#D4AF37]/18 bg-[#11100F]/75 p-3"
                        >
                          <div className="relative h-16 w-16 overflow-hidden rounded-xl shrink-0 bg-[#1A1816]">
                            <img
                              src={photo.image}
                              alt={photo.title}
                              className={
                                photo.isCroppedHero
                                  ? 'absolute max-w-none object-cover'
                                  : 'h-full w-full object-cover'
                              }
                              style={
                                photo.isCroppedHero
                                  ? {
                                      width: '215%',
                                      height: '146%',
                                      left: '-100%',
                                      top: '-22%',
                                    }
                                  : undefined
                              }
                            />
                          </div>
                          <div className="min-w-0 flex-1">
                            <p className="truncate font-serif text-base font-semibold text-[#FAF6EE]">
                              {photo.title}
                            </p>
                            <p className="truncate text-xs text-[#B8AFA3]">
                              {photo.category} · {photo.caption}
                            </p>
                          </div>
                          <div className="flex items-center gap-1 shrink-0">
                            <button
                              type="button"
                              disabled={idx === 0}
                              onClick={() => movePhoto(idx, -1)}
                              aria-label={`Move ${photo.title} up`}
                              className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#FAF6EE]/12 text-[#B8AFA3] hover:border-[#D4AF37] hover:text-[#FAF6EE] disabled:opacity-30 cursor-pointer"
                            >
                              <ArrowUp className="h-3.5 w-3.5" />
                            </button>
                            <button
                              type="button"
                              disabled={idx === galleryItems.length - 1}
                              onClick={() => movePhoto(idx, 1)}
                              aria-label={`Move ${photo.title} down`}
                              className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#FAF6EE]/12 text-[#B8AFA3] hover:border-[#D4AF37] hover:text-[#FAF6EE] disabled:opacity-30 cursor-pointer"
                            >
                              <ArrowDown className="h-3.5 w-3.5" />
                            </button>
                            <button
                              type="button"
                              onClick={() => populateGalleryForm(photo)}
                              aria-label={`Edit ${photo.title}`}
                              className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#FAF6EE]/15 text-[#FAF6EE] hover:border-[#D4AF37] hover:text-[#E8C574] cursor-pointer"
                            >
                              <Pencil className="h-3.5 w-3.5" />
                            </button>
                            <button
                              type="button"
                              onClick={() => handleDeletePhoto(photo)}
                              aria-label={`Delete ${photo.title}`}
                              className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#FAF6EE]/15 text-[#B8AFA3] hover:border-red-400/60 hover:text-red-300 cursor-pointer"
                            >
                              <Trash2 className="h-3.5 w-3.5" />
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
