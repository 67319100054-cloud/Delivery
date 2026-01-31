'use client';

import Link from "next/link";
import { useRouter, usePathname } from "next/navigation";
import { ChevronLeft, Star, Clock, CheckCircle, CookingPot, Bike } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Textarea } from "@/components/ui/textarea";
import { orderDetails } from "@/lib/data";
import { cn } from "@/lib/utils";
import React, { useState } from "react";
import { useToast } from "@/hooks/use-toast";


export default function OrderTrackingPage({ params }: { params: { id: string } }) {
  const router = useRouter();
  const pathname = usePathname();
  const { toast } = useToast();
  const order = orderDetails[params.id as keyof typeof orderDetails];
  const [rating, setRating] = useState(4);

  if (!order) return <div>ไม่พบคำสั่งซื้อ</div>;
  
  const statusIcons = [CookingPot, CheckCircle, Bike, CheckCircle];

  const handleSubmitReview = () => {
    toast({
      title: "ขอบคุณครับ!",
      description: "รีวิวของคุณถูกส่งเรียบร้อยแล้ว",
    });
    setTimeout(() => {
      router.push(pathname.startsWith('/web') ? '/web/restaurants' : '/restaurants');
    }, 500);
  };

  return (
    <div className="p-4">
      <header className="flex items-center mb-4">
        <Button variant="ghost" size="icon" onClick={() => router.back()}>
          <ChevronLeft />
        </Button>
        <h1 className="font-headline text-xl font-bold text-center flex-1">สถานะคำสั่งซื้อ</h1>
        <div className="w-8"></div>
      </header>

      <Card className="mb-4">
        <CardContent className="p-4">
          <p className="text-muted-foreground">รหัสคำสั่งซื้อ: <span className="font-mono text-foreground">{order.id}</span></p>
          <h2 className="text-lg font-bold font-headline">{order.restaurantName}</h2>
          <div className="flex items-center gap-2 mt-2 text-muted-foreground">
            <Clock className="w-4 h-4" />
            <span>เวลาจัดส่งโดยประมาณ: {order.estimatedDelivery}</span>
          </div>
        </CardContent>
      </Card>
      
      <div className="my-8">
        <div className="relative flex justify-between w-full">
          {order.steps.map((step, index) => (
            <div key={step.name} className="z-10 flex flex-col items-center">
              <div className={cn("w-10 h-10 rounded-full flex items-center justify-center transition-colors",
                index < order.currentStep ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"
              )}>
                 {React.createElement(statusIcons[index] || CheckCircle, { className: "w-6 h-6"})}
              </div>
              <p className="text-xs text-center mt-2 font-semibold">{step.name}</p>
              <p className="text-xs text-muted-foreground">{step.time}</p>
            </div>
          ))}
          <div className="absolute top-5 left-0 w-full h-1 bg-muted">
            <div className="h-1 bg-primary transition-all" style={{width: `${((order.currentStep - 1) / (order.steps.length - 1)) * 100}%`}}></div>
          </div>
        </div>
      </div>
      
      <Card>
        <CardHeader>
          <CardTitle className="font-headline">สรุปรายการสั่งซื้อ</CardTitle>
        </CardHeader>
        <CardContent>
          {order.items.map(item => (
            <div key={item.name} className="flex justify-between items-center text-sm">
              <p>{item.quantity} x {item.name}</p>
              <p>฿{item.price.toFixed(2)}</p>
            </div>
          ))}
          <Separator className="my-2"/>
          <div className="flex justify-between items-center text-sm">
            <p>ราคารวม</p>
            <p>฿{order.subtotal.toFixed(2)}</p>
          </div>
          <div className="flex justify-between items-center text-sm text-muted-foreground">
            <p>ค่าจัดส่ง</p>
            <p>฿{order.deliveryFee.toFixed(2)}</p>
          </div>
          <Separator className="my-2"/>
          <div className="flex justify-between items-center font-bold">
            <p>ทั้งหมด</p>
            <p>฿{order.total.toFixed(2)}</p>
          </div>
        </CardContent>
      </Card>

      {order.status === 'จัดส่งแล้ว' && (
        <Card className="mt-4">
          <CardHeader>
            <CardTitle className="font-headline">ให้คะแนนคำสั่งซื้อของคุณ</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex justify-center gap-2 mb-4">
              {[...Array(5)].map((_, i) => (
                <Star 
                  key={i} 
                  className="w-8 h-8 text-accent hover:fill-accent cursor-pointer transition-colors" 
                  fill={i < rating ? "currentColor" : "none"}
                  onClick={() => setRating(i + 1)}
                />
              ))}
            </div>
            <Textarea placeholder="บอกเล่าประสบการณ์ของคุณ..." />
            <Button className="w-full mt-4" onClick={handleSubmitReview}>ส่งรีวิว</Button>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
