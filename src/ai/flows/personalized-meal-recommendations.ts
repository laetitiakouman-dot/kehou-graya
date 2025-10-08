'use server';
/**
 * @fileOverview This file defines a Genkit flow for generating personalized meal recommendations.
 *
 * - personalizedMealRecommendations - A function that generates personalized meal recommendations.
 * - PersonalizedMealRecommendationsInput - The input type for the personalizedMealRecommendations function.
 * - PersonalizedMealRecommendationsOutput - The return type for the personalizedMealRecommendations function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const PersonalizedMealRecommendationsInputSchema = z.object({
  dietaryPreferences: z
    .string()
    .describe('The user\'s dietary preferences (e.g., vegetarian, vegan, gluten-free).'),
  pastOrders: z
    .string()
    .describe('A list of the user\'s past orders, including dish names and dates.'),
  subscriptionPlan: z
    .string()
    .describe('The user\'s current subscription plan (e.g., weekly, monthly).'),
  customerProfile: z
    .string()
    .describe('The user\'s profile, including age, location, and eating habits.'),
});
export type PersonalizedMealRecommendationsInput = z.infer<
  typeof PersonalizedMealRecommendationsInputSchema
>;

const PersonalizedMealRecommendationsOutputSchema = z.object({
  recommendations: z
    .string()
    .describe('A list of personalized meal recommendations based on the user\'s preferences.'),
});
export type PersonalizedMealRecommendationsOutput = z.infer<
  typeof PersonalizedMealRecommendationsOutputSchema
>;

export async function personalizedMealRecommendations(
  input: PersonalizedMealRecommendationsInput
): Promise<PersonalizedMealRecommendationsOutput> {
  return personalizedMealRecommendationsFlow(input);
}

const personalizedMealRecommendationsPrompt = ai.definePrompt({
  name: 'personalizedMealRecommendationsPrompt',
  input: {schema: PersonalizedMealRecommendationsInputSchema},
  output: {schema: PersonalizedMealRecommendationsOutputSchema},
  prompt: `You are an AI assistant that provides personalized meal recommendations based on user preferences.

  Consider the following information about the user:
  Dietary Preferences: {{{dietaryPreferences}}}
  Past Orders: {{{pastOrders}}}
  Subscription Plan: {{{subscriptionPlan}}}
  Customer Profile: {{{customerProfile}}}

  Based on this information, provide a list of meal recommendations that are tailored to the user's tastes and preferences.
  The meal recommendations should be formatted as a JSON list.
  Make sure to recommend local Ivorian meals.
  Make sure the list has at least 3 recommendations.
  `,
});

const personalizedMealRecommendationsFlow = ai.defineFlow(
  {
    name: 'personalizedMealRecommendationsFlow',
    inputSchema: PersonalizedMealRecommendationsInputSchema,
    outputSchema: PersonalizedMealRecommendationsOutputSchema,
  },
  async input => {
    const {output} = await personalizedMealRecommendationsPrompt(input);
    return output!;
  }
);
