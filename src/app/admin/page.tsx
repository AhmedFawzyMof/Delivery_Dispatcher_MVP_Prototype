"use client";

import { useState } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import Link from "next/link";
import {
  MapPin,
  Users,
  AlertTriangle,
  CheckCircle,
  Clock,
  TrendingUp,
  Shield,
  Activity,
  UserX,
  Navigation,
  Phone,
} from "lucide-react";

interface UnassignedOrder {
  id: string;
  restaurantName: string;
  customerName: string;
  pickupAddress: string;
  deliveryAddress: string;
  timeWaiting: number;
  priority: number;
  nearbyDrivers: number;
}

interface Driver {
  id: string;
  name: string;
  status: "online" | "offline" | "busy";
  activeOrders: number;
  rating: number;
  location: string;
  totalDeliveries: number;
  onTimeRate: number;
  flagged: boolean;
}

interface SystemAlert {
  id: string;
  type: "fraud" | "performance" | "system";
  message: string;
  severity: "low" | "medium" | "high";
  timestamp: string;
}

export default function AdminDashboard() {
  const [unassignedOrders] = useState<UnassignedOrder[]>([
    {
      id: "ORD-003",
      restaurantName: "Sushi Express",
      customerName: "Carol Customer",
      pickupAddress: "789 Pine St, Downtown",
      deliveryAddress: "654 Elm Ave, Downtown",
      timeWaiting: 3,
      priority: 2,
      nearbyDrivers: 2,
    },
    {
      id: "ORD-004",
      restaurantName: "Taco Bell",
      customerName: "David Customer",
      pickupAddress: "321 Oak St, Uptown",
      deliveryAddress: "987 Maple Ave, Uptown",
      timeWaiting: 5,
      priority: 3,
      nearbyDrivers: 0,
    },
  ]);

  const [drivers] = useState<Driver[]>([
    {
      id: "DRV-001",
      name: "John Driver",
      status: "busy",
      activeOrders: 2,
      rating: 4.8,
      location: "Downtown",
      totalDeliveries: 150,
      onTimeRate: 95,
      flagged: false,
    },
    {
      id: "DRV-002",
      name: "Jane Rider",
      status: "online",
      activeOrders: 1,
      rating: 4.9,
      location: "Midtown",
      totalDeliveries: 200,
      onTimeRate: 98,
      flagged: false,
    },
    {
      id: "DRV-003",
      name: "Mike Wheeler",
      status: "online",
      activeOrders: 0,
      rating: 4.2,
      location: "Uptown",
      totalDeliveries: 75,
      onTimeRate: 87,
      flagged: true,
    },
  ]);

  const [systemAlerts] = useState<SystemAlert[]>([
    {
      id: "ALT-001",
      type: "fraud",
      message: "Driver Mike Wheeler: Suspicious GPS pattern detected",
      severity: "high",
      timestamp: "2024-01-15T15:30:00Z",
    },
    {
      id: "ALT-002",
      type: "performance",
      message: "Order ORD-004: No drivers available in 3km radius",
      severity: "medium",
      timestamp: "2024-01-15T15:25:00Z",
    },
    {
      id: "ALT-003",
      type: "system",
      message: "Average response time increased to 2.5 minutes",
      severity: "low",
      timestamp: "2024-01-15T15:20:00Z",
    },
  ]);

  const [systemStats] = useState({
    totalOrders: 1247,
    activeOrders: 23,
    onlineDrivers: 15,
    avgResponseTime: 1.8,
    successRate: 94.2,
    totalRevenue: 15420,
  });

  const handleManualAssign = (orderId: string, driverId: string) => {
    console.log(`Manually assigning order ${orderId} to driver ${driverId}`);
    // Implementation would update the database and notify the driver
  };

  const handleFlagDriver = (driverId: string) => {
    console.log(`Flagging driver ${driverId} for review`);
    // Implementation would flag the driver and potentially suspend them
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "online":
        return "bg-green-100 text-green-800";
      case "busy":
        return "bg-blue-100 text-blue-800";
      case "offline":
        return "bg-gray-100 text-gray-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case "high":
        return "bg-red-100 text-red-800 border-red-200";
      case "medium":
        return "bg-orange-100 text-orange-800 border-orange-200";
      case "low":
        return "bg-yellow-100 text-yellow-800 border-yellow-200";
      default:
        return "bg-gray-100 text-gray-800 border-gray-200";
    }
  };

  const getAlertIcon = (type: string) => {
    switch (type) {
      case "fraud":
        return <Shield className="w-4 h-4" />;
      case "performance":
        return <TrendingUp className="w-4 h-4" />;
      case "system":
        return <Activity className="w-4 h-4" />;
      default:
        return <AlertTriangle className="w-4 h-4" />;
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-2">
            لوحة التحكم الإدارية
          </h1>
          <p className="text-muted-foreground">
            مراقبة وإدارة نظام التوصيل بالوقت الفعلي
          </p>
        </div>

        {/* نظرة عامة على النظام */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4 mb-8">
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center gap-2">
                <CheckCircle className="w-5 h-5 text-green-500" />
                <div>
                  <p className="text-2xl font-bold">
                    {systemStats.totalOrders}
                  </p>
                  <p className="text-sm text-muted-foreground">
                    إجمالي الطلبات
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center gap-2">
                <Clock className="w-5 h-5 text-blue-500" />
                <div>
                  <p className="text-2xl font-bold">
                    {systemStats.activeOrders}
                  </p>
                  <p className="text-sm text-muted-foreground">
                    الطلبات النشطة
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center gap-2">
                <Users className="w-5 h-5 text-purple-500" />
                <div>
                  <p className="text-2xl font-bold">
                    {systemStats.onlineDrivers}
                  </p>
                  <p className="text-sm text-muted-foreground">
                    السائقون المتصلون
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center gap-2">
                <TrendingUp className="w-5 h-5 text-orange-500" />
                <div>
                  <p className="text-2xl font-bold">
                    {systemStats.avgResponseTime} دقيقة
                  </p>
                  <p className="text-sm text-muted-foreground">
                    متوسط الاستجابة
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center gap-2">
                <CheckCircle className="w-5 h-5 text-green-500" />
                <div>
                  <p className="text-2xl font-bold">
                    {systemStats.successRate}%
                  </p>
                  <p className="text-sm text-muted-foreground">معدل النجاح</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center gap-2">
                <TrendingUp className="w-5 h-5 text-green-500" />
                <div>
                  <p className="text-2xl font-bold">
                    ${systemStats.totalRevenue}
                  </p>
                  <p className="text-sm text-muted-foreground">الإيرادات</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <Tabs defaultValue="monitoring" className="space-y-6">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="monitoring">المراقبة المباشرة</TabsTrigger>
            <TabsTrigger value="assignments">التعيينات اليدوية</TabsTrigger>
            <TabsTrigger value="drivers">إدارة السائقين</TabsTrigger>
            <TabsTrigger value="alerts">تنبيهات النظام</TabsTrigger>
          </TabsList>

          {/* تبويب المراقبة */}
          <TabsContent value="monitoring">
            <div className="grid lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <MapPin className="w-5 h-5" />
                    عرض الخريطة المباشرة
                  </CardTitle>
                  <CardDescription>
                    مواقع السائقين والطلبات بالوقت الفعلي
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="bg-gray-100 rounded-lg h-64 flex items-center justify-center">
                    <div className="text-center">
                      <MapPin className="w-12 h-12 text-muted-foreground mx-auto mb-2" />
                      <p className="text-muted-foreground">
                        سيتم عرض الخريطة التفاعلية هنا
                      </p>
                      <p className="text-sm text-muted-foreground">
                        عرض {systemStats.onlineDrivers} سائق و{" "}
                        {systemStats.activeOrders} طلب نشط
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Activity className="w-5 h-5" />
                    أداء النظام
                  </CardTitle>
                  <CardDescription>
                    المؤشرات والقياسات في الوقت الفعلي
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>زمن الاستجابة</span>
                      <span className="font-medium">
                        {systemStats.avgResponseTime} دقيقة
                      </span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div
                        className="bg-green-500 h-2 rounded-full"
                        style={{ width: "75%" }}
                      ></div>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>معدل النجاح</span>
                      <span className="font-medium">
                        {systemStats.successRate}%
                      </span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div
                        className="bg-green-500 h-2 rounded-full"
                        style={{ width: "94%" }}
                      ></div>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>نسبة استخدام السائقين</span>
                      <span className="font-medium">78%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div
                        className="bg-blue-500 h-2 rounded-full"
                        style={{ width: "78%" }}
                      ></div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* تبويب التعيينات */}
          <TabsContent value="assignments">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <AlertTriangle className="w-5 h-5" />
                  الطلبات غير المعينة ({unassignedOrders.length})
                </CardTitle>
                <CardDescription>
                  طلبات تنتظر تعيين سائق لأكثر من دقيقتين
                </CardDescription>
              </CardHeader>
              <CardContent>
                {unassignedOrders.length === 0 ? (
                  <div className="text-center py-8">
                    <CheckCircle className="w-12 h-12 text-green-500 mx-auto mb-4" />
                    <p className="text-muted-foreground">
                      جميع الطلبات تم تعيينها
                    </p>
                  </div>
                ) : (
                  <div className="space-y-4">{/* ... الطلبات */}</div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          {/* تبويب السائقين */}
          <TabsContent value="drivers">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Users className="w-5 h-5" />
                  إدارة السائقين
                </CardTitle>
                <CardDescription>
                  مراقبة أداء السائقين وإدارة الحسابات
                </CardDescription>
              </CardHeader>
              {/* ... باقي الكود */}
            </Card>
          </TabsContent>

          {/* تبويب التنبيهات */}
          <TabsContent value="alerts">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Shield className="w-5 h-5" />
                  تنبيهات النظام ({systemAlerts.length})
                </CardTitle>
                <CardDescription>
                  كشف الاحتيال، مشاكل الأداء، وإشعارات النظام
                </CardDescription>
              </CardHeader>
              {/* ... باقي الكود */}
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
