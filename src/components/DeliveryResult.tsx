import { AlertTriangle, CheckCircle2, Clock, DollarSign, Plane, Route } from "lucide-react";
import { motion } from "framer-motion";
import type { DeliveryResult as DeliveryResultType } from "../types/delivery";

type DeliveryResultProps = {
  result: DeliveryResultType;
};

export default function DeliveryResult({ result }: DeliveryResultProps) {
  const droneName = result.selectedDrone?.name ?? "No drone available";
  const items = [
    { icon: Plane, label: "Selected drone", value: droneName },
    { icon: Clock, label: "Estimated time", value: result.available ? `${result.eta} min` : "Not available" },
    { icon: DollarSign, label: "Estimated price", value: result.available ? `$${result.price}` : "$0" },
    { icon: Route, label: "Route", value: `${result.distance} km / ${result.weight} kg` },
  ];

  return (
    <motion.aside
      key={`${result.available}-${result.eta}-${result.price}-${result.reason}`}
      initial={{ opacity: 0, x: 26 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      transition={{ duration: 0.28, ease: "easeOut" }}
      className="glass rounded-[1.5rem] p-5"
    >
      <div
        className={`rounded-2xl border p-4 ${
          result.available ? "border-emerald-300/20 bg-emerald-300/10" : "border-amber-300/20 bg-amber-300/10"
        }`}
      >
        <div className="flex items-start gap-3">
          <span
            className={`mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${
              result.available ? "bg-emerald-300/18 text-emerald-200" : "bg-amber-300/18 text-amber-200"
            }`}
          >
            {result.available ? (
              <CheckCircle2 className="h-5 w-5" aria-hidden="true" />
            ) : (
              <AlertTriangle className="h-5 w-5" aria-hidden="true" />
            )}
          </span>
          <div>
            <h3 className="text-lg font-extrabold text-white">
              {result.available ? "Delivery available" : "Delivery unavailable"}
            </h3>
            <p className="mt-1 text-sm leading-6 text-slate-300">
              {result.available
                ? `Your package can be delivered by ${droneName}.`
                : `Reason: ${result.reason ?? "The route cannot be completed."}`}
            </p>
          </div>
        </div>
      </div>

      <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
        {items.map((item) => {
          const Icon = item.icon;
          return (
            <div key={item.label} className="rounded-2xl border border-white/10 bg-white/[0.04] p-4">
              <Icon className="mb-3 h-5 w-5 text-cyan-200" aria-hidden="true" />
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-slate-500">{item.label}</p>
              <p className="mt-1 text-base font-extrabold text-white">{item.value}</p>
            </div>
          );
        })}
      </div>

      <div className="mt-5 rounded-2xl border border-white/10 bg-slate-950/45 p-4">
        <div className="flex items-center justify-between gap-4">
          <span className="text-sm font-semibold text-slate-300">Delivery priority</span>
          <span className="rounded-full border border-cyan-300/20 bg-cyan-300/10 px-3 py-1 text-sm font-extrabold text-cyan-100">
            {result.priority}
          </span>
        </div>
        <div className="mt-3 flex items-center justify-between gap-4">
          <span className="text-sm font-semibold text-slate-300">Delivery status</span>
          <span className="text-sm font-extrabold text-white">{result.available ? "Ready to dispatch" : "Blocked"}</span>
        </div>
      </div>
    </motion.aside>
  );
}
