import { motion } from "framer-motion";
import SectionHeader from "./SectionHeader";
import { features } from "../data/features";
import { fadeUp, staggerContainer } from "./ScrollReveal";

export default function FeaturesSection() {
  return (
    <section className="section-band">
      <div className="container">
        <SectionHeader
          eyebrow="Platform"
          title="Built for smart urban logistics"
          subtitle="Every workflow is designed around route safety, real-time status and predictable dispatch."
        />
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={staggerContainer}
          className="grid gap-4 md:grid-cols-2 lg:grid-cols-3"
        >
          {features.map((feature) => {
            const Icon = feature.icon;
            return (
              <motion.article key={feature.title} variants={fadeUp} className="premium-card p-5">
                <span className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-cyan-300/12 text-cyan-200">
                  <Icon className="h-6 w-6" aria-hidden="true" />
                </span>
                <h3 className="text-lg font-extrabold text-white">{feature.title}</h3>
                <p className="mt-3 text-sm leading-6 text-slate-300">{feature.description}</p>
              </motion.article>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
