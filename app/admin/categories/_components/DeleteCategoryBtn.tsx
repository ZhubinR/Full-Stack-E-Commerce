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
import { RevalidateByPath } from '@/actions/general';
import { AdminDeleteCategory } from '@/actions/admin/categories';

interface IProps {
  categoryId: string;
  pageTitle: string;
}

function DeleteCategoryBtn({ categoryId, pageTitle }: IProps) {
  const [loading, startTransition] = useTransition();
  const router = useRouter();

  async function handleDelete() {
    try {
      const response = await AdminDeleteCategory(categoryId);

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

      await RevalidateByPath('/admin/categories');
      await RevalidateByPath('/products');
      await RevalidateByPath('/');

      toast({
        variant: 'success',
        title: response.message,
      });

      router.refresh();
    } catch (error: unknown) {
      console.log(error);
    }
  }

  return (
    <AlertDialog>
      <AlertDialogTrigger>
        <span className="text-red-500">حذف دسته‌بندی</span>
      </AlertDialogTrigger>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>آیا مطمئن هستید؟</AlertDialogTitle>
          <AlertDialogDescription>
            شما در حال حذف صفحه <span className="font-bold">{pageTitle}</span> هستید.
            <br />
            آیا مطمئنید؟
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
          >
            حذف صفحه {loading && <Loader2 className="animate-spin" />}
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}

export default DeleteCategoryBtn;
