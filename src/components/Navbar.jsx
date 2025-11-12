import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plane, MapPin, Phone, Mail } from 'lucide-react';

function NavLink({ children }) {
  return (
    <a
      href="#"
      className="relative px-3 py-2 text-sm md:text-base text-white/90 hover:text-white transition-colors"
    >
      <span>{children}</span>
      <span className="absolute left-3 right-3 -bottom-1 h-px bg-gradient-to-r from-transparent via-white/80 to-transparent scale-x-0 group-hover:scale-x-100 origin-center transition-transform duration-300" />
    </a>
  );
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className="fixed top-0 left-0 right-0 z-50 flex justify-center"
    >
      <div
        className={`group mx-3 my-3 w-full max-w-6xl rounded-2xl border backdrop-blur-xl transition-all ${
          scrolled
            ? 'bg-white/10 border-white/20 shadow-[0_10px_40px_-10px_rgba(0,0,0,0.4)]'
            : 'bg-white/5 border-white/10'
        }`}
      >
        <div className="flex items-center justify-between px-5 md:px-6 py-3">
          <div className="flex items-center gap-2 md:gap-3">
            <div className="relative">
              <motion.div
                initial={{ rotate: -15 }}
                animate={{ rotate: 0 }}
                transition={{ type: 'spring', stiffness: 120, damping: 12 }}
                className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-tr from-cyan-400 via-sky-500 to-indigo-500 shadow-lg"
              >
                <Plane className="h-5 w-5 text-white" />
              </motion.div>
              <span className="pointer-events-none absolute -inset-2 -z-0 rounded-2xl bg-gradient-to-tr from-cyan-400/20 via-sky-500/20 to-indigo-500/20 blur-xl" />
            </div>
            <div className="leading-tight">
              <p className="font-semibold text-white tracking-wide">Your Perfect Travel</p>
              <p className="text-[11px] text-white/70">Dream. Discover. Depart.</p>
            </div>
          </div>

          <nav className="hidden md:flex items-center gap-2 group">
            <div className="flex items-center gap-1 group">
              <div className="group">
                <NavLink>Home</NavLink>
              </div>
              <div className="group">
                <NavLink>Destinations</NavLink>
              </div>
              <div className="group">
                <NavLink>Experiences</NavLink>
              </div>
              <div className="group">
                <NavLink>Contact</NavLink>
              </div>
            </div>
          </nav>

          <div className="flex items-center gap-2">
            <a href="#" className="hidden md:flex items-center gap-1 text-white/85 hover:text-white transition-colors">
              <MapPin className="h-4 w-4" />
              <span className="text-sm">Find us</span>
            </a>
            <a href="#" className="hidden md:flex items-center gap-1 text-white/85 hover:text-white transition-colors">
              <Phone className="h-4 w-4" />
              <span className="text-sm">Call</span>
            </a>
            <a href="#" className="hidden md:flex items-center gap-1 text-white/85 hover:text-white transition-colors">
              <Mail className="h-4 w-4" />
              <span className="text-sm">Email</span>
            </a>
            <AnimatePresence>
              {scrolled && (
                <motion.a
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  href="#"
                  className="ml-1 rounded-xl bg-gradient-to-tr from-cyan-400 via-sky-500 to-indigo-500 px-3 py-2 text-sm font-semibold text-white shadow-lg hover:shadow-cyan-500/30 transition-shadow"
                >
                  Plan a Trip
                </motion.a>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </motion.header>
  );
}
