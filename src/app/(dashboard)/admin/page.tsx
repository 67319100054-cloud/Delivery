import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Building, Users, Package, DollarSign } from "lucide-react";

export default function AdminDashboardPage() {
  const stats = [
    { title: "Total Restaurants", value: "1,250", icon: Building },
    { title: "Total Users", value: "15,830", icon: Users },
    { title: "Total Orders", value: "125,940", icon: Package },
    { title: "Total Revenue", value: "฿1.2M", icon: DollarSign },
  ];

  const recentActivities = [
    { restaurant: "Pizza Palace", status: "Approved", date: "2024-07-28" },
    { restaurant: "Sushi Zen", status: "New Application", date: "2024-07-28" },
    { restaurant: "Burger Barn", status: "Suspended", date: "2024-07-27" },
    { restaurant: "Taco Fiesta", status: "Approved", date: "2024-07-26" },
  ];

  return (
    <div className="flex-1 space-y-4 p-4 md:p-8 pt-6">
      <h1 className="text-3xl font-bold tracking-tight font-headline">Admin Overview</h1>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <Card key={stat.title}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">{stat.title}</CardTitle>
              <stat.icon className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stat.value}</div>
            </CardContent>
          </Card>
        ))}
      </div>
      <Card>
        <CardHeader>
          <CardTitle>Recent Restaurant Activities</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Restaurant</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Date</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {recentActivities.map((activity) => (
                <TableRow key={activity.restaurant}>
                  <TableCell className="font-medium">{activity.restaurant}</TableCell>
                  <TableCell>
                    <Badge variant={
                      activity.status === 'Approved' ? 'default' : 
                      activity.status === 'New Application' ? 'secondary' : 'destructive'
                    }>
                      {activity.status}
                    </Badge>
                  </TableCell>
                  <TableCell>{activity.date}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
