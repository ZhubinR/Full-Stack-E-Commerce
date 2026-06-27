'use client';
import { AdminEditBrand } from '@/actions/admin/brands';
import { RevalidateByPath } from '@/actions/general';
import ImageUpload from '@/components/admin/ImageUpload';
import { Alert } from '@/components/ui/alert';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { Textarea } from '@/components/ui/textarea';
import { toast } from '@/hooks/use-toast';
import { IBrand } from '@/interfaces/IBrand';
import { useRouter } from 'next/navigation';

import { Controller, useForm } from 'react-hook-form';

export default function EditBrandForm({ brandData }: { brandData: IBrand }) {
  console.log(brandData);
  const {
    register,
    reset,
    control,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<IBrand>({
    defaultValues: {
      content: brandData.content,
      isPublished: brandData.isPublished,
      slug: brandData.slug,
      thumbnail: brandData.thumbnail,
      googleTitle: brandData.googleTitle,
      title: brandData.title,
      description: brandData.description,
    },
  });

  const router = useRouter();

  const onSubmit = async (data: IBrand) => {
    try {
      const response = await AdminEditBrand(brandData.id, data);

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

      await RevalidateByPath('/admin/brands');
      //   await RevalidateByPath('/articles');
      await RevalidateByPath('/');

      toast({
        variant: 'success',
        title: response.message,
      });
      reset();
      router.push('/admin/brands');
    } catch (error: unknown) {
      console.log(error);
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <div className="grid lg:grid-cols-2 gap-4">
        <div>
          <Label>نام برند</Label>
          <Input
            type="text"
            placeholder="نام برند"
            {...register('title', { required: true })}
            className={`${errors.title ? 'border-red-500' : 'border-gray-300'} border rounded-md p-2`}
          />
          {errors.title && <span className="text-red-500">نام برند الزامی میباشد</span>}
        </div>

        <div>
          <Label>تایتل گوگل</Label>
          <Input
            placeholder="تایتل گوگل"
            {...register('googleTitle', { required: 'تایتل گوگل الزامی میباشد' })}
            className={`${errors.googleTitle ? 'border-red-500' : 'border-gray-300'} border rounded-md p-2`}
          />
          {errors.googleTitle && <span className="text-red-500">{errors.googleTitle.message}</span>}
        </div>

        <div>
          <Label>نامک</Label>
          <Input
            placeholder="نامک"
            {...register('slug', { required: true })}
            className={`${errors.description ? 'border-red-500' : 'border-gray-300'} border rounded-md p-2`}
          />
          {errors.description && <span className="text-red-500">نامک الزامی میباشد</span>}
        </div>

        <div>
          <Label>محتوا</Label>
          <Input
            placeholder="محتوا"
            {...register('content', { required: true })}
            className={`${errors.description ? 'border-red-500' : 'border-gray-300'} border rounded-md p-2`}
          />
          {errors.description && <span className="text-red-500">نامک الزامی میباشد</span>}
        </div>

        <div className=" px-3 mb-6">
          <Label htmlFor="desktopUrl">
            تصویر شاخص برند
            <span className="text-red-500 ps-1">*</span>
          </Label>
          <Controller
            control={control}
            name="thumbnail"
            rules={{
              required: 'لطفا یک عکس آپلود کنید.',
            }}
            render={({ field }) => <ImageUpload {...field} folderName="brands" />}
          />
          {errors?.thumbnail && (
            <Alert variant="destructive" className="p-2 rounded-md mt-3 text-xs">
              {errors.thumbnail.message}
            </Alert>
          )}
        </div>
      </div>

      <div>
        <Label>توضیحات</Label>
        <Textarea
          placeholder="توضیحات"
          {...register('description', { required: true })}
          className={`${errors.description ? 'border-red-500' : 'border-gray-300'} border rounded-md p-2`}
        />
        {errors.description && <span className="text-red-500">توضیحات الزامی میباشد</span>}
      </div>

      <div className="flex items-center gap-2">
        <Label className="m-0">انتشار</Label>

        <Controller
          control={control}
          name="isPublished"
          render={({ field: { onChange, ref, value } }) => (
            <Switch
              // className="flex items-center"
              onCheckedChange={onChange}
              ref={ref}
              checked={value}
            />
          )}
        />
      </div>

      <Button>{isSubmitting ? 'در حال ارسال...' : 'ارسال'}</Button>
    </form>
  );
}
