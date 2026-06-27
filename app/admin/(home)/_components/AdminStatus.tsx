import { Card, CardContent } from '@/components/ui/card';
import { CalendarDaysIcon, MessageSquare, ScanLine } from 'lucide-react';
import { format } from 'date-fns-jalali';
import { toPersianNumbers } from '@/utils/toPersianNumbers';
import { IAdminOrders } from '@/interfaces/IUser';
import OrdersTable from '../../orders/_components/OrdersTable';

interface IProps {
  counts: {
    articles: number;
    categories: number;
    products: number;
    comments: number;
  };
  orders: IAdminOrders[];
}

const AdminStatus = ({ orders, counts }: IProps) => {
  const now = format(Date.now(), 'eeee, dd MMMM yyyy');

  return (
    <section className="flex flex-wrap -mx-3">
      <div className="w-full sm:w-1/2 lg:w-1/3 px-3 mb-6">
        <Card className="h-full">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between text-slate-600 mb-3 sm:mb-4">
              <span className="font-medium text-sm">تاریخ امروز</span>
              <CalendarDaysIcon />
            </div>
            <p className="font-bold">{now}</p>
          </CardContent>
        </Card>
      </div>

      <div className="w-full sm:w-1/2 lg:w-1/3 px-3 mb-6">
        <Card className="h-full">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between text-slate-600 mb-3 sm:mb-4">
              <span className="font-medium text-sm">تعداد کل محصولات</span>
              <ScanLine />
            </div>
            <p className="flex items-center gap-1">
              <span className="text-lg sm:text-xl font-bold">
                {toPersianNumbers(counts.products)}
              </span>
              <small>محصول</small>
            </p>
          </CardContent>
        </Card>
      </div>

      <div className="w-full sm:w-1/2 lg:w-1/3 px-3 mb-6">
        <Card className="h-full">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between text-slate-600 mb-3 sm:mb-4">
              <span className="font-medium text-sm">تعداد کل دسته‌بندی‌ها</span>
              <MessageSquare />
            </div>
            <p className="flex items-center gap-1">
              <span className="text-lg sm:text-xl font-bold">
                {toPersianNumbers(counts.categories)}
              </span>
              <small>دسته‌بندی</small>
            </p>
          </CardContent>
        </Card>
      </div>

      <div className="w-full px-3 mb-0">
        <Card className="h-full">
          <CardContent className="pt-6">
            <p className="font-medium text-sm mb-4">آخرین سفارشات</p>

            <OrdersTable orders={orders || []} />
          </CardContent>
        </Card>
      </div>
    </section>
  );
};

export default AdminStatus;
