'use client';

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger, DropdownMenuLabel, DropdownMenuSeparator } from "@/components/ui/dropdown-menu";
import { MoreHorizontal, PlusCircle } from "lucide-react";
import { Input } from "@/components/ui/input";
import Image from "next/image";
import { PlaceHolderImages } from "@/lib/placeholder-images";

const menuItems = [
    { id: 1, name: "ผัดไทย", category: "อาหารจานหลัก", price: 120.00, stock: "มีสินค้า", imageId: "food-1" },
    { id: 2, name: "แกงเขียวหวาน", category: "อาหารจานหลัก", price: 150.00, stock: "มีสินค้า", imageId: "food-2" },
    { id: 3, name: "ปอเปี๊ยะ", category: "อาหารเรียกน้ำย่อย", price: 80.00, stock: "สินค้าใกล้หมด", imageId: "food-3" },
    { id: 4, name: "ข้าวเหนียวมะม่วง", category: "ของหวาน", price: 100.00, stock: "สินค้าหมด", imageId: "restaurant-1" },
];

export default function RestaurantMenuPage() {
  const [filter, setFilter] = useState('');

  const filteredMenuItems = menuItems.filter(item => 
    item.name.toLowerCase().includes(filter.toLowerCase()) ||
    item.category.toLowerCase().includes(filter.toLowerCase())
  );

  const getImage = (id: string) => PlaceHolderImages.find(img => img.id === id);

  return (
    <div className="flex-1 space-y-4 p-4 md:p-8 pt-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight font-headline">จัดการเมนู</h1>
          <p className="text-muted-foreground">เพิ่ม, แก้ไข, และจัดการรายการเมนูของร้านอาหารคุณ</p>
        </div>
        <Button>
          <PlusCircle className="mr-2 h-4 w-4" /> เพิ่มรายการเมนู
        </Button>
      </div>
      <Card>
        <CardHeader>
          <Input 
            placeholder="ค้นหารายการเมนู..." 
            className="max-w-sm"
            value={filter}
            onChange={e => setFilter(e.target.value)}
          />
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="hidden w-[100px] sm:table-cell">รูปภาพ</TableHead>
                <TableHead>ชื่อ</TableHead>
                <TableHead>หมวดหมู่</TableHead>
                <TableHead>ราคา</TableHead>
                <TableHead>สต็อก</TableHead>
                <TableHead>
                  <span className="sr-only">Actions</span>
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredMenuItems.map((item) => {
                const image = getImage(item.imageId);
                return (
                <TableRow key={item.id}>
                  <TableCell className="hidden sm:table-cell">
                    {image && (
                       <Image
                        alt={item.name}
                        className="aspect-square rounded-md object-cover"
                        data-ai-hint={image.imageHint}
                        height="64"
                        src={image.imageUrl}
                        width="64"
                      />
                    )}
                  </TableCell>
                  <TableCell className="font-medium">{item.name}</TableCell>
                  <TableCell>
                    <Badge variant="outline">{item.category}</Badge>
                  </TableCell>
                  <TableCell>฿{item.price.toFixed(2)}</TableCell>
                  <TableCell>
                    <Badge variant={item.stock === 'มีสินค้า' ? 'default' : item.stock === 'สินค้าใกล้หมด' ? 'secondary' : 'destructive'}>
                      {item.stock}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button aria-haspopup="true" size="icon" variant="ghost">
                          <MoreHorizontal className="h-4 w-4" />
                          <span className="sr-only">Toggle menu</span>
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuLabel>Actions</DropdownMenuLabel>
                        <DropdownMenuItem>Edit</DropdownMenuItem>
                        <DropdownMenuItem>Delete</DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              )})}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
