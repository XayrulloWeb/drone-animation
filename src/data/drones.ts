import type { Drone } from "../types/delivery";

export const drones: Drone[] = [
  {
    id: "light",
    name: "Light Drone",
    maxWeight: 2,
    maxRange: 8,
    speed: 40,
    bestFor: "Documents and small parcels",
    description: "A compact city drone for urgent lightweight deliveries.",
  },
  {
    id: "standard",
    name: "Standard Drone",
    maxWeight: 5,
    maxRange: 15,
    speed: 55,
    bestFor: "Food, medicine and daily deliveries",
    description: "The default fleet option for balanced speed, range and payload.",
  },
  {
    id: "cargo",
    name: "Cargo Drone",
    maxWeight: 10,
    maxRange: 25,
    speed: 45,
    bestFor: "Heavy packages and long-distance delivery",
    description: "A stable heavy-lift drone for larger packages and extended routes.",
  },
];
