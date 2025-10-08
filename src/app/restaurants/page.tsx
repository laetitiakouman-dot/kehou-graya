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
import { ArrowRight } from "lucide-react";
import { restaurants } from "@/lib/data";
import { PlaceHolderImages } from "@/lib/placeholder-images";

export default function RestaurantsPage() {
  return (
    <div className="container mx-auto px-4 md:px-6 py-12 md:py-20">
      <div className="space-y-4 text-center mb-12">
        <h1 className="text-4xl font-headline font-bold tracking-tighter sm:text-5xl md:text-6xl">
          Nos restaurants partenaires
        </h1>
        <p className="mx-auto max-w-[700px] text-muted-foreground md:text-xl">
          Explorez les saveurs riches et diverses de la Côte d'Ivoire à travers notre sélection de restaurants locaux.
        </p>
      </div>
      <div className="mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
        {restaurants.map((restaurant) => {
          const restaurantImage = PlaceHolderImages.find(
            (img) => img.id === restaurant.imageId
          );
          return (
            <Card key={restaurant.id} className="overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300 flex flex-col">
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
              <CardContent className="p-6 flex-grow">
                <CardTitle className="font-headline text-2xl">{restaurant.name}</CardTitle>
                <p className="text-sm text-primary font-semibold mt-1">{restaurant.cuisine}</p>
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
    </div>
  );
}
