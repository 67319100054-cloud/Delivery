'use client';

import Link from "next/link";
import Image from "next/image";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Carousel, CarouselContent, CarouselItem } from "@/components/ui/carousel";
import { Search, Star, Clock, Tag } from "lucide-react";
import Logo from "@/components/common/logo";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { useState } from "react";
import { useRestaurants } from "@/context/RestaurantProvider";
import { usePathname } from "next/navigation";

export default function RestaurantDiscoveryPage() {
  const { restaurants: allRestaurants } = useRestaurants();
  const getImage = (id: string) => PlaceHolderImages.find(img => img.id === id.replace('/images/', '').replace('.jpg', ''));
  const promotions = allRestaurants.filter(r => r.promotion && r.status === 'Active');
  
  const [searchQuery, setSearchQuery] = useState('');
  const pathname = usePathname();
  const isWebPreview = pathname.startsWith('/web');

  const activeRestaurants = allRestaurants.filter(r => r.status === 'Active');

  const filteredRestaurants = activeRestaurants.filter(restaurant =>
    restaurant.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    restaurant.cuisine.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="w-full min-h-full bg-background">
      <header className="sticky top-0 bg-background/80 backdrop-blur-sm z-10 p-4 border-b">
        <div className="flex justify-between items-center">
          <Logo className="text-2xl" />
          <Button variant="ghost" size="icon">
            <Search className="w-5 h-5" />
          </Button>
        </div>
        <div className="relative mt-4">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input 
            placeholder="Search restaurants or dishes" 
            className="pl-9"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
      </header>
      
      <main className="p-4 space-y-6">
        <section>
          <h2 className="font-headline text-xl font-bold mb-3">Promotions</h2>
          <Carousel opts={{ align: "start", loop: true }} className="w-full">
            <CarouselContent>
              {promotions.map((promo) => {
                const image = getImage(promo.imageUrl);
                const href = isWebPreview ? `/web/restaurants/${promo.id}` : `/restaurants/${promo.id}`;
                return (
                <CarouselItem key={promo.id} className="basis-4/5">
                  <Link href={href} className="block">
                    <Card className="overflow-hidden relative">
                      {image && (
                        <Image
                          src={image.imageUrl}
                          alt={promo.name}
                          data-ai-hint={image.imageHint}
                          width={300}
                          height={160}
                          className="w-full h-40 object-cover"
                        />
                      )}
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                      <CardContent className="p-3 absolute bottom-0 text-white">
                        <h3 className="font-bold font-headline">{promo.name}</h3>
                        {promo.promotion && <p className="text-sm">{promo.promotion}</p>}
                      </CardContent>
                    </Card>
                  </Link>
                </CarouselItem>
              )})}
            </CarouselContent>
          </Carousel>
        </section>

        <section>
          <div className="flex items-center justify-between mb-3">
            <h2 className="font-headline text-xl font-bold">All Restaurants</h2>
            <Button variant="ghost" size="sm">Filter</Button>
          </div>
          <div className="space-y-4">
            {filteredRestaurants.map((restaurant) => {
              const image = getImage(restaurant.imageUrl);
              const href = isWebPreview ? `/web/restaurants/${restaurant.id}` : `/restaurants/${restaurant.id}`;
              return (
              <Link href={href} key={restaurant.id} className="block">
                <Card className="overflow-hidden hover:shadow-md transition-shadow">
                  {image && (
                    <Image
                      src={image.imageUrl}
                      alt={restaurant.name}
                      data-ai-hint={image.imageHint}
                      width={400}
                      height={150}
                      className="w-full h-28 object-cover"
                    />
                  )}
                  <CardContent className="p-3">
                    <div className="flex justify-between items-start">
                      <div>
                        <h3 className="font-bold font-headline text-lg">{restaurant.name}</h3>
                        <p className="text-sm text-muted-foreground">{restaurant.cuisine}</p>
                      </div>
                      <div className="flex items-center gap-1 bg-primary text-primary-foreground px-2 py-1 rounded-full text-xs font-bold">
                        <Star className="w-3 h-3 fill-current" />
                        <span>{restaurant.rating}</span>
                      </div>
                    </div>
                    <div className="flex items-center gap-4 text-xs text-muted-foreground mt-2">
                       <div className="flex items-center gap-1">
                          <Clock className="w-3 h-3" />
                          <span>{restaurant.deliveryTime}</span>
                        </div>
                       {restaurant.promotion && (
                         <div className="flex items-center gap-1 text-primary font-semibold">
                            <Tag className="w-3 h-3" />
                            <span>{restaurant.promotion}</span>
                         </div>
                       )}
                    </div>
                  </CardContent>
                </Card>
              </Link>
            )})}
          </div>
        </section>
      </main>
    </div>
  );
}
