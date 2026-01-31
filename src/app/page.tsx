import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Smartphone, ShieldCheck, Computer, Tag } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Carousel, CarouselContent, CarouselItem } from "@/components/ui/carousel";
import Logo from "@/components/common/logo";
import { restaurants } from "@/lib/data";
import { PlaceHolderImages } from "@/lib/placeholder-images";

export default function Home() {
  const roles = [
    {
      title: "PC Web",
      description: "ดูในรูปแบบเว็บไซต์ที่ตอบสนองบนเดสก์ท็อปของคุณ",
      href: "/web/restaurants",
      icon: Computer,
    },
    {
      title: "Mobile App",
      description: "ดูแอปภายในกรอบของโทรศัพท์มือถือ",
      href: "/restaurants",
      icon: Smartphone,
    },
    {
      title: "Administrator",
      description: "สำหรับผู้ดูแลระบบ",
      href: "/admin",
      icon: ShieldCheck,
    },
  ];

  const promotions = restaurants.filter(r => r.promotion && r.status === 'Active');
  const getImage = (id: string) => PlaceHolderImages.find(img => img.id === id.replace('/images/', '').replace('.jpg', ''));


  return (
    <main className="relative flex min-h-screen flex-col items-center justify-center bg-background p-8 overflow-hidden">
      <div className="absolute inset-0 z-0">
        <div className="absolute top-[-10rem] left-[-15rem] w-96 h-96 bg-primary/20 rounded-full filter blur-3xl animate-blob" />
        <div className="absolute bottom-[-5rem] right-[-10rem] w-[30rem] h-[30rem] bg-primary/15 rounded-full filter blur-3xl animate-blob" style={{ animationDelay: '2s' }} />
        <div className="absolute top-[5rem] right-[5rem] w-80 h-80 bg-primary/10 rounded-full filter blur-3xl animate-blob" style={{ animationDelay: '4s' }} />
      </div>

      <div className="relative z-10 text-center mb-12">
        <Logo className="text-5xl md:text-7xl animate-subtle-pulse" eyeCatching={true} />
        <p className="font-headline text-muted-foreground mt-4 text-lg md:text-xl">Your delightful food journey starts here.</p>
      </div>

      <div className="relative z-10 grid grid-cols-1 md:grid-cols-3 gap-8 w-full max-w-6xl mb-16">
        {roles.map((role, index) => (
          <Card 
            key={role.title} 
            className="opacity-0 animate-fade-in-up hover:shadow-2xl hover:shadow-primary/20 hover:-translate-y-2 transition-all duration-300 bg-card/80 backdrop-blur-sm border-border/50"
            style={{ animationDelay: `${index * 150}ms`, animationFillMode: 'forwards' }}
            >
            <CardHeader>
              <div className="flex items-center gap-4">
                <role.icon className="w-8 h-8 text-primary" />
                <CardTitle className="font-headline text-2xl">{role.title}</CardTitle>
              </div>
              <CardDescription className="pt-2">{role.description}</CardDescription>
            </CardHeader>
            <CardContent>
              <Button asChild className="w-full font-bold group">
                <Link href={role.href}>
                  {role.title === 'Administrator' ? 'เข้าสู่ระบบ' : 'สั่งอาหาร'} <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                </Link>
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="relative z-10 w-full max-w-6xl">
        <h2 className="text-3xl font-bold tracking-tight font-headline text-center mb-8 flex items-center justify-center gap-3">
          <Tag className="w-8 h-8 text-primary" />
          โปรโมชั่นแนะนำ
        </h2>
        <Carousel
          opts={{
            align: "start",
            loop: true,
          }}
          className="w-full"
        >
          <CarouselContent className="-ml-4">
            {promotions.map((promo) => {
              const image = getImage(promo.imageUrl);
              const href = `/web/restaurants/${promo.id}`;
              return (
                <CarouselItem key={promo.id} className="pl-4 md:basis-1/2 lg:basis-1/3">
                  <Link href={href} className="block group">
                    <Card className="overflow-hidden h-full flex flex-col bg-card/80 backdrop-blur-sm border-border/50 group-hover:shadow-2xl group-hover:shadow-primary/20 group-hover:-translate-y-2 transition-all duration-300">
                      {image && (
                        <div className="relative h-48 w-full overflow-hidden">
                          <Image
                            src={image.imageUrl}
                            alt={promo.name}
                            data-ai-hint={image.imageHint}
                            fill
                            className="object-cover group-hover:scale-105 transition-transform duration-300"
                          />
                        </div>
                      )}
                      <CardContent className="p-4 flex-grow">
                        <h3 className="font-headline font-bold text-lg">{promo.name}</h3>
                        <p className="text-sm text-muted-foreground">{promo.cuisine}</p>
                        <div className="mt-2 inline-block bg-primary/10 text-primary font-bold py-1 px-3 rounded-full text-sm">
                          {promo.promotion}
                        </div>
                      </CardContent>
                    </Card>
                  </Link>
                </CarouselItem>
              );
            })}
          </CarouselContent>
        </Carousel>
      </div>

      <footer className="relative z-10 mt-16 text-center text-muted-foreground text-sm">
        <p>รสเลิศ Delivery &copy; {new Date().getFullYear()}</p>
      </footer>
    </main>
  );
}
