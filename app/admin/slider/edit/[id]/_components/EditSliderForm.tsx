'use client';
import { AdminEditSlider } from '@/actions/admin/slider';
import { RevalidateByPath } from '@/actions/general';
import ImageUpload from '@/components/admin/ImageUpload';
import { Alert } from '@/components/ui/alert';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { toast } from '@/hooks/use-toast';
import { ISlider } from '@/interfaces/ISlider';
import { useRouter } from 'next/navigation';

import { Controller, useForm } from 'react-hook-form';

interface IProps {
  sliderData: ISlider;
}
export default function EditSliderForm({ sliderData }: IProps) {
  const {
    register,
    reset,
    control,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<ISlider>({
    defaultValues: {
      id: sliderData.id,
      url: sliderData.url,
      alt: sliderData.alt,
      desktopUrl: sliderData.desktopUrl,
      mobileUrl: sliderData.mobileUrl,
    },
  });

  const router = useRouter();

  const onSubmit = async (data: ISlider) => {
    try {
      const response = await AdminEditSlider(sliderData.id, data);

      if (!response) {
        toast({
          variant: 'destructive',
          title: 'خطایی پیش آمد! لطفا دوباره تلاش کنید',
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

      await RevalidateByPath('/admin/slider');
      await RevalidateByPath('/articles');
      await RevalidateByPath('/');

      toast({
        variant: 'success',
        title: response.message,
      });
      reset();
      router.push('/admin/slider');
    } catch (error: unknown) {
      console.log(error);
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <div className="grid lg:grid-cols-2 gap-4">
        <div className="w-full px-3 mb-6">
          <Label htmlFor="url">
            آدرس اسلاید
            <span className="text-red-500">*</span>
          </Label>
          <div className="flex">
            <div className="grow">
              <Input
                dir="ltr"
                {...register('url', {
                  required: 'لطفا عنوان صفحه را بنویسید.',
                  maxLength: {
                    value: 100,
                    message: 'آدرس صفحه باید حداکثر ۱۰۰ کاراکتر باشد',
                  },
                })}
                id="slug"
              />
            </div>
            <div className="rounded-s-lg bg-slate-200 flex items-center px-2" dir="ltr">
              dokhtari.com/
            </div>
          </div>
          {errors?.url && (
            <Alert variant="destructive" className="p-2 rounded-md mt-3 text-xs">
              {errors.url.message}
            </Alert>
          )}
        </div>

        <div className="w-full px-3 mb-6">
          <Label>توضیحات اسلایدر</Label>
          <Input
            type="text"
            placeholder="توضیحات اسلایدر"
            {...register('alt', { required: true })}
            className={`${errors.alt ? 'border-red-500' : 'border-gray-300'} border rounded-md p-2`}
          />
          {errors.alt && <span className="text-red-500 ps-1">نام برند الزامی میباشد</span>}
        </div>

        <div className="w-full px-3 mb-6">
          <Label htmlFor="desktopUrl">
            تصویر اسلایدر در دسکتاپ
            <span className="text-red-500 ps-1">*</span>
          </Label>
          <Controller
            control={control}
            name="desktopUrl"
            rules={{
              required: 'لطفا یک عکس آپلود کنید.',
            }}
            render={({ field }) => <ImageUpload {...field} folderName="sliders" />}
          />
          {errors?.desktopUrl && (
            <Alert variant="destructive" className="p-2 rounded-md mt-3 text-xs">
              {errors.desktopUrl.message}
            </Alert>
          )}
        </div>

        <div className="w-full px-3 mb-6">
          <Label htmlFor="desktopUrl">
            تصویر اسلایدر در موبایل
            <span className="text-red-500 ps-1">*</span>
          </Label>
          <Controller
            control={control}
            name="mobileUrl"
            rules={{
              required: 'لطفا یک عکس آپلود کنید.',
            }}
            render={({ field }) => <ImageUpload {...field} folderName="sliders" />}
          />
          {errors?.desktopUrl && (
            <Alert variant="destructive" className="p-2 rounded-md mt-3 text-xs">
              {errors.desktopUrl.message}
            </Alert>
          )}
        </div>
      </div>

      <Button>{isSubmitting ? 'در حال ارسال...' : 'ارسال'}</Button>
    </form>
  );
}
