import { useState } from 'react';
import { motion } from 'framer-motion';
import { Calendar, Users, Plane, Globe2 } from 'lucide-react';

export default function TripPlanner() {
  const [form, setForm] = useState({ destination: '', dates: '', travelers: 2 });
  const [submitted, setSubmitted] = useState(false);

  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const onSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section id="plan" className="relative bg-slate-900 py-20">
      <div className="mx-auto max-w-6xl px-6">
        <div className="mb-10 flex items-center gap-3 text-white">
          <div className="rounded-lg bg-gradient-to-tr from-cyan-400 via-sky-500 to-indigo-500 p-2 shadow-lg">
            <Globe2 className="h-5 w-5 text-white" />
          </div>
          <h2 className="text-3xl md:text-4xl font-bold">Plan your perfect trip</h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <motion.form
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            onSubmit={onSubmit}
            className="rounded-2xl bg-white/5 p-6 ring-1 ring-white/10 backdrop-blur-xl"
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <label className="flex flex-col gap-2">
                <span className="text-sm text-white/80">Destination</span>
                <input
                  name="destination"
                  value={form.destination}
                  onChange={onChange}
                  placeholder="e.g., Bali, Indonesia"
                  className="rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-cyan-400"
                />
              </label>
              <label className="flex flex-col gap-2">
                <span className="text-sm text-white/80">Dates</span>
                <input
                  name="dates"
                  value={form.dates}
                  onChange={onChange}
                  placeholder="e.g., Jun 10 - Jun 20"
                  className="rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-cyan-400"
                />
              </label>
              <label className="flex flex-col gap-2 md:col-span-2">
                <span className="text-sm text-white/80">Travelers</span>
                <input
                  type="number"
                  min={1}
                  name="travelers"
                  value={form.travelers}
                  onChange={onChange}
                  className="w-full rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-cyan-400"
                />
              </label>
            </div>
            <button
              type="submit"
              className="mt-5 inline-flex items-center gap-2 rounded-xl bg-gradient-to-tr from-cyan-400 via-sky-500 to-indigo-500 px-5 py-3 text-sm font-semibold text-white shadow-lg hover:shadow-cyan-500/30 transition-shadow"
            >
              <Plane className="h-4 w-4" /> Request Itinerary
            </button>
          </motion.form>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="rounded-2xl bg-gradient-to-br from-cyan-400/10 via-sky-500/10 to-indigo-500/10 p-6 ring-1 ring-white/10"
          >
            <div className="mb-4 flex items-center gap-3 text-white">
              <Calendar className="h-5 w-5" />
              <p className="text-sm text-white/80">White-glove planning for honeymoons, family adventures, and solo escapes.</p>
            </div>
            <div className="mb-4 flex items-center gap-3 text-white">
              <Users className="h-5 w-5" />
              <p className="text-sm text-white/80">24/7 concierge, VIP upgrades, and local experts in 90+ countries.</p>
            </div>

            {submitted ? (
              <div className="mt-6 rounded-xl bg-emerald-500/15 p-4 text-emerald-200 ring-1 ring-emerald-400/30">
                Thanks! A specialist will craft a sample itinerary and email you shortly.
              </div>
            ) : (
              <div className="mt-6 rounded-xl bg-white/5 p-4 text-white/80 ring-1 ring-white/10">
                Fill the form and we’ll start designing your adventure instantly.
              </div>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
