import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Calculator, PackageOpen } from "lucide-react";
import SectionHeader from "./SectionHeader";
import DeliveryResult from "./DeliveryResult";
import { calculateDelivery } from "../utils/calculateDelivery";
import type { DeliveryInput, DeliveryType, PackageType } from "../types/delivery";

const deliveryTypes: { id: DeliveryType; label: string }[] = [
  { id: "free", label: "Free" },
  { id: "standard", label: "Standard" },
  { id: "express", label: "Express" },
];

const packageTypes: { id: PackageType; label: string }[] = [
  { id: "documents", label: "Documents" },
  { id: "food", label: "Food" },
  { id: "medicine", label: "Medicine" },
  { id: "electronics", label: "Electronics" },
  { id: "other", label: "Other" },
];

export default function DeliveryForm() {
  const [input, setInput] = useState<DeliveryInput>({
    pickup: "Logistics Center, Yunusabad",
    destination: "Residential District, Mirzo Ulugbek",
    weight: 2.4,
    distance: 12,
    deliveryType: "standard",
    packageType: "medicine",
  });

  const result = useMemo(() => calculateDelivery(input), [input]);

  const update = <Key extends keyof DeliveryInput>(key: Key, value: DeliveryInput[Key]) => {
    setInput((current) => ({ ...current, [key]: value }));
  };

  return (
    <section id="demo" className="section-band">
      <div className="container">
        <SectionHeader
          eyebrow="Interactive demo"
          title="Calculate delivery before takeoff"
          subtitle="Change route, weight or priority and DroneRoute recalculates drone fit, ETA, price and availability."
        />

        <div className="grid gap-6 lg:grid-cols-[1fr_0.9fr]">
          <motion.form
            initial={{ opacity: 0, x: -28 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, ease: "easeOut" }}
            className="glass rounded-[1.5rem] p-5"
          >
            <div className="mb-6 flex items-center gap-3">
              <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-cyan-300/12 text-cyan-200">
                <Calculator className="h-5 w-5" aria-hidden="true" />
              </span>
              <div>
                <h3 className="text-xl font-extrabold text-white">Delivery demo form</h3>
                <p className="text-sm text-slate-400">Mock data updates instantly.</p>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <label>
                <span className="field-label">Pickup location</span>
                <input className="field" value={input.pickup} onChange={(event) => update("pickup", event.target.value)} />
              </label>
              <label>
                <span className="field-label">Destination</span>
                <input
                  className="field"
                  value={input.destination}
                  onChange={(event) => update("destination", event.target.value)}
                />
              </label>
              <label>
                <span className="field-label">Package weight</span>
                <div className="relative">
                  <input
                    className="field pr-12"
                    type="number"
                    min="0.1"
                    max="15"
                    step="0.1"
                    value={input.weight}
                    onChange={(event) => update("weight", Number(event.target.value))}
                  />
                  <span className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-sm font-bold text-slate-400">
                    kg
                  </span>
                </div>
              </label>
              <label>
                <span className="field-label">Package type</span>
                <select
                  className="field"
                  value={input.packageType}
                  onChange={(event) => update("packageType", event.target.value as PackageType)}
                >
                  {packageTypes.map((type) => (
                    <option key={type.id} value={type.id}>
                      {type.label}
                    </option>
                  ))}
                </select>
              </label>
            </div>

            <div className="mt-5">
              <div className="mb-3 flex items-center justify-between gap-4">
                <label className="field-label mb-0" htmlFor="distance">
                  Distance
                </label>
                <span className="rounded-full bg-white/[0.08] px-3 py-1 text-sm font-extrabold text-white">{input.distance} km</span>
              </div>
              <input
                id="distance"
                className="w-full accent-cyan-300"
                type="range"
                min="1"
                max="30"
                value={input.distance}
                onChange={(event) => update("distance", Number(event.target.value))}
              />
            </div>

            <div className="mt-5">
              <p className="field-label">Delivery type</p>
              <div className="grid grid-cols-3 gap-2 rounded-2xl border border-white/10 bg-slate-950/45 p-1.5">
                {deliveryTypes.map((type) => (
                  <button
                    key={type.id}
                    type="button"
                    className={`h-11 cursor-pointer rounded-xl text-sm font-extrabold transition-colors ${
                      input.deliveryType === type.id
                        ? "bg-cyan-300 text-slate-950"
                        : "text-slate-300 hover:bg-white/[0.08] hover:text-white"
                    }`}
                    onClick={() => update("deliveryType", type.id)}
                  >
                    {type.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-5 flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.04] p-4">
              <PackageOpen className="h-5 w-5 shrink-0 text-cyan-200" aria-hidden="true" />
              <p className="text-sm leading-6 text-slate-300">
                Drone selection is automatic. Weight chooses the fleet tier, distance validates range.
              </p>
            </div>
          </motion.form>

          <AnimatePresence mode="wait">
            <DeliveryResult result={result} />
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
