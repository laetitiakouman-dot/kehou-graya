"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { useToast } from "@/hooks/use-toast";
import { getMealRecommendations } from "@/app/actions";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Loader2, Sparkles } from "lucide-react";

const formSchema = z.object({
  dietaryPreferences: z.string().min(1, "Veuillez sélectionner une préférence alimentaire."),
  pastOrders: z.string().min(1, "Veuillez fournir quelques commandes passées."),
  subscriptionPlan: z.string().min(1, "Veuillez sélectionner votre plan d'abonnement."),
  customerProfile: z.string().min(1, "Veuillez nous en dire un peu plus sur vous."),
});

type FormData = z.infer<typeof formSchema>;

export default function PersonalizedRecommendations() {
  const { toast } = useToast();
  const [loading, setLoading] = useState(false);
  const [recommendations, setRecommendations] = useState<string[]>([]);

  const form = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      dietaryPreferences: "none",
      pastOrders: "Attiéké & Poisson Braisé, Poulet Braisé, Alloco",
      subscriptionPlan: "none",
      customerProfile: "28 ans, vit à Abidjan, aime la nourriture épicée et essayer de nouvelles choses.",
    },
  });

  async function onSubmit(values: FormData) {
    setLoading(true);
    setRecommendations([]);

    const result = await getMealRecommendations(values);

    setLoading(false);

    if (result.error || !result.recommendations) {
      toast({
        variant: "destructive",
        title: "Oh non ! Quelque chose s'est mal passé.",
        description: result.error || "Impossible de récupérer les recommandations.",
      });
      return;
    }

    try {
        const parsedRecommendations = JSON.parse(result.recommendations);
        if (Array.isArray(parsedRecommendations)) {
            setRecommendations(parsedRecommendations);
        } else {
            throw new Error("Les recommandations ne sont pas dans le format attendu.");
        }
    } catch (error) {
         toast({
            variant: "destructive",
            title: "Erreur de formatage",
            description: "Impossible d'afficher les recommandations. Veuillez réessayer.",
        });
    }
  }

  return (
    <Card className="shadow-xl">
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)}>
          <CardHeader>
            <CardTitle className="font-headline text-2xl flex items-center gap-2">
              <Sparkles className="h-6 w-6 text-primary" />
              Recommandations par l'IA
            </CardTitle>
            <CardDescription>
              Remplissez vos préférences ci-dessous et laissez notre IA vous suggérer votre prochain plat préféré.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <FormField
                control={form.control}
                name="dietaryPreferences"
                render={({ field }) => (
                    <FormItem>
                    <FormLabel>Préférences alimentaires</FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                        <SelectTrigger>
                            <SelectValue placeholder="Sélectionnez une préférence" />
                        </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                        <SelectItem value="none">Aucune</SelectItem>
                        <SelectItem value="vegetarian">Végétarien</SelectItem>
                        <SelectItem value="vegan">Végétalien</SelectItem>
                        <SelectItem value="halal">Halal</SelectItem>
                        </SelectContent>
                    </Select>
                    <FormMessage />
                    </FormItem>
                )}
                />
                 <FormField
                control={form.control}
                name="subscriptionPlan"
                render={({ field }) => (
                    <FormItem>
                    <FormLabel>Plan d'abonnement</FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                        <SelectTrigger>
                            <SelectValue placeholder="Sélectionnez votre plan" />
                        </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                        <SelectItem value="none">Aucun</SelectItem>
                        <SelectItem value="weekly">Hebdomadaire</SelectItem>
                        <SelectItem value="monthly">Mensuel</SelectItem>
                        </SelectContent>
                    </Select>
                    <FormMessage />
                    </FormItem>
                )}
                />
            </div>
            
            <FormField
              control={form.control}
              name="pastOrders"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Vos plats favoris passés</FormLabel>
                  <FormControl>
                    <Textarea placeholder="ex: Garba, Foutou Banane, Poulet Braisé" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="customerProfile"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>À propos de vous</FormLabel>
                  <FormControl>
                    <Textarea placeholder="Parlez-nous de votre âge, de votre lieu de résidence et de vos habitudes alimentaires." {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </CardContent>
          <CardFooter className="flex-col items-start">
            <Button type="submit" disabled={loading} size="lg">
              {loading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Génération en cours...
                </>
              ) : (
                "Obtenir des recommandations"
              )}
            </Button>
            {recommendations.length > 0 && (
                <div className="mt-6 w-full rounded-lg border bg-secondary p-4">
                    <h3 className="font-headline text-lg font-semibold mb-2">Voici vos recommandations :</h3>
                    <ul className="list-disc list-inside space-y-1">
                        {recommendations.map((rec, index) => (
                            <li key={index}>{rec}</li>
                        ))}
                    </ul>
                </div>
            )}
          </CardFooter>
        </form>
      </Form>
    </Card>
  );
}
