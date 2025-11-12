import Spline from '@splinetool/react-spline';
import { motion } from 'framer-motion';

export default function Hero() {
  return (
    <section className="relative h-[90vh] w-full overflow-hidden bg-black">
      <div className="absolute inset-0">
        <Spline scene="https://prod.spline.design/ESO6PnMadasO0hU3/scene.splinecode" style={{ width: '100%', height: '100%' }} />
      </div>

      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_20%_10%,rgba(0,255,240,0.25),transparent_35%),radial-gradient(circle_at_80%_10%,rgba(80,0,255,0.25),transparent_35%)]" />

      <div className="relative z-10 mx-auto flex h-full max-w-6xl flex-col items-start justify-center px-6 text-white">
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.7 }}
          className="text-4xl md:text-6xl font-extrabold leading-tight drop-shadow-xl"
        >
          Your Perfect Travel
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35, duration: 0.7 }}
          className="mt-4 max-w-2xl text-base md:text-lg text-white/90"
        >
          Bespoke journeys to the world’s most inspiring places. Designed around your style, crafted with care, and brought to life with seamless planning.
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.7 }}
          className="mt-8 flex flex-wrap items-center gap-3"
        >
          <a
            href="#destinations"
            className="pointer-events-auto rounded-xl bg-white/10 px-5 py-3 text-sm font-semibold backdrop-blur-xl ring-1 ring-white/30 hover:bg-white/20 transition"
          >
            Explore Destinations
          </a>
          <a
            href="#plan"
            className="pointer-events-auto rounded-xl bg-gradient-to-tr from-cyan-400 via-sky-500 to-indigo-500 px-5 py-3 text-sm font-semibold text-white shadow-lg hover:shadow-cyan-500/30 transition-shadow"
          >
            Plan Your Trip
          </a>
        </motion.div>
      </div>
    </section>
  );
}
