"use client";

import type React from "react";

import { useState } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Plus,
  Clock,
  CheckCircle,
  Truck,
  MapPin,
  Phone,
  User,
} from "lucide-react";

interface Order {
  id: string;
  customerName: string;
  customerPhone: string;
  pickupAddress: string;
  deliveryAddress: string;
  status: "pending" | "assigned" | "picked_up" | "in_transit" | "delivered";
  driverName?: string;
  createdAt: string;
  estimatedDelivery?: string;
}

export default function RestaurantPortal() {
  const [orders, setOrders] = useState<Order[]>([
    {
      id: "ORD-001",
      customerName: "عميل أليس",
      customerPhone: "+1234567895",
      pickupAddress: "123 شارع رئيسي، وسط البلد",
      deliveryAddress: "789 برودواي، وسط البلد",
      status: "assigned",
      driverName: "جون السائق",
      createdAt: "2024-01-15T14:30:00Z",
      estimatedDelivery: "2024-01-15T15:15:00Z",
    },
    {
      id: "ORD-002",
      customerName: "عميل بوب",
      customerPhone: "+1234567896",
      pickupAddress: "123 شارع رئيسي، وسط البلد",
      deliveryAddress: "321 بارك أفينيو، وسط المدينة",
      status: "pending",
      createdAt: "2024-01-15T14:45:00Z",
    },
  ]);

  const [newOrder, setNewOrder] = useState({
    customerName: "",
    customerPhone: "",
    deliveryAddress: "",
    notes: "",
  });

  const handleSubmitOrder = (e: React.FormEvent) => {
    e.preventDefault();
    const order: Order = {
      id: `ORD-${String(orders.length + 1).padStart(3, "0")}`,
      customerName: newOrder.customerName,
      customerPhone: newOrder.customerPhone,
      pickupAddress: "123 شارع رئيسي، وسط البلد", // عنوان المطعم
      deliveryAddress: newOrder.deliveryAddress,
      status: "pending",
      createdAt: new Date().toISOString(),
    };
    setOrders([order, ...orders]);
    setNewOrder({
      customerName: "",
      customerPhone: "",
      deliveryAddress: "",
      notes: "",
    });
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "pending":
        return "bg-yellow-100 text-yellow-800";
      case "assigned":
        return "bg-blue-100 text-blue-800";
      case "picked_up":
        return "bg-purple-100 text-purple-800";
      case "in_transit":
        return "bg-orange-100 text-orange-800";
      case "delivered":
        return "bg-green-100 text-green-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "pending":
        return <Clock className="w-4 h-4" />;
      case "assigned":
        return <User className="w-4 h-4" />;
      case "picked_up":
        return <Truck className="w-4 h-4" />;
      case "in_transit":
        return <Truck className="w-4 h-4" />;
      case "delivered":
        return <CheckCircle className="w-4 h-4" />;
      default:
        return <Clock className="w-4 h-4" />;
    }
  };

  const activeOrders = orders.filter((order) => order.status !== "delivered");
  const completedOrders = orders.filter(
    (order) => order.status === "delivered"
  );

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-2">
            بوابة المطعم
          </h1>
          <p className="text-muted-foreground">
            ماريو بيتزا - إدارة طلبات التوصيل الخاصة بك
          </p>
        </div>

        <Tabs defaultValue="create" className="space-y-6">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="create">إنشاء طلب</TabsTrigger>
            <TabsTrigger value="active">
              الطلبات النشطة ({activeOrders.length})
            </TabsTrigger>
            <TabsTrigger value="history">سجل الطلبات</TabsTrigger>
          </TabsList>

          <TabsContent value="create">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Plus className="w-5 h-5" />
                  إنشاء طلب توصيل جديد
                </CardTitle>
                <CardDescription>
                  إرسال طلب توصيل جديد ليتم تعيينه إلى السائقين القريبين
                </CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmitOrder} className="space-y-4">
                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="customerName">اسم العميل</Label>
                      <Input
                        id="customerName"
                        value={newOrder.customerName}
                        onChange={(e) =>
                          setNewOrder({
                            ...newOrder,
                            customerName: e.target.value,
                          })
                        }
                        placeholder="أدخل اسم العميل"
                        required
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="customerPhone">رقم هاتف العميل</Label>
                      <Input
                        id="customerPhone"
                        type="tel"
                        value={newOrder.customerPhone}
                        onChange={(e) =>
                          setNewOrder({
                            ...newOrder,
                            customerPhone: e.target.value,
                          })
                        }
                        placeholder="+20 100 123 4567"
                        required
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="pickupAddress">عنوان الاستلام</Label>
                    <Input
                      id="pickupAddress"
                      value="123 شارع رئيسي، وسط البلد"
                      disabled
                      className="bg-muted"
                    />
                    <p className="text-sm text-muted-foreground">عنوان مطعمك</p>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="deliveryAddress">عنوان التوصيل</Label>
                    <Textarea
                      id="deliveryAddress"
                      value={newOrder.deliveryAddress}
                      onChange={(e) =>
                        setNewOrder({
                          ...newOrder,
                          deliveryAddress: e.target.value,
                        })
                      }
                      placeholder="أدخل عنوان التوصيل بالكامل مع رقم الشقة/الوحدة"
                      required
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="notes">ملاحظات خاصة (اختياري)</Label>
                    <Textarea
                      id="notes"
                      value={newOrder.notes}
                      onChange={(e) =>
                        setNewOrder({ ...newOrder, notes: e.target.value })
                      }
                      placeholder="أي ملاحظات خاصة للتوصيل..."
                    />
                  </div>

                  <Button type="submit" className="w-full">
                    إنشاء طلب توصيل
                  </Button>
                </form>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="active">
            <div className="space-y-4">
              {activeOrders.length === 0 ? (
                <Card>
                  <CardContent className="text-center py-8">
                    <Truck className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                    <p className="text-muted-foreground">لا توجد طلبات نشطة</p>
                  </CardContent>
                </Card>
              ) : (
                activeOrders.map((order) => (
                  <Card key={order.id}>
                    <CardHeader>
                      <div className="flex items-center justify-between">
                        <CardTitle className="text-lg">
                          طلب {order.id}
                        </CardTitle>
                        <Badge className={getStatusColor(order.status)}>
                          <div className="flex items-center gap-1">
                            {getStatusIcon(order.status)}
                            {order.status.replace("_", " ")}
                          </div>
                        </Badge>
                      </div>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="grid md:grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <div className="flex items-center gap-2 text-sm">
                            <User className="w-4 h-4 text-muted-foreground" />
                            <span className="font-medium">
                              {order.customerName}
                            </span>
                          </div>
                          <div className="flex items-center gap-2 text-sm">
                            <Phone className="w-4 h-4 text-muted-foreground" />
                            <span>{order.customerPhone}</span>
                          </div>
                        </div>
                        <div className="space-y-2">
                          {order.driverName && (
                            <div className="flex items-center gap-2 text-sm">
                              <Truck className="w-4 h-4 text-muted-foreground" />
                              <span>السائق: {order.driverName}</span>
                            </div>
                          )}
                          {order.estimatedDelivery && (
                            <div className="flex items-center gap-2 text-sm">
                              <Clock className="w-4 h-4 text-muted-foreground" />
                              <span>
                                الوقت المتوقع:{" "}
                                {new Date(
                                  order.estimatedDelivery
                                ).toLocaleTimeString()}
                              </span>
                            </div>
                          )}
                        </div>
                      </div>

                      <div className="space-y-2">
                        <div className="flex items-start gap-2 text-sm">
                          <MapPin className="w-4 h-4 text-muted-foreground mt-0.5" />
                          <div>
                            <p className="font-medium">التوصيل إلى:</p>
                            <p className="text-muted-foreground">
                              {order.deliveryAddress}
                            </p>
                          </div>
                        </div>
                      </div>

                      {order.status === "pending" && (
                        <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-3">
                          <p className="text-sm text-yellow-800">
                            جاري البحث عن سائقين قريبين... عادةً يتم تعيين
                            الطلبات خلال دقيقتين.
                          </p>
                        </div>
                      )}
                    </CardContent>
                  </Card>
                ))
              )}
            </div>
          </TabsContent>

          <TabsContent value="history">
            <Card>
              <CardHeader>
                <CardTitle>سجل الطلبات</CardTitle>
                <CardDescription>
                  عرض الطلبات المكتملة وإحصائيات الأداء
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-3 gap-4 mb-6">
                  <div className="text-center p-4 bg-green-50 rounded-lg">
                    <p className="text-2xl font-bold text-green-600">
                      {completedOrders.length}
                    </p>
                    <p className="text-sm text-green-700">طلبات مكتملة</p>
                  </div>
                  <div className="text-center p-4 bg-blue-50 rounded-lg">
                    <p className="text-2xl font-bold text-blue-600">98%</p>
                    <p className="text-sm text-blue-700">معدل النجاح</p>
                  </div>
                  <div className="text-center p-4 bg-purple-50 rounded-lg">
                    <p className="text-2xl font-bold text-purple-600">
                      18 دقيقة
                    </p>
                    <p className="text-sm text-purple-700">متوسط وقت التوصيل</p>
                  </div>
                </div>

                {completedOrders.length === 0 ? (
                  <div className="text-center py-8">
                    <CheckCircle className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                    <p className="text-muted-foreground">
                      لا توجد طلبات مكتملة بعد
                    </p>
                  </div>
                ) : (
                  <div className="space-y-2">
                    {completedOrders.map((order) => (
                      <div
                        key={order.id}
                        className="flex items-center justify-between p-3 border rounded-lg"
                      >
                        <div>
                          <p className="font-medium">{order.customerName}</p>
                          <p className="text-sm text-muted-foreground">
                            {order.deliveryAddress}
                          </p>
                        </div>
                        <div className="text-right">
                          <Badge className="bg-green-100 text-green-800">
                            تم التوصيل
                          </Badge>
                          <p className="text-sm text-muted-foreground mt-1">
                            {new Date(order.createdAt).toLocaleDateString()}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
