export type DeliveryType = "free" | "standard" | "express";

export type PackageType = "documents" | "food" | "medicine" | "electronics" | "other";

export type Drone = {
  id: string;
  name: string;
  maxWeight: number;
  maxRange: number;
  speed: number;
  bestFor: string;
  description: string;
};

export type DeliveryInput = {
  pickup: string;
  destination: string;
  weight: number;
  distance: number;
  deliveryType: DeliveryType;
  packageType: PackageType;
};

export type DeliveryResult = {
  available: boolean;
  reason?: string;
  selectedDrone?: Drone;
  eta: number;
  price: number;
  priority: string;
  distance: number;
  weight: number;
  deliveryType: DeliveryType;
  packageType: PackageType;
};
