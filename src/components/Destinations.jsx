import { motion } from 'framer-motion';
import { MapPin, Sun, Mountain, Ship } from 'lucide-react';

const cards = [
  {
    title: 'Santorini, Greece',
    tag: 'Island Escape',
    desc: 'Whitewashed villages, azure domes, and sunsets that set the Aegean ablaze.',
    icon: Sun,
    image:
      'https://images.unsplash.com/photo-1506968430777-bf7784a87f22?q=80&w=1470&auto=format&fit=crop',
  },
  {
    title: 'Kyoto, Japan',
    tag: 'Culture & Serenity',
    desc: 'Zen temples, tea houses, and crimson torii gates draped in maple leaves.',
    icon: MapPin,
    image:
      'https://images.unsplash.com/photo-1504109586057-7a2ae83d1338?q=80&w=1470&auto=format&fit=crop',
  },
  {
    title: 'Patagonia, Chile',
    tag: 'Adventure',
    desc: 'Glacial lakes, jagged peaks, and windswept steppe built for explorers.',
    icon: Mountain,
    image:
      'https://images.unsplash.com/photo-1558980664-10a4f36f3e8d?q=80&w=1470&auto=format&fit=crop',
  },
  {
    title: 'Norwegian Fjords',
    tag: 'Cruise',
    desc: 'Sheer cliffs, sleepy hamlets, and mirror-like waters best seen by boat.',
    icon: Ship,
    image:
      'https://images.unsplash.com/photo-1464802686167-b939a6910659?q=80&w=1470&auto=format&fit=crop',
  },
];

export default function Destinations() {
  return (
    <section id="destinations" className="relative bg-gradient-to-b from-black to-slate-900 py-24">
      <div className="mx-auto max-w-6xl px-6">
        <div className="mb-10 flex items-end justify-between">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-white">Featured Destinations</h2>
            <p className="mt-2 text-white/70">Handpicked places for every kind of traveler.</p>
          </div>
          <a href="#" className="hidden md:block rounded-lg bg-white/10 px-4 py-2 text-sm font-medium text-white/90 ring-1 ring-white/20 hover:bg-white/15">View All</a>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {cards.map((c, i) => (
            <motion.article
              key={c.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ delay: i * 0.05, duration: 0.5 }}
              className="group relative overflow-hidden rounded-xl bg-white/5 ring-1 ring-white/10"
            >
              <div className="absolute inset-0">
                <img src={c.image} alt={c.title} className="h-full w-full object-cover opacity-70 transition duration-500 group-hover:scale-105 group-hover:opacity-80" />
              </div>
              <div className="relative z-10 flex h-56 flex-col justify-end p-4 backdrop-blur-[2px] bg-gradient-to-t from-black/70 to-black/0">
                <div className="mb-2 inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-xs font-medium text-white/90 ring-1 ring-white/20">
                  <c.icon className="h-4 w-4" /> {c.tag}
                </div>
                <h3 className="text-lg font-semibold text-white drop-shadow">{c.title}</h3>
                <p className="mt-1 text-sm text-white/80">{c.desc}</p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
