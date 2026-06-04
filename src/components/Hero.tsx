import { ArrowRight, PlayCircle } from "lucide-react";
import { motion } from "framer-motion";
import DroneHeroVideo from "./DroneHeroVideo";

const stats = [
  { value: "12 min", label: "average ETA" },
  { value: "25 km", label: "max range" },
  { value: "10 kg", label: "max payload" },
];

export default function Hero() {
  return (
    <section id="home" className="relative overflow-hidden px-4 pb-20 pt-32 sm:pt-36 lg:min-h-screen lg:pb-16">
      <div className="container grid items-center gap-10 lg:grid-cols-[0.95fr_1.05fr]">
        <div className="max-w-3xl">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: "easeOut" }}
            className="mb-5 inline-flex rounded-full border border-cyan-300/20 bg-cyan-300/10 px-4 py-2 text-sm font-bold text-cyan-100"
          >
            City logistics, calculated in real time
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: "easeOut", delay: 0.05 }}
            className="max-w-4xl text-4xl font-extrabold leading-[1.08] text-white sm:text-6xl lg:text-7xl"
          >
            Fast, smart drone delivery for modern cities
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: "easeOut", delay: 0.14 }}
            className="mt-6 max-w-2xl text-lg leading-8 text-slate-300"
          >
            Plan routes, select the right drone, calculate delivery time, and track your package in real time.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: "easeOut", delay: 0.22 }}
            className="mt-8 flex max-w-full flex-col gap-3 sm:flex-row"
          >
            <a href="#demo" className="button-primary">
              Start Delivery <ArrowRight className="h-5 w-5" aria-hidden="true" />
            </a>
            <a href="#route" className="button-secondary">
              <PlayCircle className="h-5 w-5" aria-hidden="true" /> View Demo
            </a>
          </motion.div>
          <motion.div
            initial="hidden"
            animate="visible"
            transition={{ staggerChildren: 0.1, delayChildren: 0.34 }}
            className="mt-9 grid max-w-xl grid-cols-3 gap-3"
          >
            {stats.map((stat) => (
              <motion.div
                key={stat.label}
                variants={{ hidden: { opacity: 0, y: 18 }, visible: { opacity: 1, y: 0 } }}
                transition={{ duration: 0.5, ease: "easeOut" }}
                className="min-w-0 rounded-2xl border border-white/10 bg-white/[0.04] p-3"
              >
                <p className="text-lg font-extrabold text-white sm:text-2xl">{stat.value}</p>
                <p className="mt-1 text-xs font-semibold uppercase tracking-wide text-slate-400">{stat.label}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
        <DroneHeroVideo />
      </div>
    </section>
  );
}
