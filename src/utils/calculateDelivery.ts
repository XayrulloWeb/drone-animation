import { drones } from "../data/drones";
import type { DeliveryInput, DeliveryResult } from "../types/delivery";

const deliveryModes = {
  free: { timeMultiplier: 1.8, priority: "Low" },
  standard: { timeMultiplier: 1.2, priority: "Normal" },
  express: { timeMultiplier: 0.8, priority: "High" },
};

export function calculateDelivery(input: DeliveryInput): DeliveryResult {
  const weight = Number.isFinite(input.weight) ? input.weight : 0;
  const distance = Number.isFinite(input.distance) ? input.distance : 0;
  const mode = deliveryModes[input.deliveryType];

  const selectedDrone = drones.find((drone) => weight <= drone.maxWeight);
  const baseResult = {
    eta: 0,
    price: 0,
    priority: mode.priority,
    distance,
    weight,
    deliveryType: input.deliveryType,
    packageType: input.packageType,
  };

  if (!selectedDrone) {
    return {
      ...baseResult,
      available: false,
      reason: "Package is too heavy. Maximum supported weight is 10 kg.",
    };
  }

  if (distance > 25) {
    return {
      ...baseResult,
      selectedDrone,
      available: false,
      reason: "Distance exceeds maximum supported range.",
    };
  }

  if (distance > selectedDrone.maxRange) {
    return {
      ...baseResult,
      selectedDrone,
      available: false,
      reason: "Route is too long for the selected drone.",
    };
  }

  const baseTime = (distance / selectedDrone.speed) * 60;
  const eta = Math.ceil(baseTime * mode.timeMultiplier);
  const price =
    input.deliveryType === "free"
      ? 0
      : input.deliveryType === "standard"
        ? distance * 1.5 + weight * 2
        : distance * 2.5 + weight * 3;

  return {
    ...baseResult,
    available: true,
    selectedDrone,
    eta,
    price: Math.round(price),
  };
}
