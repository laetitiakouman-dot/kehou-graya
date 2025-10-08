import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { subscriptions } from "@/lib/data";
import { cn } from "@/lib/utils";
import { CheckCircle2 } from "lucide-react";

export default function SubscriptionsPage() {
  return (
    <div className="container mx-auto px-4 md:px-6 py-12 md:py-20">
      <div className="space-y-4 text-center mb-12">
        <h1 className="text-4xl font-headline font-bold tracking-tighter sm:text-5xl md:text-6xl">
          Plans d'abonnement
        </h1>
        <p className="mx-auto max-w-[700px] text-muted-foreground md:text-xl">
          Choisissez un plan qui correspond à votre style de vie et savourez des repas ivoiriens authentiques livrés chez vous.
        </p>
      </div>
      <div className="mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 items-start">
        {subscriptions.map((plan) => (
          <Card 
            key={plan.id} 
            className={cn(
                "shadow-lg hover:shadow-2xl transition-all duration-300 flex flex-col h-full", 
                plan.recommended && "border-primary border-2 shadow-primary/20 scale-105"
            )}
          >
            {plan.recommended && (
                <div className="bg-primary text-center py-2 text-sm font-bold text-primary-foreground">
                    Le plus populaire
                </div>
            )}
            <CardHeader className="p-8">
              <CardTitle className="font-headline text-3xl">{plan.title}</CardTitle>
              <CardDescription className="pt-2 text-base">{plan.description}</CardDescription>
            </CardHeader>
            <CardContent className="p-8 pt-0 flex-grow">
              <div className="text-4xl font-bold mb-6">{plan.price}</div>
              <ul className="space-y-3">
                {plan.features.map((feature, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <CheckCircle2 className="h-5 w-5 text-primary mt-0.5 shrink-0" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
            <CardFooter className="p-8 pt-0">
                <Button size="lg" className={cn("w-full", !plan.recommended && "bg-accent hover:bg-accent/90")}>
                    {plan.cta}
                </Button>
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  );
}
