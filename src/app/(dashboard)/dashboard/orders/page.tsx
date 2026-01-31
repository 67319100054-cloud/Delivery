import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger, DropdownMenuLabel, DropdownMenuSeparator } from "@/components/ui/dropdown-menu";
import { MoreHorizontal, Truck, CheckCircle, Clock } from "lucide-react";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";

export default function RestaurantOrdersPage() {
  const orders = [
    { id: "ORD001", customer: "John Doe", time: "12:30 PM", status: "รอดำเนินการ", total: 920.00 },
    { id: "ORD002", customer: "Jane Smith", time: "12:35 PM", status: "กำลังเตรียม", total: 1510.00 },
    { id: "ORD003", customer: "Sam Wilson", time: "12:40 PM", status: "กำลังจัดส่ง", total: 570.00 },
    { id: "ORD004", customer: "Ada Lovelace", time: "11:50 AM", status: "จัดส่งแล้ว", total: 1260.00 },
    { id: "ORD005", customer: "Grace Hopper", time: "11:30 AM", status: "ยกเลิก", total: 655.20 },
  ];

  const renderOrders = (statusFilter?: string) => {
    const filteredOrders = statusFilter
      ? orders.filter((order) => order.status.replace(" ", "-").toLowerCase() === statusFilter)
      : orders;

    return (
      <Card>
        <CardContent className="pt-6">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Order ID</TableHead>
                <TableHead>Customer</TableHead>
                <TableHead>Time</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Total</TableHead>
                <TableHead><span className="sr-only">Actions</span></TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredOrders.map((order) => (
                <TableRow key={order.id}>
                  <TableCell className="font-medium">{order.id}</TableCell>
                  <TableCell>{order.customer}</TableCell>
                  <TableCell>{order.time}</TableCell>
                  <TableCell>
                    <Badge variant={
                      order.status === 'จัดส่งแล้ว' ? 'default' : 
                      order.status === 'ยกเลิก' ? 'destructive' : 'secondary'}>
                      {order.status}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right">฿{order.total.toFixed(2)}</TableCell>
                  <TableCell>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" className="h-8 w-8 p-0">
                          <MoreHorizontal className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuLabel>อัปเดตสถานะ</DropdownMenuLabel>
                        <DropdownMenuItem><Clock className="mr-2 h-4 w-4" /> กำลังเตรียม</DropdownMenuItem>
                        <DropdownMenuItem><Truck className="mr-2 h-4 w-4" /> กำลังจัดส่ง</DropdownMenuItem>
                        <DropdownMenuItem><CheckCircle className="mr-2 h-4 w-4" /> จัดส่งแล้ว</DropdownMenuItem>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem className="text-destructive">ยกเลิกคำสั่งซื้อ</DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    );
  };
  

  return (
    <div className="flex-1 space-y-4 p-4 md:p-8 pt-6">
      <h1 className="text-3xl font-bold tracking-tight font-headline">จัดการคำสั่งซื้อ</h1>
      
      <Tabs defaultValue="all">
        <TabsList>
          <TabsTrigger value="all">ทั้งหมด</TabsTrigger>
          <TabsTrigger value="pending">รอดำเนินการ</TabsTrigger>
          <TabsTrigger value="preparing">กำลังเตรียม</TabsTrigger>
          <TabsTrigger value="out-for-delivery">กำลังจัดส่ง</TabsTrigger>
          <TabsTrigger value="delivered">จัดส่งแล้ว</TabsTrigger>
        </TabsList>
        <TabsContent value="all">{renderOrders()}</TabsContent>
        <TabsContent value="pending">{renderOrders("รอดำเนินการ")}</TabsContent>
        <TabsContent value="preparing">{renderOrders("กำลังเตรียม")}</TabsContent>
        <TabsContent value="out-for-delivery">{renderOrders("กำลังจัดส่ง")}</TabsContent>
        <TabsContent value="delivered">{renderOrders("จัดส่งแล้ว")}</TabsContent>
      </Tabs>
    </div>
  );
}
