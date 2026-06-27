'use client';

import { Switch } from '@/components/ui/switch';
import { useState } from 'react';
import { UpdateProductDailyOffer } from '@/actions/admin/products';
import { IProductNonContent } from '@/interfaces/IProduct';
import { toast } from '@/hooks/use-toast';
import { RevalidateByPath } from '@/actions/general';

const DailySwitch = ({ product }: { product: IProductNonContent }) => {
  const [checked, setChecked] = useState(product.isDailyOffer);

  const onChange = async (value: boolean) => {
    setChecked(value);
    try {
      const response = await UpdateProductDailyOffer(product.id, value);
      toast({
        variant: 'success',
        title: response?.message || 'با موفقیت ویرایش شد!',
      });
      await RevalidateByPath('/admin/products');
    } catch (error: unknown) {
      console.log(error);
      toast({
        variant: 'destructive',
        title: 'خطا در بروزرسانی تخفیف روز محصول!',
      });
    }
  };

  return <Switch checked={checked} onCheckedChange={onChange} />;
};

export default DailySwitch;
