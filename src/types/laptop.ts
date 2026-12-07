export type LaptopCondition = "Baru" | "Bekas" | "Belum ditentukan";
export type LaptopVector = [number, number, number, number, number];

export interface Laptop {
  id: string; brand: string; model: string; condition: LaptopCondition;
  minPrice: number; maxPrice: number; store: string; vector: LaptopVector;
}
export interface UserPreference {
  minBudget: number; maxBudget: number; target: LaptopVector; weights: LaptopVector;
}
export interface Recommendation extends Laptop {
  weightedScore: number; cosineScore: number; finalScore: number;
}
