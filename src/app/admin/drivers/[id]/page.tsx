"use client";

import { useState, useEffect } from "react";
import { useParams } from "next/navigation";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  ArrowLeft,
  MapPin,
  Clock,
  Star,
  AlertTriangle,
  Phone,
  Mail,
} from "lucide-react";
import Link from "next/link";
import { useRealtime } from "@/lib/realtime-context";

export default function DriverDetailPage() {
  const params = useParams();
  const driverId = params.id as string;
  const { drivers, orders } = useRealtime();
  const [driver, setDriver] = useState<any>(null);
  const [driverOrders, setDriverOrders] = useState<any[]>([]);

  useEffect(() => {
    // Find the specific driver
    const foundDriver = drivers.find((d) => d.id === driverId);
    setDriver(foundDriver);

    // Find orders assigned to this driver
    const assignedOrders = orders.filter(
      (order) => order.driverId === driverId
    );
    setDriverOrders(assignedOrders);
  }, [driverId, drivers, orders]);

  if (!driver) {
    return (
      <div className="min-h-screen bg-gray-50 p-4">
        <div className="max-w-4xl mx-auto">
          <div className="flex items-center gap-4 mb-6">
            <Link href="/admin">
              <Button variant="outline" size="sm">
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back to Admin
              </Button>
            </Link>
          </div>
          <Card>
            <CardContent className="p-8 text-center">
              <p className="text-gray-500">Driver not found</p>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "online":
        return "bg-green-500";
      case "busy":
        return "bg-yellow-500";
      case "offline":
        return "bg-gray-500";
      default:
        return "bg-gray-500";
    }
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "online":
        return <Badge className="bg-green-100 text-green-800">Online</Badge>;
      case "busy":
        return <Badge className="bg-yellow-100 text-yellow-800">Busy</Badge>;
      case "offline":
        return <Badge className="bg-gray-100 text-gray-800">Offline</Badge>;
      default:
        return <Badge className="bg-gray-100 text-gray-800">Unknown</Badge>;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 p-4">
      <div className="max-w-6xl mx-auto">
        {/* الهيدر */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-4">
            <Link href="/admin">
              <Button variant="outline" size="sm">
                <ArrowLeft className="w-4 h-4 mr-2" />
                رجوع للوحة التحكم
              </Button>
            </Link>
            <div>
              <h1 className="text-2xl font-bold text-gray-900">
                تفاصيل السائق
              </h1>
              <p className="text-gray-600">المعرف: {driver.id}</p>
            </div>
          </div>
          {getStatusBadge(driver.status)}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* بيانات السائق */}
          <div className="lg:col-span-1">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <div
                    className={`w-3 h-3 rounded-full ${getStatusColor(
                      driver.status
                    )}`}
                  />
                  {driver.name}
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <Phone className="w-4 h-4" />
                  <span>+1 (555) 123-4567</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <Mail className="w-4 h-4" />
                  <span>
                    {driver.name.toLowerCase().replace(" ", ".")}@email.com
                  </span>
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <Star className="w-4 h-4 text-yellow-500" />
                  <span>{driver.rating}/5.0 تقييم</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <Clock className="w-4 h-4" />
                  <span>{driver.onTimeRate}% معدل الالتزام بالمواعيد</span>
                </div>
              </CardContent>
            </Card>

            {/* إحصائيات الأداء */}
            <Card className="mt-4">
              <CardHeader>
                <CardTitle>إحصائيات الأداء</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600">
                    إجمالي التوصيلات
                  </span>
                  <span className="font-medium">{driver.totalDeliveries}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600">الطلبات النشطة</span>
                  <span className="font-medium">{driver.activeOrders}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600">هذا الأسبوع</span>
                  <span className="font-medium">23 توصيل</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600">
                    متوسط زمن التوصيل
                  </span>
                  <span className="font-medium">28 دقيقة</span>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* الموقع والخريطة */}
          <div className="lg:col-span-2">
            <Card className="h-full">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <MapPin className="w-5 h-5" />
                  الموقع الحالي
                  {driver.status === "online" && (
                    <Badge
                      variant="outline"
                      className="text-green-600 border-green-600"
                    >
                      تتبع مباشر
                    </Badge>
                  )}
                </CardTitle>
              </CardHeader>
              <CardContent>
                {driver.status === "online" && driver.currentLocation ? (
                  <div className="space-y-4">
                    {/* معلومات الموقع */}
                    <div className="bg-gray-50 p-4 rounded-lg">
                      <div className="grid grid-cols-2 gap-4 text-sm">
                        <div>
                          <span className="text-gray-600">خط العرض:</span>
                          <span className="ml-2 font-mono">
                            {driver.currentLocation.lat}
                          </span>
                        </div>
                        <div>
                          <span className="text-gray-600">خط الطول:</span>
                          <span className="ml-2 font-mono">
                            {driver.currentLocation.lng}
                          </span>
                        </div>
                        <div>
                          <span className="text-gray-600">آخر تحديث:</span>
                          <span className="ml-2">قبل دقيقتين</span>
                        </div>
                        <div>
                          <span className="text-gray-600">السرعة:</span>
                          <span className="ml-2">35 ميل/س</span>
                        </div>
                      </div>
                    </div>

                    {/* خريطة افتراضية */}
                    <div className="bg-blue-50 border-2 border-dashed border-blue-200 rounded-lg h-64 flex items-center justify-center">
                      <div className="text-center">
                        <MapPin className="w-12 h-12 text-blue-500 mx-auto mb-2" />
                        <p className="text-blue-700 font-medium">
                          عرض مباشر على الخريطة
                        </p>
                        <p className="text-blue-600 text-sm">
                          موقع السائق: {driver.location}
                        </p>
                        <p className="text-blue-600 text-sm">
                          الإحداثيات: {driver.currentLocation.lat},{" "}
                          {driver.currentLocation.lng}
                        </p>
                      </div>
                    </div>

                    {/* سجل المواقع */}
                    <div className="space-y-2">
                      <h4 className="font-medium text-gray-900">
                        المواقع الأخيرة
                      </h4>
                      <div className="space-y-2 max-h-32 overflow-y-auto">
                        <div className="flex justify-between items-center text-sm p-2 bg-gray-50 rounded">
                          <span>منطقة وسط المدينة</span>
                          <span className="text-gray-500">قبل 5 دقائق</span>
                        </div>
                        <div className="flex justify-between items-center text-sm p-2 bg-gray-50 rounded">
                          <span>شارع رئيسي & الجادة الخامسة</span>
                          <span className="text-gray-500">قبل 12 دقيقة</span>
                        </div>
                        <div className="flex justify-between items-center text-sm p-2 bg-gray-50 rounded">
                          <span>منطقة المطاعم</span>
                          <span className="text-gray-500">قبل 18 دقيقة</span>
                        </div>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="bg-gray-50 border-2 border-dashed border-gray-200 rounded-lg h-64 flex items-center justify-center">
                    <div className="text-center">
                      <AlertTriangle className="w-12 h-12 text-gray-400 mx-auto mb-2" />
                      <p className="text-gray-600 font-medium">
                        السائق غير متصل
                      </p>
                      <p className="text-gray-500 text-sm">
                        تتبع الموقع غير متاح
                      </p>
                      <p className="text-gray-500 text-sm">
                        آخر موقع معروف: {driver.location}
                      </p>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </div>

        {/* الطلبات الحالية */}
        <Card className="mt-6">
          <CardHeader>
            <CardTitle>الطلبات الحالية ({driverOrders.length})</CardTitle>
          </CardHeader>
          <CardContent>
            {driverOrders.length > 0 ? (
              <div className="space-y-3">
                {driverOrders.map((order) => (
                  <div key={order.id} className="border rounded-lg p-4">
                    <div className="flex justify-between items-start">
                      <div>
                        <div className="flex items-center gap-2 mb-2">
                          <span className="font-medium">طلب #{order.id}</span>
                          <Badge
                            variant={
                              order.status === "in_transit"
                                ? "default"
                                : "secondary"
                            }
                          >
                            {order.status.replace("_", " ")}
                          </Badge>
                          {order.priority === "high" && (
                            <Badge variant="destructive">أولوية عالية</Badge>
                          )}
                        </div>
                        <p className="text-sm text-gray-600 mb-1">
                          <strong>من:</strong> {order.pickupAddress}
                        </p>
                        <p className="text-sm text-gray-600 mb-2">
                          <strong>إلى:</strong> {order.deliveryAddress}
                        </p>
                        <p className="text-sm text-gray-500">
                          المطعم: {order.restaurantName}
                        </p>
                      </div>
                      <div className="text-right">
                        <div className="text-sm text-gray-500 mb-1">
                          {order.timeRemaining} متبقية
                        </div>
                        <div className="text-lg font-bold text-red-600">
                          {order.priority === "high" ? "🚨" : "⏱️"}{" "}
                          {order.timeRemaining}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-8 text-gray-500">
                <Clock className="w-12 h-12 mx-auto mb-2 text-gray-300" />
                <p>لا توجد طلبات نشطة</p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
