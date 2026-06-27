export const dynamic = 'force-dynamic';

import { AdminGetOrders } from '@/actions/admin/orders';
import AdminPageTitle from '@/components/admin/AdminPageTitle';
import { Card, CardContent } from '@/components/ui/card';
import AdminLayout from '@/layouts/AdminLayout';
import { Metadata } from 'next';
import ShowOrdersList from './_components/ShowOrdersList';
import { Suspense } from 'react';
import OrdersFilters from './_components/OrdersFilters';
import OrdersStats from './_components/OrdersStats';

export const metadata: Metadata = {
  title: 'مدیریت سفارشات |‌ دختری',
};

const AdminOrdersPage = async ({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) => {
  const params = await searchParams;

  // دریافت فیلترها از URL
  const filters = {
    search: params.search as string | undefined,
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    orderStatus: params.orderStatus as any,
    startDate: params.startDate as string | undefined,
    endDate: params.endDate as string | undefined,
  };

  const orders = await AdminGetOrders(filters);

  return (
    <AdminLayout>
      <AdminPageTitle title="مدیریت سفارشات" description="تمامی سفارشات کاربران را بررسی کنید" />

      {/* آمار سفارشات */}
      {orders?.data && orders.data.length > 0 && <OrdersStats orders={orders.data} />}

      {/* فیلترهای پیشرفته */}
      <Suspense fallback={<div>در حال بارگذاری...</div>}>
        <OrdersFilters />
      </Suspense>

      <section>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between mb-4">
              <div>
                <p className="font-bold">لیست سفارشات</p>
                <p className="text-sm text-gray-500 mt-1">
                  تعداد: {orders?.data?.length || 0} سفارش
                </p>
              </div>
            </div>
            {orders?.data?.length ? (
              <ShowOrdersList orders={orders?.data || []} />
            ) : (
              <div className="text-center py-12">
                <p className="text-gray-500">سفارشی یافت نشد!</p>
                <p className="text-sm text-gray-400 mt-2">فیلترهای دیگری را امتحان کنید</p>
              </div>
            )}
          </CardContent>
        </Card>
      </section>
    </AdminLayout>
  );
};

export default AdminOrdersPage;
