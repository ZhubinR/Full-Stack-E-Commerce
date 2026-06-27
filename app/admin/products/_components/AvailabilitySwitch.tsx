'use client';

import { Switch } from '@/components/ui/switch';
import { useState } from 'react';
import { UpdateProductAvailability } from '@/actions/admin/products';
import { IProductNonContent } from '@/interfaces/IProduct';
import { toast } from '@/hooks/use-toast';
import { RevalidateByPath } from '@/actions/general';

const AvailabilitySwitch = ({ product }: { product: IProductNonContent }) => {
  const [checked, setChecked] = useState(product.isAvailable);

  const onChange = async (value: boolean) => {
    setChecked(value);
    try {
      const response = await UpdateProductAvailability(product.id, value);
      toast({
        variant: 'success',
        title: response?.message || 'با موفقیت ویرایش شد!',
      });
      await RevalidateByPath('/admin/products');
    } catch (error: unknown) {
      console.log(error);
      toast({
        variant: 'destructive',
        title: 'خطا در بروزرسانی موجودی',
      });
    }
  };

  return <Switch checked={checked} onCheckedChange={onChange} />;
};

export default AvailabilitySwitch;
