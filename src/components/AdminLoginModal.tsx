import { useState, type FormEvent } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Eye, EyeOff, Lock, X } from 'lucide-react';

interface AdminLoginModalProps {
  open: boolean;
  onClose: () => void;
  onSuccess: () => void;
}

const ADMIN_ID = 'veranocafe@belagavi';
const ADMIN_PASS = 'CaptainCool';

export default function AdminLoginModal({
  open,
  onClose,
  onSuccess,
}: AdminLoginModalProps) {
  const [adminId, setAdminId] = useState('');
  const [password, setPassword] = useState('');
  const [showPass, setShowPass] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleClose = () => {
    setAdminId('');
    setPassword('');
    setError(null);
    setShowPass(false);
    onClose();
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setError(null);

    if (adminId.trim() === ADMIN_ID && password === ADMIN_PASS) {
      setAdminId('');
      setPassword('');
      setShowPass(false);
      onSuccess();
      return;
    }

    setError('Invalid Admin ID or Password. Please try again.');
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={handleClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby="admin-login-title"
          className="fixed inset-0 z-[85] flex items-center justify-center bg-black/82 p-4 backdrop-blur-sm"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 10 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-md rounded-3xl border border-[#D4AF37]/30 bg-[#1A1816] p-7 sm:p-8 shadow-2xl"
          >
            <button
              type="button"
              onClick={handleClose}
              aria-label="Close admin login"
              className="absolute top-4 right-4 inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#FAF6EE]/18 text-[#B8AFA3] hover:border-[#D4AF37] hover:text-[#FAF6EE] transition-colors cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-[#D4AF37]/25 bg-[#D4AF37]/12 text-[#D4AF37]">
              <Lock className="h-5 w-5" />
            </div>

            <h3
              id="admin-login-title"
              className="mt-4 font-serif text-2xl font-semibold text-[#FAF6EE]"
            >
              Admin Access
            </h3>
            <p className="mt-1 text-sm text-[#B8AFA3]">
              Sign in with your authorized credentials to manage the live site.
            </p>

            <form onSubmit={handleSubmit} className="mt-6 space-y-4" autoComplete="off">
              <div>
                <label
                  htmlFor="admin-user"
                  className="mb-1.5 block text-xs font-medium text-[#FAF6EE]/85"
                >
                  Admin ID
                </label>
                <input
                  id="admin-user"
                  type="text"
                  autoComplete="off"
                  placeholder="Enter Admin ID"
                  value={adminId}
                  onChange={(e) => setAdminId(e.target.value)}
                  className="w-full rounded-xl border border-[#FAF6EE]/15 bg-[#11100F] px-3.5 py-2.5 text-sm text-[#FAF6EE] placeholder:text-[#787066] focus:border-[#D4AF37] focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="admin-pass"
                  className="mb-1.5 block text-xs font-medium text-[#FAF6EE]/85"
                >
                  Password
                </label>
                <div className="relative">
                  <input
                    id="admin-pass"
                    type={showPass ? 'text' : 'password'}
                    autoComplete="new-password"
                    placeholder="Enter Password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full rounded-xl border border-[#FAF6EE]/15 bg-[#11100F] px-3.5 py-2.5 pr-11 text-sm text-[#FAF6EE] placeholder:text-[#787066] focus:border-[#D4AF37] focus:outline-none"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPass((p) => !p)}
                    aria-label={showPass ? 'Hide password' : 'Show password'}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-[#B8AFA3] hover:text-[#FAF6EE] cursor-pointer"
                  >
                    {showPass ? (
                      <EyeOff className="h-4 w-4" />
                    ) : (
                      <Eye className="h-4 w-4" />
                    )}
                  </button>
                </div>
              </div>

              {error && (
                <p
                  role="alert"
                  className="rounded-lg border border-amber-500/35 bg-amber-500/10 px-3 py-2 text-xs text-amber-200"
                >
                  {error}
                </p>
              )}

              <button
                type="submit"
                className="w-full rounded-xl py-3 text-sm font-semibold gold-btn cursor-pointer"
              >
                Sign In
              </button>
            </form>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
