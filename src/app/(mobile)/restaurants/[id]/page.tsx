'use client';

import Image from "next/image";
import { Star, Clock, ChevronLeft, ShoppingCart, Plus, Minus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetFooter,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Separator } from "@/components/ui/separator";
import Link from "next/link";
import { restaurants, menu } from "@/lib/data";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { useState } from "react";
import { useParams, useRouter, usePathname } from "next/navigation";

type MenuItem = {
  id: string;
  name: string;
  price: number;
  description: string;
  imageUrl: string;
  imageHint: string;
};

type CartItem = MenuItem & {
  quantity: number;
};

export default function RestaurantMenuPage() {
  const router = useRouter();
  const params = useParams<{ id: string }>();
  const pathname = usePathname();
  const id = params.id;
  const restaurant = restaurants.find(r => r.id === id);
  const restaurantMenu = menu[id as keyof typeof menu] || { categories: [] };
  const getImage = (id: string) => PlaceHolderImages.find(img => img.id === id.replace('/images/', '').replace('.jpg', ''));
  
  const [cart, setCart] = useState<CartItem[]>([]);

  const handleAddToCart = (item: MenuItem) => {
    setCart((prevCart) => {
      const existingItem = prevCart.find((cartItem) => cartItem.id === item.id);
      if (existingItem) {
        return prevCart.map((cartItem) =>
          cartItem.id === item.id
            ? { ...cartItem, quantity: cartItem.quantity + 1 }
            : cartItem
        );
      } else {
        return [...prevCart, { ...item, quantity: 1 }];
      }
    });
  };

  const handleIncreaseQuantity = (itemId: string) => {
    setCart((prevCart) =>
      prevCart.map((cartItem) =>
        cartItem.id === itemId
          ? { ...cartItem, quantity: cartItem.quantity + 1 }
          : cartItem
      )
    );
  };

  const handleDecreaseQuantity = (itemId: string) => {
    setCart((prevCart) => {
      const existingItem = prevCart.find((cartItem) => cartItem.id === itemId);
      if (existingItem && existingItem.quantity > 1) {
        return prevCart.map((cartItem) =>
          cartItem.id === itemId
            ? { ...cartItem, quantity: cartItem.quantity - 1 }
            : cartItem
        );
      } else {
        return prevCart.filter((cartItem) => cartItem.id !== itemId);
      }
    });
  };


  if (!restaurant) return <div>Restaurant not found</div>;

  const mainImage = getImage(restaurant.imageUrl);

  const checkoutUrl = pathname.startsWith('/web') ? '/web/order/xyz-123' : '/order/xyz-123';

  return (
    <div className="relative">
      <header className="absolute top-0 left-0 w-full z-10 p-2 flex justify-between items-center">
        <Button variant="secondary" size="icon" className="rounded-full shadow-md" onClick={() => router.back()}>
          <ChevronLeft />
        </Button>
      </header>
      
      {mainImage && (
        <div className="relative h-48 w-full">
            <Image
            src={mainImage.imageUrl}
            alt={restaurant.name}
            data-ai-hint={mainImage.imageHint}
            fill
            className="object-cover"
            priority
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-transparent" />
        </div>
      )}

      <main className="p-4 -mt-10 relative z-1">
        <div className="bg-card p-4 rounded-lg shadow-lg">
          <h1 className="font-headline text-3xl font-extrabold">{restaurant.name}</h1>
          <p className="text-muted-foreground">{restaurant.cuisine}</p>
          <div className="flex items-center gap-4 mt-2">
            <div className="flex items-center gap-1">
              <Star className="w-4 h-4 text-accent fill-accent" />
              <span className="font-bold">{restaurant.rating}</span>
            </div>
            <div className="flex items-center gap-1">
              <Clock className="w-4 h-4 text-muted-foreground" />
              <span>{restaurant.deliveryTime}</span>
            </div>
          </div>
          {restaurant.promotion && (
            <Badge className="mt-3 bg-accent text-accent-foreground">{restaurant.promotion}</Badge>
          )}
        </div>

        <div className="mt-6">
          <Accordion type="multiple" defaultValue={['Main Dishes']} className="w-full">
            {restaurantMenu.categories.map((category) => (
              <AccordionItem value={category.name} key={category.name}>
                <AccordionTrigger className="font-headline text-xl font-bold">{category.name}</AccordionTrigger>
                <AccordionContent>
                  <div className="space-y-4">
                    {category.items.map((item) => {
                      const itemImage = getImage(item.imageUrl);
                      return (
                        <div key={item.id} className="flex gap-4">
                          <div className="flex-1">
                            <h4 className="font-bold">{item.name}</h4>
                            <p className="text-sm text-muted-foreground">{item.description}</p>
                            <p className="font-semibold mt-1">฿{item.price.toFixed(2)}</p>
                          </div>
                          <div className="relative">
                            {itemImage && (
                                <Image
                                src={itemImage.imageUrl}
                                alt={item.name}
                                data-ai-hint={itemImage.imageHint}
                                width={80}
                                height={80}
                                className="rounded-md object-cover w-20 h-20"
                                />
                            )}
                            <Button size="sm" className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-16 h-8 shadow-md" onClick={() => handleAddToCart(item)}>Add</Button>
                          </div>
                        </div>
                      )
                    })}
                  </div>
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </main>

      <CartSheet 
        cartItems={cart}
        onIncrease={handleIncreaseQuantity}
        onDecrease={handleDecreaseQuantity}
        checkoutUrl={checkoutUrl}
      />
    </div>
  );
}

function CartSheet({ cartItems, onIncrease, onDecrease, checkoutUrl }: { cartItems: CartItem[], onIncrease: (id: string) => void, onDecrease: (id: string) => void, checkoutUrl: string }) {
  const subtotal = cartItems.reduce((acc, item) => acc + item.price * item.quantity, 0);
  const deliveryFee = 20;
  const total = subtotal + deliveryFee;

  if (cartItems.length === 0) {
    return null;
  }

  return (
    <Sheet>
      <SheetTrigger asChild>
        <div className="sticky bottom-4 mx-4">
          <Button className="w-full h-14 text-lg font-bold shadow-lg flex items-center justify-between">
            <div className="flex items-center gap-2">
              <ShoppingCart />
              <span>ดูคำสั่งซื้อในตะกร้า</span>
            </div>
            <span>฿{total.toFixed(2)}</span>
          </Button>
        </div>
      </SheetTrigger>
      <SheetContent className="flex flex-col">
        <SheetHeader>
          <SheetTitle className="font-headline text-2xl">สินค้าที่ต้องชำระเงิน</SheetTitle>
        </SheetHeader>
        <div className="flex-1 overflow-y-auto -mx-6 px-6">
          <div className="space-y-4 py-4">
            {cartItems.map(item => (
              <div key={item.id} className="flex items-center gap-4">
                <div className="flex-1">
                  <p className="font-bold">{item.name}</p>
                  <p className="text-muted-foreground">฿{item.price.toFixed(2)}</p>
                </div>
                <div className="flex items-center gap-2">
                  <Button variant="outline" size="icon" className="h-6 w-6" onClick={() => onDecrease(item.id)}><Minus className="h-4 w-4" /></Button>
                  <span>{item.quantity}</span>
                  <Button variant="outline" size="icon" className="h-6 w-6" onClick={() => onIncrease(item.id)}><Plus className="h-4 w-4" /></Button>
                </div>
              </div>
            ))}
          </div>
        </div>
        <SheetFooter className="flex-col space-y-2">
          <Separator />
          <div className="flex justify-between"><span>Subtotal</span><span>฿{subtotal.toFixed(2)}</span></div>
          <div className="flex justify-between"><span>Delivery Fee</span><span>฿{deliveryFee.toFixed(2)}</span></div>
          <div className="flex justify-between font-bold text-lg"><span>Total</span><span>฿{total.toFixed(2)}</span></div>
          <Button className="w-full h-12 text-lg" asChild>
            <Link href={checkoutUrl}>ชำระเงิน</Link>
          </Button>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  );
}
