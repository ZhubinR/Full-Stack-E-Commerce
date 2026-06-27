'use client';

import { AdminUpdateOrderStatus } from '@/actions/admin/orders';
import { RevalidateByPath } from '@/actions/general';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '@/components/ui/alert-dialog';
import { Button } from '@/components/ui/button';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { toast } from '@/hooks/use-toast';
import { OrderStatusEnum } from '@/prisma/generated';
import { Loader2 } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { useState, useTransition } from 'react';

interface IProps {
  orderId: string;
  username: string;
  isPureText?: boolean;
}

export function ChangeOrderStatusBtn({ orderId, username, isPureText }: IProps) {
  const [loading, startTransition] = useTransition();
  const router = useRouter();
  const [selectedStats, setSelectedStatus] = useState<OrderStatusEnum>('DELIVERED');
  const [open, setOpen] = useState(false);

  async function handleUpdate() {
    try {
      const response = await AdminUpdateOrderStatus(orderId, selectedStats);

      if (!response) {
        toast({
          variant: 'destructive',
          title: 'خطایی پیش آمد! لطفا بعدا تلاش کنید.',
        });
        return;
      }

      if (!response.success) {
        toast({
          variant: 'destructive',
          title: response.message,
        });
        return;
      }

      await RevalidateByPath('/admin/orders');
      await RevalidateByPath(`/admin/orders/${orderId}`);

      toast({
        variant: 'success',
        title: response.message,
      });

      router.refresh();
      setOpen(false);
    } catch (error: unknown) {
      console.log(error);
    }
  }

  return (
    <AlertDialog open={open} onOpenChange={setOpen}>
      {isPureText ? (
        <AlertDialogTrigger>تغییر وضعیت سفارش</AlertDialogTrigger>
      ) : (
        <AlertDialogTrigger asChild>
          <Button variant="default" size="sm">
            تغییر وضعیت سفارش
          </Button>
        </AlertDialogTrigger>
      )}
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>آیا مطمئن هستید؟</AlertDialogTitle>
          <AlertDialogDescription className="space-y-2">
            شما در حال تغییر وضعیت سفارش <b>{username}</b> هستید.
            <br />
            در صورت تغییر وضعیت به مشتری اطلاع رسانی پیامکی خواهد شد.
            <Select dir="rtl" onValueChange={(txt) => setSelectedStatus(txt as OrderStatusEnum)}>
              <SelectTrigger>
                <SelectValue placeholder="تغییر وضعیت" />
              </SelectTrigger>
              <SelectContent>
                {/* "PENDING" | "CONFIRMED" | "PROCESSING" | "SHIPPED" | "DELIVERED" | "CANCELLED" | "RETURNED" */}
                <SelectItem value="PROCESSING">در حال پردازش</SelectItem>
                <SelectItem value="SHIPPED">تحویل اداره پست</SelectItem>
                <SelectItem value="CANCELLED">لغو شده</SelectItem>
                <SelectItem value="RETURNED">مرجوع شده</SelectItem>
                <SelectItem value="DELIVERED">تحویل نهایی به مشتری</SelectItem>
              </SelectContent>
            </Select>
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel>لغو</AlertDialogCancel>
          <AlertDialogAction
            disabled={loading}
            onClick={(e) => {
              e.preventDefault();
              startTransition(handleUpdate);
            }}
          >
            تغییر وضعیت {loading && <Loader2 className="animate-spin" />}
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
