'use client';

import { IUserOrders } from '@/interfaces/IUser';
import { DateToJalali } from '@/utils/dateToJalali';
import { Separator } from '@/components/ui/separator';
import { toPersianNumbers } from '@/utils/toPersianNumbers';
import { formatRialToToman } from '@/utils/formatRialToToman';
import Image from 'next/image';
import GetStatusColor from '@/app/admin/orders/_components/GetStatusColor';

const OrderDetails = ({ order }: { order: IUserOrders }) => {
  return (
    <div className="space-y-5">
      {/* Order Summary */}
      <div className="grid grid-cols-2 gap-4">
        <div>
          <p className="text-xs text-muted-foreground mb-2">شماره سفارش</p>
          <p className="font-medium mb-0">
            #{order?.followUpCode?.slice(-8) || order?.id?.slice(-8)}
          </p>
        </div>
        <div>
          <p className="text-xs text-muted-foreground mb-2">تاریخ سفارش</p>
          <p className="font-medium mb-0">{DateToJalali({ date: order.createdAt })}</p>
        </div>
        <div>
          <p className="text-xs text-muted-foreground mb-2">تعداد کالا</p>
          <p className="font-medium mb-0">{toPersianNumbers(order.items.length.toString())} عدد</p>
        </div>
        <div>
          <p className="text-xs text-muted-foreground mb-2">وضعیت سفارش</p>
          <GetStatusColor orderStatus={order.orderStatus} />
        </div>
        {order.address?.addresDetail && (
          <div className="col-start-1 col-end-3">
            <p className="text-xs text-muted-foreground mb-2">آدرس تحویل</p>
            <p className="font-medium mb-0">{order.address.addresDetail}</p>
          </div>
        )}
      </div>

      <Separator className="bg-slate-200" />

      {/* Order Items */}
      <div className="grid grid-cols-2 gap-4">
        {order.items.map((item) => (
          <div key={item.id} className="border rounded-lg p-3">
            {item.product.thumbnail && (
              <div className="table mx-auto mb-3 w-20 h-20 bg-gray-100 rounded-md overflow-hidden">
                <Image
                  src={item.product.thumbnail}
                  alt={item.product.title}
                  width={80}
                  height={80}
                  className="w-full h-full object-cover"
                />
              </div>
            )}
            <div>
              <h4 className="font-medium text-sm mb-2">{item.product.title}</h4>
              <p className="text-xs text-muted-foreground mb-0">
                تعداد: {toPersianNumbers(item.quantity.toString())}
              </p>
            </div>
            <div className="text-end">
              <p className="font-medium mb-0">
                {toPersianNumbers(formatRialToToman(item.price * item.quantity))}
                <span className="text-xs text-muted-foreground ms-1">تومان</span>
              </p>
            </div>
          </div>
        ))}
      </div>

      <Separator className="bg-slate-200" />

      {/* Order Total */}
      <div className="space-y-2 text-right">
        {/* {order?.discountPrice && order?.discountPrice > 0 && (
                    <div className="flex justify-between text-green-600">
                        <span>تخفیف:</span>
                        <span>
                            {toPersianNumbers(formatRialToToman(order.discountPrice))}
                        </span>
                    </div>
                )} */}
        <div className="flex justify-between">
          <span className="text-muted-foreground">جمع کل:</span>
          <p className="font-bold mb-0">
            {toPersianNumbers(formatRialToToman(order.grandTotal))}
            <span className="text-xs text-muted-foreground ms-1">تومان</span>
          </p>
        </div>
      </div>
    </div>
  );
};

export default OrderDetails;
