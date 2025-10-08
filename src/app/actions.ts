"use server";

import { personalizedMealRecommendations, PersonalizedMealRecommendationsInput } from "@/ai/flows/personalized-meal-recommendations";
import { z } from "zod";

const recommendationSchema = z.object({
  dietaryPreferences: z.string(),
  pastOrders: z.string(),
  subscriptionPlan: z.string(),
  customerProfile: z.string(),
});

export async function getMealRecommendations(input: PersonalizedMealRecommendationsInput) {
  const validatedInput = recommendationSchema.safeParse(input);

  if (!validatedInput.success) {
    return {
      error: "Entrée invalide.",
      recommendations: null,
    };
  }

  try {
    const result = await personalizedMealRecommendations(validatedInput.data);
    return {
      error: null,
      recommendations: result.recommendations,
    };
  } catch (e) {
    console.error(e);
    return {
      error: "Une erreur s'est produite lors de la génération des recommandations. Veuillez réessayer.",
      recommendations: null,
    };
  }
}
