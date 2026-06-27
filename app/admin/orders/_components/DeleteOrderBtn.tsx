'use client';

import { Loader2 } from 'lucide-react';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogHeader,
  AlertDialogFooter,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '@/components/ui/alert-dialog';
import { useTransition } from 'react';
import { toast } from '@/hooks/use-toast';
import { useRouter } from 'next/navigation';
import { AdminDeleteOrder } from '@/actions/admin/orders';

interface IProps {
  orderId: string;
  followUpCode?: string;
}

function DeleteOrderBtn({ orderId, followUpCode }: IProps) {
  const [loading, startTransition] = useTransition();
  const router = useRouter();

  async function handleDelete() {
    try {
      const response = await AdminDeleteOrder(orderId);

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

      toast({
        variant: 'success',
        title: response.message || 'سفارش با موفقیت حذف شد',
      });

      router.refresh();
    } catch (error) {
      console.log(error);
      toast({
        variant: 'destructive',
        title: 'خطا در حذف سفارش',
      });
    }
  }

  return (
    <AlertDialog>
      <AlertDialogTrigger asChild>
        <span className="text-red-500 cursor-pointer">حذف سفارش</span>
      </AlertDialogTrigger>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>آیا مطمئن هستید؟</AlertDialogTitle>
          <AlertDialogDescription>
            شما در حال حذف سفارش{' '}
            <span className="font-bold">#{followUpCode?.slice(-8) || orderId.slice(-8)}</span>{' '}
            هستید.
            <br />
            این عمل قابل بازگشت نیست!
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel>لغو</AlertDialogCancel>
          <AlertDialogAction
            disabled={loading}
            onClick={(e) => {
              e.preventDefault();
              startTransition(handleDelete);
            }}
            className="bg-red-600 hover:bg-red-700"
          >
            حذف سفارش {loading && <Loader2 className="animate-spin ms-2" />}
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}

export default DeleteOrderBtn;
