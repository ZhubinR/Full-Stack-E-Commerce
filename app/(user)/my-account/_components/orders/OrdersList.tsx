'use client';

import { Package } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { IUserOrders } from '@/interfaces/IUser';
import { DateToJalali } from '@/utils/dateToJalali';
import OrderItem from './OrderItem';
import { toPersianNumbers } from '@/utils/toPersianNumbers';
import { formatRialToToman } from '@/utils/formatRialToToman';
import { useState } from 'react';
import GetStatusColor from '@/app/admin/orders/_components/GetStatusColor';

export default function OrdersList({ orders }: { orders: IUserOrders[] }) {
  const [selectedOrder, setSelectedOrder] = useState<IUserOrders | null>(null);

  const handleOpenChange = (isOpen: boolean, order: IUserOrders) => {
    if (isOpen) {
      setSelectedOrder(order);
    } else {
      setSelectedOrder(null);
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Package className="w-5 h-5" />
          سفارشات من
        </CardTitle>
      </CardHeader>
      <CardContent>
        {orders.length > 0 ? (
          <div className="rounded-md border">
            <Table className="min-w-[600px]">
              <TableHeader>
                <TableRow>
                  <TableHead className="text-right">شماره سفارش</TableHead>
                  <TableHead className="text-right">تاریخ سفارش</TableHead>
                  <TableHead className="text-right">تعداد کالا</TableHead>
                  <TableHead className="text-right">مبلغ کل</TableHead>
                  <TableHead className="text-right">وضعیت سفارش</TableHead>
                  <TableHead className="text-right">عملیات</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {orders.map((order) => (
                  <TableRow key={order.id}>
                    <TableCell className="font-medium">
                      #{order?.followUpCode?.slice(-8) || order?.id?.slice(-8)}
                    </TableCell>
                    <TableCell>{DateToJalali({ date: order.createdAt })}</TableCell>
                    <TableCell>{order.items.length} عدد</TableCell>
                    <TableCell>{toPersianNumbers(formatRialToToman(order.grandTotal))}</TableCell>
                    <TableCell>
                      <GetStatusColor orderStatus={order.orderStatus} />
                    </TableCell>
                    <TableCell>
                      <OrderItem
                        order={order}
                        isOpen={selectedOrder?.id === order.id}
                        onOpenChange={(isOpen) => handleOpenChange(isOpen, order)}
                      />
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        ) : (
          <div className="flex items-center justify-center min-h-24">
            <p className="text-gray-600">سفارشی وجود ندارد</p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
