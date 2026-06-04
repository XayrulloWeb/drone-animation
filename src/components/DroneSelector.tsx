import { BatteryCharging, Gauge, Package, Plane } from "lucide-react";
import { motion } from "framer-motion";
import SectionHeader from "./SectionHeader";
import { drones } from "../data/drones";
import { fadeUp, staggerContainer } from "./ScrollReveal";

export default function DroneSelector() {
  return (
    <section id="drones" className="section-band">
      <div className="container">
        <SectionHeader
          eyebrow="Fleet"
          title="The system selects the right drone automatically"
          subtitle="Each drone tier is tuned for a different payload and distance window."
        />
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={staggerContainer}
          className="grid gap-5 lg:grid-cols-3"
        >
          {drones.map((drone, index) => (
            <motion.article
              key={drone.id}
              variants={fadeUp}
              className={`premium-card p-6 ${index === 1 ? "border-cyan-300/30 shadow-glow" : ""}`}
            >
              <div className="mb-6 flex items-center justify-between">
                <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-cyan-300/12 text-cyan-200">
                  <Plane className="h-7 w-7" aria-hidden="true" />
                </span>
                {index === 1 ? (
                  <span className="rounded-full bg-cyan-300 px-3 py-1 text-xs font-extrabold text-slate-950">
                    Default
                  </span>
                ) : null}
              </div>
              <h3 className="text-2xl font-extrabold text-white">{drone.name}</h3>
              <p className="mt-3 text-sm leading-6 text-slate-300">{drone.description}</p>
              <div className="mt-6 grid gap-3">
                <Spec icon={Package} label="Max payload" value={`${drone.maxWeight} kg`} />
                <Spec icon={BatteryCharging} label="Range" value={`${drone.maxRange} km`} />
                <Spec icon={Gauge} label="Speed" value={`${drone.speed} km/h`} />
              </div>
              <p className="mt-5 rounded-2xl border border-white/10 bg-white/[0.04] p-4 text-sm leading-6 text-slate-300">
                <span className="font-extrabold text-white">Best for:</span> {drone.bestFor}
              </p>
              <button type="button" className="button-secondary mt-5 w-full cursor-pointer">
                Select drone
              </button>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

function Spec({ icon: Icon, label, value }: { icon: typeof Package; label: string; value: string }) {
  return (
    <div className="flex items-center justify-between rounded-2xl border border-white/10 bg-slate-950/45 p-3">
      <span className="flex items-center gap-2 text-sm font-semibold text-slate-300">
        <Icon className="h-4 w-4 text-cyan-200" aria-hidden="true" />
        {label}
      </span>
      <span className="font-extrabold text-white">{value}</span>
    </div>
  );
}
