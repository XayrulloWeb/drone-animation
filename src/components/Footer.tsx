import { Github, Linkedin, PackageCheck, Twitter } from "lucide-react";

export default function Footer() {
  return (
    <footer className="border-t border-white/10 px-4 py-10">
      <div className="container flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
        <div className="max-w-md">
          <a href="#home" className="flex items-center gap-3 text-white no-underline">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-cyan-300 text-slate-950">
              <PackageCheck className="h-5 w-5" aria-hidden="true" />
            </span>
            <span className="text-lg font-extrabold">DroneRoute</span>
          </a>
          <p className="mt-4 text-sm leading-6 text-slate-400">Smart drone delivery platform for modern cities.</p>
          <p className="mt-4 text-sm text-slate-500">Copyright 2026 DroneRoute. All rights reserved.</p>
        </div>

        <div className="flex flex-wrap gap-3 text-sm font-semibold">
          {["Product", "Pricing", "Demo", "Contact"].map((link) => (
            <a key={link} href="#home" className="rounded-full px-3 py-2 text-slate-300 no-underline hover:bg-white/[0.08] hover:text-white">
              {link}
            </a>
          ))}
        </div>

        <div className="flex gap-2">
          {[Twitter, Linkedin, Github].map((Icon, index) => (
            <a
              key={index}
              href="#home"
              aria-label="Social link"
              className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-slate-300 transition-colors hover:border-cyan-300/40 hover:text-white"
            >
              <Icon className="h-5 w-5" aria-hidden="true" />
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
