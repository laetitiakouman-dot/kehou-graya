import Image from "next/image";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowLeft, ShoppingCart } from "lucide-react";
import { restaurants, dishes } from "@/lib/data";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { notFound } from "next/navigation";
import Link from "next/link";

export default function RestaurantDetailPage({ params }: { params: { id: string } }) {
  const restaurant = restaurants.find((r) => r.id === params.id);
  const restaurantDishes = dishes.filter((d) => d.restaurantId === params.id);

  if (!restaurant) {
    notFound();
  }

  const restaurantImage = PlaceHolderImages.find(
    (img) => img.id === restaurant.imageId
  );

  return (
    <div>
        <div className="relative w-full h-64 md:h-80">
            {restaurantImage && (
                <Image
                src={restaurantImage.imageUrl}
                alt={restaurantImage.description}
                fill
                className="object-cover"
                data-ai-hint={restaurantImage.imageHint}
                priority
                />
            )}
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
            <div className="relative container mx-auto px-4 md:px-6 h-full flex flex-col justify-end pb-8 text-white">
                <h1 className="text-4xl font-headline font-bold tracking-tighter sm:text-5xl md:text-6xl">
                    {restaurant.name}
                </h1>
                <p className="max-w-[700px] text-lg mt-2">{restaurant.description}</p>
            </div>
        </div>

        <div className="container mx-auto px-4 md:px-6 py-12">
            <div className="mb-8">
                <Button asChild variant="outline">
                    <Link href="/restaurants">
                        <ArrowLeft className="mr-2 h-4 w-4" />
                        Retour aux restaurants
                    </Link>
                </Button>
            </div>

            <h2 className="text-3xl font-headline font-bold tracking-tighter sm:text-4xl mb-8">Menu</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {restaurantDishes.map((dish) => {
                    const dishImage = PlaceHolderImages.find((img) => img.id === dish.imageId);
                    return (
                        <Card key={dish.id} className="overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300 flex flex-col">
                            <CardHeader className="p-0">
                                <div className="aspect-[4/3] relative">
                                    {dishImage && (
                                        <Image
                                            src={dishImage.imageUrl}
                                            alt={dishImage.description}
                                            fill
                                            className="object-cover"
                                            data-ai-hint={dishImage.imageHint}
                                        />
                                    )}
                                </div>
                            </CardHeader>
                            <CardContent className="p-6 flex-grow">
                                <CardTitle className="font-headline text-xl">{dish.name}</CardTitle>
                                <CardDescription className="mt-2 text-base">{dish.description}</CardDescription>
                            </CardContent>
                            <CardFooter className="p-6 pt-0 flex justify-between items-center">
                                <p className="font-bold text-lg text-primary">{dish.price}</p>
                                <Button>
                                    <ShoppingCart className="mr-2 h-4 w-4" />
                                    Ajouter au panier
                                </Button>
                            </CardFooter>
                        </Card>
                    );
                })}
            </div>
        </div>
    </div>
  );
}
