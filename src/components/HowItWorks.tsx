import { MapPin, Navigation2, RadioTower, SlidersHorizontal } from "lucide-react";
import { motion } from "framer-motion";
import SectionHeader from "./SectionHeader";
import { fadeUp, staggerContainer } from "./ScrollReveal";

const steps = [
  {
    icon: MapPin,
    title: "Choose pickup point",
    description: "Set the location where the package should be collected.",
  },
  {
    icon: Navigation2,
    title: "Set destination",
    description: "Enter the delivery address and let the system plan the route.",
  },
  {
    icon: SlidersHorizontal,
    title: "Select delivery type",
    description: "Choose Free, Standard, or Express depending on priority.",
  },
  {
    icon: RadioTower,
    title: "Track in real time",
    description: "Follow your drone delivery status from takeoff to arrival.",
  },
];

export default function HowItWorks() {
  return (
    <section id="how" className="section-band">
      <div className="container">
        <SectionHeader
          eyebrow="Process"
          title="How DroneRoute works"
          subtitle="From pickup to delivery, every step is optimized automatically."
        />
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={staggerContainer}
          className="grid gap-4 md:grid-cols-2 lg:grid-cols-4"
        >
          {steps.map((step, index) => {
            const Icon = step.icon;
            return (
              <motion.article key={step.title} variants={fadeUp} className="premium-card p-5">
                <div className="mb-5 flex items-center justify-between">
                  <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-cyan-300/12 text-cyan-200">
                    <Icon className="h-6 w-6" aria-hidden="true" />
                  </span>
                  <span className="text-sm font-extrabold text-slate-500">0{index + 1}</span>
                </div>
                <h3 className="text-lg font-extrabold text-white">{step.title}</h3>
                <p className="mt-3 text-sm leading-6 text-slate-300">{step.description}</p>
              </motion.article>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
