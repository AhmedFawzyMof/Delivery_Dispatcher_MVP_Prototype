"use client";

import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import {
  MapPin,
  CheckCircle,
  X,
  Check,
  Navigation,
  Phone,
  AlertTriangle,
  Star,
  Truck,
} from "lucide-react";

interface DeliveryRequest {
  id: string;
  restaurantName: string;
  customerName: string;
  customerPhone: string;
  pickupAddress: string;
  deliveryAddress: string;
  distance: number;
  estimatedTime: number;
  priority: number;
  createdAt: string;
}

interface ActiveOrder {
  id: string;
  restaurantName: string;
  customerName: string;
  customerPhone: string;
  pickupAddress: string;
  deliveryAddress: string;
  status: "assigned" | "picked_up" | "in_transit";
  priority: number;
  timeRemaining: number;
  assignedAt: string;
}

export default function DriverInterface() {
  const [isOnline, setIsOnline] = useState(true);
  const [activeOrders, setActiveOrders] = useState<ActiveOrder[]>([
    {
      id: "ORD-001",
      restaurantName: "Mario Pizza",
      customerName: "Alice Customer",
      customerPhone: "+1234567895",
      pickupAddress: "123 Main St, Downtown",
      deliveryAddress: "789 Broadway, Downtown",
      status: "assigned",
      priority: 3,
      timeRemaining: 18,
      assignedAt: "2024-01-15T14:30:00Z",
    },
  ]);

  const [availableRequests, setAvailableRequests] = useState<DeliveryRequest[]>(
    [
      {
        id: "REQ-002",
        restaurantName: "Burger Palace",
        customerName: "Bob Customer",
        customerPhone: "+1234567896",
        pickupAddress: "456 Oak Ave, Midtown",
        deliveryAddress: "321 Park Ave, Midtown",
        distance: 2.1,
        estimatedTime: 15,
        priority: 2,
        createdAt: "2024-01-15T14:45:00Z",
      },
      {
        id: "REQ-003",
        restaurantName: "Sushi Express",
        customerName: "Carol Customer",
        customerPhone: "+1234567897",
        pickupAddress: "789 Pine St, Downtown",
        deliveryAddress: "654 Elm Ave, Downtown",
        distance: 1.8,
        estimatedTime: 12,
        priority: 1,
        createdAt: "2024-01-15T14:50:00Z",
      },
    ]
  );

  const [driverStats] = useState({
    rating: 4.8,
    totalDeliveries: 150,
    todayDeliveries: 8,
    earnings: 127.5,
  });

  // Simulate timer countdown for active orders
  useEffect(() => {
    const interval = setInterval(() => {
      setActiveOrders((prev) =>
        prev.map((order) => ({
          ...order,
          timeRemaining: Math.max(0, order.timeRemaining - 1),
        }))
      );
    }, 60000); // Update every minute

    return () => clearInterval(interval);
  }, []);

  const handleAcceptOrder = (requestId: string) => {
    const request = availableRequests.find((req) => req.id === requestId);
    if (!request || activeOrders.length >= 3) return;

    const newOrder: ActiveOrder = {
      id: request.id,
      restaurantName: request.restaurantName,
      customerName: request.customerName,
      customerPhone: request.customerPhone,
      pickupAddress: request.pickupAddress,
      deliveryAddress: request.deliveryAddress,
      status: "assigned",
      priority: request.priority,
      timeRemaining: request.estimatedTime,
      assignedAt: new Date().toISOString(),
    };

    setActiveOrders([...activeOrders, newOrder]);
    setAvailableRequests((prev) => prev.filter((req) => req.id !== requestId));
  };

  const handleDeclineOrder = (requestId: string) => {
    setAvailableRequests((prev) => prev.filter((req) => req.id !== requestId));
  };

  const handleUpdateOrderStatus = (
    orderId: string,
    newStatus: "picked_up" | "in_transit" | "delivered"
  ) => {
    if (newStatus === "delivered") {
      setActiveOrders((prev) => prev.filter((order) => order.id !== orderId));
    } else {
      setActiveOrders((prev) =>
        prev.map((order) =>
          order.id === orderId ? { ...order, status: newStatus } : order
        )
      );
    }
  };

  const getPriorityColor = (priority: number) => {
    switch (priority) {
      case 3:
        return "bg-red-100 text-red-800 border-red-200";
      case 2:
        return "bg-orange-100 text-orange-800 border-orange-200";
      case 1:
        return "bg-yellow-100 text-yellow-800 border-yellow-200";
      default:
        return "bg-gray-100 text-gray-800 border-gray-200";
    }
  };

  const getPriorityLabel = (priority: number) => {
    switch (priority) {
      case 3:
        return "HIGH";
      case 2:
        return "MEDIUM";
      case 1:
        return "LOW";
      default:
        return "NORMAL";
    }
  };

  const getTimeColor = (timeRemaining: number) => {
    if (timeRemaining <= 5) return "text-red-600";
    if (timeRemaining <= 10) return "text-orange-600";
    return "text-green-600";
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-6 max-w-md">
        {/* Header */}
        <div className="mb-6">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h1 className="text-2xl font-bold text-foreground">
                لوحة السائق
              </h1>
              <p className="text-muted-foreground">جون السائق</p>
            </div>
            <div dir="ltr" className="flex items-center space-x-2">
              <Label htmlFor="online-status" className="text-sm">
                متصل
              </Label>
              <Switch
                id="online-status"
                checked={isOnline}
                onCheckedChange={setIsOnline}
              />
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 gap-3 mb-4">
            <Card className="p-3">
              <div className="flex items-center gap-2">
                <Star className="w-4 h-4 text-yellow-500" />
                <div>
                  <p className="text-lg font-bold">{driverStats.rating}</p>
                  <p className="text-xs text-muted-foreground">التقييم</p>
                </div>
              </div>
            </Card>
            <Card className="p-3">
              <div className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-green-500" />
                <div>
                  <p className="text-lg font-bold">
                    {driverStats.todayDeliveries}
                  </p>
                  <p className="text-xs text-muted-foreground">اليوم</p>
                </div>
              </div>
            </Card>
          </div>

          {!isOnline && (
            <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-3 mb-4">
              <p className="text-sm text-yellow-800">
                أنت غير متصل. فعّل الاتصال لاستقبال الطلبات.
              </p>
            </div>
          )}
        </div>

        {/* Active Orders */}
        {activeOrders.length > 0 && (
          <div className="mb-6">
            <h2 className="text-lg font-semibold mb-3">
              الطلبات النشطة ({activeOrders.length}/3)
            </h2>
            <div className="space-y-3">
              {activeOrders.map((order) => (
                <Card key={order.id} className="border-l-4 border-l-blue-500">
                  <CardHeader className="pb-2">
                    <div className="flex items-center justify-between">
                      <CardTitle className="text-base">{order.id}</CardTitle>
                      <div className="flex items-center gap-2">
                        <Badge className={getPriorityColor(order.priority)}>
                          {getPriorityLabel(order.priority)}
                        </Badge>
                        <div
                          className={`text-sm font-bold ${getTimeColor(
                            order.timeRemaining
                          )}`}
                        >
                          {order.timeRemaining}د
                        </div>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div className="text-sm">
                      <p className="font-medium">{order.restaurantName}</p>
                      <p className="text-muted-foreground">
                        {order.customerName}
                      </p>
                    </div>

                    <div className="space-y-2 text-sm">
                      <div className="flex items-start gap-2">
                        <MapPin className="w-4 h-4 text-muted-foreground mt-0.5" />
                        <div>
                          <p className="font-medium">الاستلام:</p>
                          <p className="text-muted-foreground">
                            {order.pickupAddress}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-start gap-2">
                        <Navigation className="w-4 h-4 text-muted-foreground mt-0.5" />
                        <div>
                          <p className="font-medium">التوصيل إلى:</p>
                          <p className="text-muted-foreground">
                            {order.deliveryAddress}
                          </p>
                        </div>
                      </div>
                    </div>

                    <div className="flex gap-2">
                      <Button
                        size="sm"
                        variant="outline"
                        className="flex-1 bg-transparent"
                        onClick={() =>
                          window.open(`tel:${order.customerPhone}`)
                        }
                      >
                        <Phone className="w-4 h-4 mr-1" />
                        اتصال
                      </Button>
                      <Button
                        size="sm"
                        variant="outline"
                        className="flex-1 bg-transparent"
                        onClick={() =>
                          window.open(
                            `https://maps.google.com/?q=${encodeURIComponent(
                              order.deliveryAddress
                            )}`
                          )
                        }
                      >
                        <Navigation className="w-4 h-4 mr-1" />
                        ابدأ الملاحة
                      </Button>
                    </div>

                    <div className="flex gap-2">
                      {order.status === "assigned" && (
                        <Button
                          size="sm"
                          className="flex-1"
                          onClick={() =>
                            handleUpdateOrderStatus(order.id, "picked_up")
                          }
                        >
                          تم الاستلام
                        </Button>
                      )}
                      {order.status === "picked_up" && (
                        <Button
                          size="sm"
                          className="flex-1"
                          onClick={() =>
                            handleUpdateOrderStatus(order.id, "in_transit")
                          }
                        >
                          بدء التوصيل
                        </Button>
                      )}
                      {order.status === "in_transit" && (
                        <Button
                          size="sm"
                          className="flex-1 bg-green-600 hover:bg-green-700"
                          onClick={() =>
                            handleUpdateOrderStatus(order.id, "delivered")
                          }
                        >
                          تم التسليم
                        </Button>
                      )}
                    </div>

                    {order.timeRemaining <= 5 && (
                      <div className="bg-red-50 border border-red-200 rounded-lg p-2 flex items-center gap-2">
                        <AlertTriangle className="w-4 h-4 text-red-600" />
                        <p className="text-sm text-red-800">
                          ⚠️ عاجل: وقت التسليم على وشك الانتهاء!
                        </p>
                      </div>
                    )}
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        )}

        {/* Available Requests */}
        {isOnline && (
          <div>
            <h2 className="text-lg font-semibold mb-3">
              الطلبات المتاحة ({availableRequests.length})
            </h2>
            {availableRequests.length === 0 ? (
              <Card>
                <CardContent className="text-center py-8">
                  <Truck className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                  <p className="text-muted-foreground">لا توجد طلبات متاحة</p>
                  <p className="text-sm text-muted-foreground mt-1">
                    ستظهر الطلبات الجديدة هنا
                  </p>
                </CardContent>
              </Card>
            ) : (
              <div className="space-y-3">
                {availableRequests.map((request) => (
                  <Card
                    key={request.id}
                    className="border-l-4 border-l-green-500"
                  >
                    <CardHeader className="pb-2">
                      <div className="flex items-center justify-between">
                        <CardTitle className="text-base">
                          {request.restaurantName}
                        </CardTitle>
                        <div className="flex items-center gap-2">
                          <Badge className={getPriorityColor(request.priority)}>
                            {getPriorityLabel(request.priority)}
                          </Badge>
                          <div className="text-sm text-muted-foreground">
                            {request.distance}كم
                          </div>
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent className="space-y-3">
                      <div className="text-sm">
                        <p className="font-medium">{request.customerName}</p>
                        <p className="text-muted-foreground">
                          تقدير: {request.estimatedTime} دقيقة
                        </p>
                      </div>

                      <div className="space-y-2 text-sm">
                        <div className="flex items-start gap-2">
                          <MapPin className="w-4 h-4 text-muted-foreground mt-0.5" />
                          <div>
                            <p className="font-medium">الاستلام:</p>
                            <p className="text-muted-foreground">
                              {request.pickupAddress}
                            </p>
                          </div>
                        </div>
                        <div className="flex items-start gap-2">
                          <Navigation className="w-4 h-4 text-muted-foreground mt-0.5" />
                          <div>
                            <p className="font-medium">التوصيل إلى:</p>
                            <p className="text-muted-foreground">
                              {request.deliveryAddress}
                            </p>
                          </div>
                        </div>
                      </div>

                      <div className="flex gap-2">
                        <Button
                          size="sm"
                          variant="outline"
                          className="flex-1 bg-transparent"
                          onClick={() => handleDeclineOrder(request.id)}
                        >
                          <X className="w-4 h-4 mr-1" />
                          رفض
                        </Button>
                        <Button
                          size="sm"
                          className="flex-1"
                          onClick={() => handleAcceptOrder(request.id)}
                          disabled={activeOrders.length >= 3}
                        >
                          <Check className="w-4 h-4 mr-1" />
                          قبول
                        </Button>
                      </div>

                      {activeOrders.length >= 3 && (
                        <div className="bg-orange-50 border border-orange-200 rounded-lg p-2">
                          <p className="text-sm text-orange-800">
                            تم الوصول للحد الأقصى (٣ طلبات نشطة)
                          </p>
                        </div>
                      )}
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
