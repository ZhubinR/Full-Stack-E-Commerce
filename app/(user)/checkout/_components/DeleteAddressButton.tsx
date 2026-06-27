'use client';

import { DeleteAddressById } from '@/actions/user/address';
import { RevalidateByPath } from '@/actions/general';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Trash } from 'lucide-react';
import { useState } from 'react';
import { toast } from '@/hooks/use-toast';
interface IDeleteButtonProps {
  itemName: string;
  addressId: string;
}

const DeleteAddressButton = ({ itemName, addressId }: IDeleteButtonProps) => {
  const [open, setOpen] = useState(false);

  const handleDelete = async () => {
    const response = await DeleteAddressById(addressId);

    if (!response) {
      toast({
        title: 'خطا',
        description: 'خطا در حذف آدرس',
        variant: 'destructive',
      });
      return;
    }

    if (!response.success) {
      toast({
        title: 'خطا',
        description: response.message || 'خطا در حذف آدرس',
        variant: 'destructive',
      });
      return;
    }

    await RevalidateByPath('/buyer/addresses');
    toast({
      title: 'موفق',
      description: response.message || 'حذف آدرس با موفقیت انجام شد',
    });
    setOpen(false);
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button variant="destructive">
          <Trash className="w-4 h-4" />
          حذف
        </Button>
      </DialogTrigger>

      <DialogContent className="max-h-[90vh] overflow-y-auto">
        <DialogTitle>آیا مطمئنی میخوای {itemName} رو پاک کنی؟</DialogTitle>
        <DialogDescription>
          این عمل غیر قابل بازگشت است و تمامی اطلاعات مربوط به {itemName} حذف خواهد شد.
        </DialogDescription>

        <DialogFooter>
          <Button variant="outline" onClick={() => setOpen(false)}>
            انصراف
          </Button>
          <Button className="bg-red-500" onClick={handleDelete}>
            بله، حذف کن
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

export default DeleteAddressButton;
