'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { toPersianNumbers } from '@/utils/toPersianNumbers';
import { Package, MapPin, MessageCircle } from 'lucide-react';

interface IProps {
  dashboardData: {
    totalOrders: number;
    totalAddresses: number;
    totalTickets: number;
  };
}

export default function Dashboard({ dashboardData }: IProps) {
  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>خوش آمدید</CardTitle>
          <CardDescription>
            از طریق داشبورد حساب کاربری خود می‌توانید سفارشات اخیر خود را مشاهده، آدرس‌های حمل و نقل
            و صورتحساب خود را مدیریت و جزئیات حساب کاربری و رمز عبور خود را ویرایش کنید.
          </CardDescription>
        </CardHeader>
      </Card>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        <Card className="hover:shadow-lg transition-shadow">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="!text-base font-medium">کل سفارشات</CardTitle>
            <Package className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{toPersianNumbers(dashboardData.totalOrders)}</div>
            <p className="text-xs text-muted-foreground">سفارش ثبت شده</p>
          </CardContent>
        </Card>

        <Card className="hover:shadow-lg transition-shadow">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="!text-base font-medium">آدرس‌های ثبت شده</CardTitle>
            <MapPin className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {toPersianNumbers(dashboardData.totalAddresses)}
            </div>
            <p className="text-xs text-muted-foreground">آدرس‌های تحویل</p>
          </CardContent>
        </Card>

        <Card className="hover:shadow-lg transition-shadow">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="!text-base font-medium">تعداد تیکت‌ها</CardTitle>
            <MessageCircle className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{toPersianNumbers(dashboardData.totalTickets)}</div>
            <p className="text-xs text-muted-foreground">تیکت</p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
