import type { LaptopVector } from "@/types/laptop";
import { normalizeVector } from "./vector";

export function weightedScoring(vector: LaptopVector, weights: LaptopVector): number {
  const values = normalizeVector(vector);
  const totalWeight = weights.reduce((sum, weight) => sum + weight, 0);
  if (totalWeight <= 0) return 0;
  const result = values.reduce((sum, value, index) => sum + value * weights[index], 0);
  return (result / totalWeight) * 100;
}
