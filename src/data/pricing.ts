import type { DeliveryType } from "../types/delivery";

export type PricingPlan = {
  id: DeliveryType;
  name: string;
  description: string;
  baseLabel: string;
  features: string[];
};

export const pricingPlans: PricingPlan[] = [
  {
    id: "free",
    name: "Free",
    description: "Flexible deliveries for non-urgent packages.",
    baseLabel: "$0",
    features: ["Low priority", "Longer waiting time", "Basic tracking", "Good for flexible deliveries"],
  },
  {
    id: "standard",
    name: "Standard",
    description: "Balanced speed and cost for everyday urban logistics.",
    baseLabel: "From $7",
    features: ["Balanced speed", "Real-time tracking", "Route optimization", "Best for daily deliveries"],
  },
  {
    id: "express",
    name: "Express",
    description: "Priority dispatch for medicine, electronics and urgent parcels.",
    baseLabel: "From $15",
    features: ["Highest priority", "Fastest drone assignment", "Advanced tracking", "Best for urgent deliveries"],
  },
];
