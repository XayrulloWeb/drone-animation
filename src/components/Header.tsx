import { useState } from "react";
import { Menu, PackageCheck, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const links = [
  { href: "#home", label: "Home" },
  { href: "#how", label: "How it works" },
  { href: "#demo", label: "Demo" },
  { href: "#route", label: "Route" },
  { href: "#drones", label: "Drones" },
  { href: "#pricing", label: "Pricing" },
];

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed left-0 right-0 top-4 z-50 px-4">
      <div className="container">
        <nav className="glass flex h-16 items-center justify-between rounded-2xl px-4 sm:px-5">
          <a href="#home" className="flex items-center gap-3 text-white no-underline" onClick={() => setOpen(false)}>
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-cyan-300 text-slate-950 shadow-glow">
              <PackageCheck className="h-5 w-5" aria-hidden="true" />
            </span>
            <span className="text-lg font-extrabold">DroneRoute</span>
          </a>

          <div className="hidden items-center gap-1 lg:flex">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="rounded-full px-3.5 py-2 text-sm font-semibold text-slate-300 no-underline transition-colors duration-200 hover:bg-white/[0.08] hover:text-white"
              >
                {link.label}
              </a>
            ))}
          </div>

          <div className="hidden items-center gap-3 lg:flex">
            <a className="button-primary min-h-10 px-4 py-2 text-sm" href="#demo">
              Order Now
            </a>
          </div>

          <button
            type="button"
            className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-xl border border-white/10 bg-white/5 text-white transition-colors hover:bg-white/10 lg:hidden"
            onClick={() => setOpen((value) => !value)}
            aria-label="Toggle navigation menu"
            aria-expanded={open}
          >
            {open ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
          </button>
        </nav>

        <AnimatePresence>
          {open ? (
            <motion.div
              initial={{ opacity: 0, y: -12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.2 }}
              className="glass mt-3 rounded-2xl p-3 lg:hidden"
            >
              <div className="grid gap-1">
                {links.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    className="rounded-xl px-4 py-3 text-sm font-semibold text-slate-200 no-underline transition-colors hover:bg-white/[0.08] hover:text-white"
                    onClick={() => setOpen(false)}
                  >
                    {link.label}
                  </a>
                ))}
                <a className="button-primary mt-2 min-h-11 text-sm" href="#demo" onClick={() => setOpen(false)}>
                  Order Now
                </a>
              </div>
            </motion.div>
          ) : null}
        </AnimatePresence>
      </div>
    </header>
  );
}
