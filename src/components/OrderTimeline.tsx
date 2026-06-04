import { CheckCircle2, CircleDot, PackageCheck, Plane, RadioTower, Send } from "lucide-react";
import { motion } from "framer-motion";
import SectionHeader from "./SectionHeader";

const steps = [
  {
    icon: CircleDot,
    title: "Order created",
    description: "The delivery request has been received.",
  },
  {
    icon: PackageCheck,
    title: "Drone selected",
    description: "The system selected the best drone for the package.",
  },
  {
    icon: Send,
    title: "Package picked up",
    description: "The drone collected the package from pickup point.",
  },
  {
    icon: Plane,
    title: "In flight",
    description: "The drone is following the optimized route.",
  },
  {
    icon: CheckCircle2,
    title: "Delivered",
    description: "The package arrived at the destination.",
  },
];

export default function OrderTimeline() {
  return (
    <section className="section-band">
      <div className="container">
        <SectionHeader
          eyebrow="Timeline"
          title="From order to delivery"
          subtitle="The final story shows each operational state as the drone moves through the delivery lifecycle."
        />
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65, ease: "easeOut" }}
          className="glass relative overflow-hidden rounded-[1.75rem] p-5 sm:p-8"
        >
          <div className="absolute left-8 top-10 h-[calc(100%-5rem)] w-px bg-white/10 lg:left-10" />
          <motion.div
            className="absolute left-8 top-10 w-px bg-cyan-300 shadow-glow lg:left-10"
            initial={{ height: 0 }}
            whileInView={{ height: "calc(100% - 5rem)" }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 1.6, ease: "easeInOut" }}
          />
          <div className="relative grid gap-4">
            {steps.map((step, index) => {
              const Icon = step.icon;
              return (
                <motion.article
                  key={step.title}
                  initial={{ opacity: 0, x: 24 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.55, ease: "easeOut", delay: index * 0.1 }}
                  className="relative ml-12 grid gap-3 rounded-2xl border border-white/10 bg-slate-950/42 p-4 sm:grid-cols-[auto_1fr_auto] sm:items-center"
                >
                  <span className="absolute -left-[0.85rem] mt-2 flex h-10 w-10 items-center justify-center rounded-full border border-cyan-200/40 bg-cyan-300 text-slate-950 shadow-glow lg:-left-[0.62rem]">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-lg font-extrabold text-white">{step.title}</p>
                    <p className="mt-1 text-sm leading-6 text-slate-300">{step.description}</p>
                  </div>
                  <span className="inline-flex w-fit items-center gap-2 rounded-full border border-emerald-300/20 bg-emerald-300/10 px-3 py-1 text-sm font-bold text-emerald-100">
                    <RadioTower className="h-4 w-4" aria-hidden="true" />
                    Active
                  </span>
                </motion.article>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
