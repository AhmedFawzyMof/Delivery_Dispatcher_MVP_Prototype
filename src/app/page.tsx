import Link from "next/link";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Truck, Store, Settings } from "lucide-react";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-foreground mb-4">
            النظام التجريبي لتوزيع الطلبات
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            نظام توصيل آلي يربط المطاعم بالسائقين القريبين في الوقت الفعلي
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto">
          <Card className="hover:shadow-lg transition-shadow">
            <CardHeader className="text-center">
              <div className="mx-auto w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
                <Truck className="w-6 h-6 text-blue-600" />
              </div>
              <CardTitle>واجهة السائق</CardTitle>
              <CardDescription>
                قبول الطلبات، إدارة عدة طلبات، تتبع الأداء
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Link href="/driver">
                <Button className="w-full">دخول تطبيق السائق</Button>
              </Link>
            </CardContent>
          </Card>

          <Card className="hover:shadow-lg transition-shadow">
            <CardHeader className="text-center">
              <div className="mx-auto w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mb-4">
                <Store className="w-6 h-6 text-green-600" />
              </div>
              <CardTitle>بوابة المطعم</CardTitle>
              <CardDescription>
                إنشاء طلبات توصيل، تتبع الطلبات، عرض السجل
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Link href="/restaurant">
                <Button className="w-full bg-transparent" variant="outline">
                  دخول بوابة المطعم
                </Button>
              </Link>
            </CardContent>
          </Card>

          <Card className="hover:shadow-lg transition-shadow">
            <CardHeader className="text-center">
              <div className="mx-auto w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mb-4">
                <Settings className="w-6 h-6 text-purple-600" />
              </div>
              <CardTitle>لوحة التحكم</CardTitle>
              <CardDescription>
                مراقبة النظام، إدارة التعيينات، عرض التحليلات
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Link href="/admin">
                <Button className="w-full" variant="secondary">
                  دخول لوحة التحكم
                </Button>
              </Link>
            </CardContent>
          </Card>
        </div>

        <div className="mt-16 text-center">
          <h2 className="text-2xl font-semibold mb-6">مميزات النظام</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4 max-w-4xl mx-auto">
            <div className="p-4 bg-card rounded-lg border">
              <h3 className="font-medium mb-2">مطابقة فورية</h3>
              <p className="text-sm text-muted-foreground">
                تعيين السائق ضمن نطاق 3 كم
              </p>
            </div>
            <div className="p-4 bg-card rounded-lg border">
              <h3 className="font-medium mb-2">دعم تعدد الطلبات</h3>
              <p className="text-sm text-muted-foreground">
                حتى 3 طلبات نشطة لكل سائق
              </p>
            </div>
            <div className="p-4 bg-card rounded-lg border">
              <h3 className="font-medium mb-2">نظام الأولوية</h3>
              <p className="text-sm text-muted-foreground">
                تنبيهات عاجلة تعتمد على المؤقت
              </p>
            </div>
            <div className="p-4 bg-card rounded-lg border">
              <h3 className="font-medium mb-2">منع الاحتيال</h3>
              <p className="text-sm text-muted-foreground">
                التحقق من الـ GPS والمراقبة
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
