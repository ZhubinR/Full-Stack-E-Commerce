'use client';

import { Loader2, Trash2 } from 'lucide-react';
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
import { Button } from '@/components/ui/button';
import { DeleteAddressById } from '@/actions/user/address';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';

interface IProps {
  addressId: string;
  pageTitle: string;
}

function DeleteAddressBtn({ addressId, pageTitle }: IProps) {
  const [loading, startTransition] = useTransition();
  const router = useRouter();

  async function handleDelete() {
    try {
      const response = await DeleteAddressById(addressId);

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

      await RevalidateByPath('/my-account');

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
      <TooltipProvider delayDuration={0}>
        <Tooltip>
          <TooltipTrigger asChild>
            <AlertDialogTrigger asChild>
              <Button variant="outline" size="sm" className="text-red-600 hover:text-red-700">
                <Trash2 className="w-4 h-4" />
              </Button>
            </AlertDialogTrigger>
          </TooltipTrigger>
          <TooltipContent>حذف آدرس</TooltipContent>
        </Tooltip>
      </TooltipProvider>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>آیا مطمئن هستید؟</AlertDialogTitle>
          <AlertDialogDescription>
            شما در حال حذف آدرس <span className="font-bold">{pageTitle}</span> هستید.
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
            حذف آدرس {loading && <Loader2 className="animate-spin" />}
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}

export default DeleteAddressBtn;
