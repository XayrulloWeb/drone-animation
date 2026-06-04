import { Activity, CloudSun, Package, Plane } from "lucide-react";
import { motion } from "framer-motion";

const floatingCards = [
  { label: "ETA", value: "12 min", icon: Activity, className: "left-4 top-4 sm:left-6 sm:top-6" },
  { label: "Drone", value: "Standard X2", icon: Plane, className: "right-4 top-16 sm:right-6 sm:top-20" },
  { label: "Weather", value: "Safe", icon: CloudSun, className: "bottom-6 left-5 sm:left-8" },
  { label: "Package", value: "2.4 kg", icon: Package, className: "bottom-20 right-4 sm:right-8" },
];

export default function DroneHeroVideo() {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.96 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
      className="glass relative aspect-[1.14/1] min-h-[330px] overflow-hidden rounded-[1.75rem] shadow-glow sm:aspect-[1.22/1] lg:min-h-[520px]"
    >
      <video
        className="h-full w-full object-cover"
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
        poster="/drone/poster.png"
        aria-label="Drone delivery over a modern city"
      >
        <source src="/drone/drone-hero.webm" type="video/webm" />
        <source src="/drone/drone-hero.mp4" type="video/mp4" />
      </video>

      <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-slate-950/58 via-blue-950/16 to-cyan-500/18" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-slate-950/75 to-transparent" />

      <div className="absolute left-5 right-5 top-5 flex items-center justify-between text-xs font-bold uppercase tracking-[0.18em] text-cyan-100">
        <span className="rounded-full border border-cyan-300/30 bg-cyan-300/10 px-3 py-1">Live dispatch</span>
        <span className="rounded-full border border-emerald-300/30 bg-emerald-300/10 px-3 py-1 text-emerald-100">
          Route clear
        </span>
      </div>

      {floatingCards.map((card, index) => {
        const Icon = card.icon;
        return (
          <motion.div
            key={card.label}
            className={`absolute ${card.className} hidden min-w-32 rounded-2xl border border-white/10 bg-slate-950/45 p-3 shadow-card backdrop-blur-xl sm:block`}
            animate={{ y: [0, -10, 0] }}
            transition={{ repeat: Infinity, duration: 4.5 + index * 0.4, ease: "easeInOut" }}
          >
            <div className="flex items-center gap-2">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-cyan-300/14 text-cyan-200">
                <Icon className="h-4 w-4" aria-hidden="true" />
              </span>
              <div>
                <p className="text-[0.7rem] font-bold uppercase tracking-[0.14em] text-slate-400">{card.label}</p>
                <p className="text-sm font-extrabold text-white">{card.value}</p>
              </div>
            </div>
          </motion.div>
        );
      })}
    </motion.div>
  );
}
