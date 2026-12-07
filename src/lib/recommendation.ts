import type { Laptop, Recommendation, UserPreference } from "@/types/laptop";
import { cosineSimilarity } from "./cosineSimilarity";
import { weightedScoring } from "./scoring";
import { normalizeVector } from "./vector";

export function getRecommendations(dataset: Laptop[], preference: UserPreference): Recommendation[] {
  if (preference.minBudget > preference.maxBudget) return [];
  return dataset.filter((laptop) => laptop.minPrice <= preference.maxBudget && laptop.maxPrice >= preference.minBudget).map((laptop) => {
    const weightedScore = weightedScoring(laptop.vector, preference.weights);
    const cosineScore = cosineSimilarity(normalizeVector(preference.target), normalizeVector(laptop.vector)) * 100;
    const finalScore = weightedScore * 0.5 + cosineScore * 0.5;
    return { ...laptop, weightedScore, cosineScore, finalScore };
  }).sort((a, b) => b.finalScore - a.finalScore);
}
