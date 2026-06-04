import { CheckCircle2, CloudSun, Plane, Route, ShieldCheck } from "lucide-react";
import { motion } from "framer-motion";
import SectionHeader from "./SectionHeader";
import ScrollReveal from "./ScrollReveal";

const statuses = [
  { icon: Route, label: "Route optimized" },
  { icon: CloudSun, label: "Weather checked" },
  { icon: ShieldCheck, label: "Drone assigned" },
];

export default function RoutePreview() {
  return (
    <section id="route" className="section-band">
      <div className="container">
        <SectionHeader
          eyebrow="Route preview"
          title="A live route map without third-party map APIs"
          subtitle="DroneRoute presents the optimized path, route checks and dispatch status in one cinematic control surface."
        />

        <ScrollReveal scale>
          <div className="glass relative min-h-[520px] overflow-hidden rounded-[1.75rem] p-5 sm:p-8">
            <div className="absolute inset-0 opacity-70">
              <div className="h-full w-full bg-[linear-gradient(rgba(56,189,248,0.08)_1px,transparent_1px),linear-gradient(90deg,rgba(56,189,248,0.08)_1px,transparent_1px)] bg-[size:54px_54px]" />
            </div>
            <div className="absolute left-[12%] top-[18%] h-48 w-48 rounded-full bg-cyan-400/12 blur-3xl" />
            <div className="absolute bottom-[10%] right-[12%] h-56 w-56 rounded-full bg-blue-500/12 blur-3xl" />

            <div className="relative grid h-full min-h-[460px] items-center gap-6 lg:grid-cols-[1fr_320px]">
              <div className="relative min-h-[360px] overflow-hidden rounded-[1.5rem] border border-white/10 bg-slate-950/45">
                <svg className="absolute inset-0 h-full w-full" viewBox="0 0 800 430" role="img" aria-label="Mock drone route">
                  <defs>
                    <linearGradient id="routeGradient" x1="0%" x2="100%" y1="0%" y2="0%">
                      <stop offset="0%" stopColor="#22d3ee" />
                      <stop offset="100%" stopColor="#60a5fa" />
                    </linearGradient>
                    <filter id="glow">
                      <feGaussianBlur stdDeviation="5" result="blur" />
                      <feMerge>
                        <feMergeNode in="blur" />
                        <feMergeNode in="SourceGraphic" />
                      </feMerge>
                    </filter>
                  </defs>
                  <motion.path
                    d="M108 326 C 230 170, 345 360, 470 215 S 610 70, 700 110"
                    fill="none"
                    stroke="url(#routeGradient)"
                    strokeWidth="8"
                    strokeLinecap="round"
                    filter="url(#glow)"
                    initial={{ pathLength: 0, opacity: 0 }}
                    whileInView={{ pathLength: 1, opacity: 1 }}
                    viewport={{ once: true, amount: 0.45 }}
                    transition={{ duration: 1.35, ease: "easeInOut" }}
                  />
                </svg>

                <motion.div
                  className="absolute left-[11%] top-[72%] flex h-14 w-14 items-center justify-center rounded-full border border-cyan-200/50 bg-cyan-300/20 text-cyan-100 shadow-glow"
                  initial={{ scale: 0.6, opacity: 0 }}
                  whileInView={{ scale: 1, opacity: 1 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.5, delay: 0.15 }}
                >
                  A
                </motion.div>
                <motion.div
                  className="absolute right-[9%] top-[20%] flex h-14 w-14 items-center justify-center rounded-full border border-blue-200/50 bg-blue-300/20 text-blue-100 shadow-glow"
                  initial={{ scale: 0.6, opacity: 0 }}
                  whileInView={{ scale: 1, opacity: 1 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.5, delay: 0.35 }}
                >
                  B
                </motion.div>

                <motion.div
                  className="absolute left-[12%] top-[72%] flex h-12 w-12 items-center justify-center rounded-2xl bg-cyan-300 text-slate-950 shadow-glow"
                  animate={{ offsetDistance: ["0%", "100%"] }}
                  transition={{ repeat: Infinity, duration: 6.5, ease: "easeInOut" }}
                  style={{
                    offsetPath: "path('M108 326 C 230 170, 345 360, 470 215 S 610 70, 700 110')",
                  }}
                >
                  <Plane className="h-5 w-5" aria-hidden="true" />
                </motion.div>
              </div>

              <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.3 }}
                transition={{ staggerChildren: 0.12 }}
                className="grid gap-3"
              >
                {statuses.map((status) => {
                  const Icon = status.icon;
                  return (
                    <motion.div
                      key={status.label}
                      variants={{ hidden: { opacity: 0, x: 20 }, visible: { opacity: 1, x: 0 } }}
                      className="rounded-2xl border border-white/10 bg-slate-950/50 p-4 backdrop-blur"
                    >
                      <div className="flex items-center gap-3">
                        <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-cyan-300/12 text-cyan-200">
                          <Icon className="h-5 w-5" aria-hidden="true" />
                        </span>
                        <div>
                          <p className="font-extrabold text-white">{status.label}</p>
                          <p className="text-sm text-slate-400">Confirmed by dispatch engine</p>
                        </div>
                        <CheckCircle2 className="ml-auto h-5 w-5 text-emerald-300" aria-hidden="true" />
                      </div>
                    </motion.div>
                  );
                })}
              </motion.div>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
