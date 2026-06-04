import { Check, Sparkles } from "lucide-react";
import { motion } from "framer-motion";
import SectionHeader from "./SectionHeader";
import { pricingPlans } from "../data/pricing";
import { fadeUp, staggerContainer } from "./ScrollReveal";

export default function PricingSection() {
  return (
    <section id="pricing" className="section-band">
      <div className="container">
        <SectionHeader
          eyebrow="Pricing"
          title="Choose priority, not complexity"
          subtitle="Mock pricing shows how distance, weight and urgency shape the final delivery cost."
        />
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={staggerContainer}
          className="grid gap-5 lg:grid-cols-3"
        >
          {pricingPlans.map((plan) => {
            const popular = plan.id === "standard";
            return (
              <motion.article
                key={plan.id}
                variants={fadeUp}
                className={`premium-card relative p-6 ${popular ? "border-cyan-300/[0.34] shadow-glow" : ""}`}
              >
                {popular ? (
                  <span className="absolute right-5 top-5 inline-flex items-center gap-1 rounded-full bg-cyan-300 px-3 py-1 text-xs font-extrabold text-slate-950">
                    <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                    Popular
                  </span>
                ) : null}
                <h3 className="text-2xl font-extrabold text-white">{plan.name}</h3>
                <p className="mt-3 min-h-12 text-sm leading-6 text-slate-300">{plan.description}</p>
                <p className="mt-6 text-4xl font-extrabold text-white">{plan.baseLabel}</p>
                <div className="mt-6 grid gap-3">
                  {plan.features.map((feature) => (
                    <div key={feature} className="flex items-center gap-3 text-sm font-semibold text-slate-300">
                      <span className="flex h-6 w-6 items-center justify-center rounded-full bg-emerald-300/14 text-emerald-200">
                        <Check className="h-4 w-4" aria-hidden="true" />
                      </span>
                      {feature}
                    </div>
                  ))}
                </div>
                <a href="#demo" className={popular ? "button-primary mt-7 w-full" : "button-secondary mt-7 w-full"}>
                  Start with {plan.name}
                </a>
              </motion.article>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
