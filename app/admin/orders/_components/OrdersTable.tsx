import { Button } from '@/components/ui/button';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { DateToJalali } from '@/utils/dateToJalali';
import { PenBox } from 'lucide-react';
import Link from 'next/link';
import { IAdminOrders } from '@/interfaces/IUser';
import { toPersianNumbers } from '@/utils/toPersianNumbers';
import { formatRialToToman } from '@/utils/formatRialToToman';
import GetStatusColor from './GetStatusColor';
// import DeleteBlogBtn from '../../articles/_components/DeleteBlogBtn';

interface IProps {
  orders: IAdminOrders[];
}

const OrdersTable: React.FC<IProps> = ({ orders }) => {
  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead className="text-start">کد سفارش</TableHead>
          <TableHead className="text-center">نام خریدار</TableHead>
          <TableHead className="text-center">جمع کل سفارش</TableHead>
          <TableHead className="text-center">تاریخ ایجاد</TableHead>
          <TableHead className="text-center">وضعیت سفارش</TableHead>
          <TableHead className="text-end">اقدامات</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {orders?.length ? (
          orders.map((order) => (
            <TableRow key={order.id}>
              <TableCell className="text-start text-xs sm:text-sm">
                #{order?.followUpCode?.slice(-8) || order?.id?.slice(-8)}
              </TableCell>
              <TableCell className="text-center text-xs sm:text-sm">
                <p>
                  <b className="block">{order.user?.firstName + ' ' + order.user?.lastName}</b>
                  <small>({order.user?.mobile})</small>
                </p>
              </TableCell>
              <TableCell className="text-center text-xs sm:text-sm">
                {toPersianNumbers(formatRialToToman(order.grandTotal))}
              </TableCell>
              <TableCell className="text-center text-xs sm:text-sm">
                {DateToJalali({ date: order.createdAt })}
              </TableCell>
              <TableCell className="text-center">
                <GetStatusColor orderStatus={order.orderStatus} />
              </TableCell>
              <TableCell className="text-end flex justify-end gap-4">
                <Button asChild variant="outline" size="icon">
                  <Link href={`/admin/orders/${order.id}`}>
                    <PenBox />
                  </Link>
                </Button>
              </TableCell>
            </TableRow>
          ))
        ) : (
          <TableRow>
            <TableCell colSpan={6} className="text-center">
              سفارشی یافت نشد!
            </TableCell>
          </TableRow>
        )}
      </TableBody>
    </Table>
  );
};

export default OrdersTable;
