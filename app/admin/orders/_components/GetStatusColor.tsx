'use client';

import { Badge } from '@/components/ui/badge';
import { OrderStatusEnum } from '@/prisma/generated';

interface IProps {
  orderStatus: OrderStatusEnum;
}

const GetStatusColor = ({ orderStatus }: IProps) => {
  const getStatusColor = () => {
    switch (orderStatus) {
      case OrderStatusEnum.DELIVERED:
        return {
          text: 'تحویل داده شده',
          style: 'bg-green-100 text-green-800',
        };
      case OrderStatusEnum.PROCESSING:
        return {
          text: 'در حال پردازش',
          style: 'bg-blue-100 text-blue-800',
        };
      case OrderStatusEnum.SHIPPED:
        return {
          text: 'تحویل اداره پست',
          style: 'bg-purple-100 text-purple-800',
        };
      case OrderStatusEnum.CANCELLED:
        return {
          text: 'لغو شده',
          style: 'bg-red-100 text-red-800',
        };
      case OrderStatusEnum.RETURNED:
        return {
          text: 'مرجوع شده',
          style: 'bg-purple-100 text-purple-800',
        };
      case OrderStatusEnum.PENDING:
        return {
          text: 'در انتظار پرداخت',
          style: 'bg-gray-100 text-gray-800',
        };
      case OrderStatusEnum.CONFIRMED:
        return {
          text: 'تحویل داده شده',
          style: 'bg-green-100 text-green-800',
        };
      default:
        return {
          text: 'تعریف نشده',
          style: 'bg-gray-100 text-gray-800',
        };
    }
  };
  return <Badge className={`${getStatusColor().style} !lowercase`}>{getStatusColor().text}</Badge>;
};

export default GetStatusColor;
