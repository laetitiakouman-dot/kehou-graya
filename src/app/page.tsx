import Image from "next/image";
import Link from "next/link";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowRight, UtensilsCrossed } from "lucide-react";
import { restaurants, subscriptions } from "@/lib/data";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import PersonalizedRecommendations from "@/app/components/personalized-recommendations";

export default function Home() {
  const heroImage = PlaceHolderImages.find((img) => img.id === "hero-1");
  const featuredRestaurants = restaurants.slice(0, 3);
  const featuredSubscription = subscriptions.find(sub => sub.recommended);

  return (
    <div className="flex flex-col min-h-[100dvh]">
      <section className="relative w-full h-[60vh] md:h-[70vh]">
        {heroImage && (
          <Image
            src={heroImage.imageUrl}
            alt={heroImage.description}
            fill
            className="object-cover"
            data-ai-hint={heroImage.imageHint}
            priority
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-black/10" />
        <div className="relative container mx-auto px-4 md:px-6 h-full flex flex-col items-center justify-center text-center text-white">
          <h1 className="text-4xl font-headline font-bold tracking-tighter sm:text-5xl md:text-6xl lg:text-7xl">
            Goûtez au Cœur de la Côte d'Ivoire
          </h1>
          <p className="mx-auto max-w-[700px] text-lg md:text-xl mt-4">
            Découvrez la cuisine ivoirienne authentique de restaurants locaux, livrée directement à votre porte.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row gap-4">
            <Button asChild size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground">
              <Link href="/restaurants">Explorer les plats</Link>
            </Button>
            <Button asChild size="lg" variant="secondary">
              <Link href="/subscriptions">Voir les abonnements</Link>
            </Button>
          </div>
        </div>
      </section>

      <section id="restaurants" className="w-full py-12 md:py-24 lg:py-32 bg-secondary">
        <div className="container mx-auto px-4 md:px-6">
          <div className="flex flex-col items-center justify-center space-y-4 text-center">
            <div className="space-y-2">
              <h2 className="text-3xl font-headline font-bold tracking-tighter sm:text-5xl">Nos meilleurs restaurants</h2>
              <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                Nous nous associons avec les meilleurs restaurants ivoiriens indépendants pour vous offrir un goût de chez vous.
              </p>
            </div>
          </div>
          <div className="mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 pt-12">
            {featuredRestaurants.map((restaurant) => {
              const restaurantImage = PlaceHolderImages.find(
                (img) => img.id === restaurant.imageId
              );
              return (
                <Card key={restaurant.id} className="overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300">
                  <CardHeader className="p-0">
                    <div className="aspect-video relative">
                      {restaurantImage && (
                        <Image
                          src={restaurantImage.imageUrl}
                          alt={restaurantImage.description}
                          fill
                          className="object-cover"
                          data-ai-hint={restaurantImage.imageHint}
                        />
                      )}
                    </div>
                  </CardHeader>
                  <CardContent className="p-6">
                    <CardTitle className="font-headline text-2xl">{restaurant.name}</CardTitle>
                    <CardDescription className="mt-2">{restaurant.description}</CardDescription>
                  </CardContent>
                  <CardFooter className="p-6 pt-0">
                    <Button asChild variant="outline" className="w-full">
                      <Link href={`/restaurants/${restaurant.id}`}>Voir le menu <ArrowRight className="ml-2 h-4 w-4" /></Link>
                    </Button>
                  </CardFooter>
                </Card>
              );
            })}
          </div>
          <div className="text-center mt-12">
            <Button asChild size="lg" variant="link" className="text-accent text-lg">
              <Link href="/restaurants">
                Voir tous les restaurants <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
          </div>
        </div>
      </section>
      
      {featuredSubscription && (
         <section id="subscriptions" className="w-full py-12 md:py-24 lg:py-32">
          <div className="container mx-auto px-4 md:px-6">
            <div className="flex flex-col md:flex-row items-center justify-center gap-8 md:gap-16">
              <div className="flex-1 space-y-4">
                <h2 className="text-3xl font-headline font-bold tracking-tighter sm:text-5xl">Abonnements hebdomadaires et mensuels</h2>
                <p className="text-muted-foreground md:text-xl">
                  Savourez des repas ivoiriens variés et typiques livrés rapidement, avec des avantages selon votre formule. Nous rendons la cuisine locale accessible, pratique et abordable.
                </p>
                <Button asChild size="lg" className="mt-4">
                  <Link href="/subscriptions">Découvrir les abonnements</Link>
                </Button>
              </div>
               <div className="flex-1">
                 <Card className="bg-accent text-accent-foreground shadow-2xl scale-105">
                  <CardHeader>
                    <CardTitle className="text-2xl font-headline">{featuredSubscription.title}</CardTitle>
                    <CardDescription className="text-accent-foreground/80 pt-2">Notre formule la plus populaire !</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="text-4xl font-bold">{featuredSubscription.price}</div>
                    <ul className="mt-4 space-y-2">
                      {featuredSubscription.features.map((feature, i) => (
                        <li key={i} className="flex items-center gap-2">
                          <UtensilsCrossed className="h-4 w-4 text-primary" />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                  <CardFooter>
                    <Button variant="secondary" className="w-full text-accent font-bold">
                       {featuredSubscription.cta}
                    </Button>
                  </CardFooter>
                </Card>
               </div>
            </div>
          </div>
        </section>
      )}

      <section id="recommendations" className="w-full py-12 md:py-24 lg:py-32 bg-secondary">
        <div className="container mx-auto px-4 md:px-6">
           <div className="flex flex-col items-center justify-center space-y-4 text-center">
            <div className="space-y-2">
              <h2 className="text-3xl font-headline font-bold tracking-tighter sm:text-5xl">Personnalisé pour vous</h2>
              <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                Laissez notre chef IA apprendre vos goûts et vous recommander les plats ivoiriens parfaits pour vous.
              </p>
            </div>
          </div>
          <div className="mt-12 max-w-4xl mx-auto">
            <PersonalizedRecommendations />
          </div>
        </div>
      </section>
    </div>
  );
}
