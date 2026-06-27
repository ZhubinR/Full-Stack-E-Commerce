// @/app/admin/orders/[id]/page.tsx

export const dynamic = 'force-dynamic';

import { AdminGetOrderById } from '@/actions/admin/orders';
import AdminPageTitle from '@/components/admin/AdminPageTitle';
import AdminLayout from '@/layouts/AdminLayout';
import { notFound } from 'next/navigation';
import ShowOrderDetails from './_components/ShowOrderDetails';

interface IParams {
  params: Promise<{ id: string }>;
}

export default async function AdminOrderPage({ params }: IParams) {
  const { id } = await params;

  try {
    const response = await AdminGetOrderById(id);

    if (!response.success || !response.order) {
      return notFound();
    }

    const { order, totalOrders } = response;
    console.log(order);
    return (
      <AdminLayout>
        <AdminPageTitle
          title="نمایش جزئیات سفارش"
          description={`جزئیات سفارش خریدار ${order.user?.firstName || ''} ${order.user?.lastName || ''}`}
        />

        <ShowOrderDetails order={order} totalOrders={totalOrders || 0} />
      </AdminLayout>
    );
  } catch (error) {
    console.error('Error loading order:', error);
    return notFound();
  }
}
