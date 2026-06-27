import { Card, CardContent } from '@/components/ui/card';
import { IAdminOrders } from '@/interfaces/IUser';
import { toPersianNumbers } from '@/utils/toPersianNumbers';
import { ShoppingCart, DollarSign, Package, Clock } from 'lucide-react';

interface OrdersStatsProps {
  orders: IAdminOrders[];
}

const OrdersStats = ({ orders }: OrdersStatsProps) => {
  // محاسبه آمارها - فقط سفارشات DELIVERED
  const deliveredOrders = orders.filter((order) => order.orderStatus === 'DELIVERED');
  const totalOrders = deliveredOrders.length;
  const totalRevenue = deliveredOrders.reduce((sum, order) => sum + order.grandTotal, 0);

  // وضعیت‌های دیگر (فقط از سفارشات DELIVERED)
  const processingOrders = orders.filter((order) => order.orderStatus === 'PROCESSING').length;
  const shippedOrders = orders.filter((order) => order.orderStatus === 'SHIPPED').length;

  const stats = [
    {
      title: 'سفارشات تحویل شده',
      value: toPersianNumbers(totalOrders),
      icon: ShoppingCart,
      color: 'text-blue-600',
      bgColor: 'bg-blue-50',
    },
    {
      title: 'کل درآمد',
      value: toPersianNumbers(totalRevenue.toLocaleString('fa-IR')) + ' ریال',
      icon: DollarSign,
      color: 'text-green-600',
      bgColor: 'bg-green-50',
    },
    {
      title: 'در حال پردازش',
      value: toPersianNumbers(processingOrders),
      icon: Package,
      color: 'text-purple-600',
      bgColor: 'bg-purple-50',
    },
    {
      title: 'ارسال شده',
      value: toPersianNumbers(shippedOrders),
      icon: Clock,
      color: 'text-orange-600',
      bgColor: 'bg-orange-50',
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
      {stats.map((stat, index) => (
        <Card key={index}>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 mb-1">{stat.title}</p>
                <p className="text-xl font-bold">{stat.value}</p>
              </div>
              <div className={`p-3 rounded-lg ${stat.bgColor}`}>
                <stat.icon className={`h-6 w-6 ${stat.color}`} />
              </div>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
};

export default OrdersStats;
