import { Plane, Instagram, Facebook, Twitter } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-black py-12 text-white">
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center gap-2">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-tr from-cyan-400 via-sky-500 to-indigo-500">
                <Plane className="h-4 w-4 text-white" />
              </div>
              <span className="font-semibold">Your Perfect Travel</span>
            </div>
            <p className="mt-3 text-sm text-white/70">Curating unforgettable journeys with style, comfort, and insider access.</p>
          </div>

          <div>
            <p className="mb-3 font-semibold">Company</p>
            <ul className="space-y-2 text-white/70 text-sm">
              <li><a href="#" className="hover:text-white">About</a></li>
              <li><a href="#" className="hover:text-white">Careers</a></li>
              <li><a href="#" className="hover:text-white">Press</a></li>
            </ul>
          </div>

          <div>
            <p className="mb-3 font-semibold">Support</p>
            <ul className="space-y-2 text-white/70 text-sm">
              <li><a href="#" className="hover:text-white">Contact</a></li>
              <li><a href="#" className="hover:text-white">FAQs</a></li>
              <li><a href="#" className="hover:text-white">Terms</a></li>
            </ul>
          </div>

          <div>
            <p className="mb-3 font-semibold">Follow us</p>
            <div className="flex items-center gap-3 text-white/70">
              <a href="#" aria-label="Instagram" className="hover:text-white"><Instagram className="h-5 w-5" /></a>
              <a href="#" aria-label="Facebook" className="hover:text-white"><Facebook className="h-5 w-5" /></a>
              <a href="#" aria-label="Twitter" className="hover:text-white"><Twitter className="h-5 w-5" /></a>
            </div>
          </div>
        </div>

        <div className="mt-10 border-t border-white/10 pt-6 text-center text-xs text-white/50">
          © {new Date().getFullYear()} Your Perfect Travel. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
