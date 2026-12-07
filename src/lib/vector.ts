import type { LaptopVector } from "@/types/laptop";

// Urutan fitur: CPU score, RAM GB, Storage GB, Battery score, GPU score.
export function normalizeVector(vector: LaptopVector): number[] {
  return [Math.min(vector[0] / 100, 1), Math.min(vector[1] / 64, 1), Math.min(vector[2] / 2048, 1), Math.min(vector[3] / 100, 1), Math.min(vector[4] / 100, 1)];
}
