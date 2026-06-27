'use client';

import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Controller, useForm } from 'react-hook-form';
import { Button } from '@/components/ui/button';
import { Loader2 } from 'lucide-react';
import EditorComponent from '@/components/admin/EditorComponent';
import { toast } from '@/hooks/use-toast';
import { useRouter } from 'next/navigation';
import ImageUpload from '@/components/admin/ImageUpload';
import { Switch } from '@/components/ui/switch';
import { RevalidateByPath } from '@/actions/general';
import { Label } from '@/components/ui/label';
import { Alert } from '@/components/ui/alert';
import { ICategoriesWithSubNonContent, ICategory, IDefaultCategory } from '@/interfaces/ICategory';
import { AdminEditCategory } from '@/actions/admin/categories';
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';

interface IProps {
  categories: ICategoriesWithSubNonContent[];
  categoryId: string;
  currentCategory: IDefaultCategory;
}

const EditCategoryForm = ({ categories, categoryId, currentCategory }: IProps) => {
  const router = useRouter();

  const {
    register,
    control,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<ICategory>({
    defaultValues: {
      title: currentCategory.title,
      slug: currentCategory.slug,
      googleTitle: currentCategory.googleTitle,
      thumbnail: currentCategory.thumbnail,
      parentCategoryId: currentCategory.parentCategoryId,
      description: currentCategory.description,
      isPublished: currentCategory.isPublished,
      content: currentCategory.content,
    },
  });

  const onSubmit = async (data: ICategory) => {
    try {
      data.slug = decodeURI(data.slug.split(' ').join('-').toLowerCase());

      const response = await AdminEditCategory(categoryId, data);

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

      await RevalidateByPath('/admin/categories');
      await RevalidateByPath('/products');
      await RevalidateByPath('/');

      toast({
        variant: 'success',
        title: response.message,
      });
      router.push('/admin/categories');
    } catch (error: unknown) {
      console.log(error);
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="flex flex-wrap -mx-3">
      <div className="w-full sm:w-1/2 px-3 mb-6">
        <Label htmlFor="title">
          عنوان صفحه
          <span className="text-red-500">*</span>
        </Label>
        <Input
          {...register('title', {
            required: 'لطفا عنوان صفحه را بنویسید.',
            minLength: {
              value: 5,
              message: 'عنوان باید حداقل ۵ کاراکتر باشد',
            },
            maxLength: {
              value: 100,
              message: 'عنوان باید حداکثر ۱۰۰ کاراکتر باشد',
            },
          })}
          id="title"
        />
        {errors?.title && (
          <Alert variant="destructive" className="p-2 rounded-md mt-3 text-xs">
            {errors.title.message}
          </Alert>
        )}
      </div>

      <div className="w-full sm:w-1/2 px-3 mb-6">
        <Label htmlFor="slug">
          آدرس صفحه
          <span className="text-red-500">*</span>
        </Label>
        <div className="flex">
          <div className="grow">
            <Input
              {...register('slug', {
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
            dokhtari.com/categories/
          </div>
        </div>
        {errors?.slug && (
          <Alert variant="destructive" className="p-2 rounded-md mt-3 text-xs">
            {errors.slug.message}
          </Alert>
        )}
      </div>

      <div className="w-full sm:w-1/2 px-3 mb-6">
        <Label htmlFor="googleTitle">
          عنوان گوگل
          <span className="text-red-500">*</span>
        </Label>
        <Input
          {...register('googleTitle', {
            required: 'لطفا عنوان گوگل را بنویسید.',
            minLength: {
              value: 5,
              message: 'عنوان گوگل باید حداقل ۵ کاراکتر باشد',
            },
            maxLength: {
              value: 100,
              message: 'عنوان گوگل باید حداکثر ۱۰۰ کاراکتر باشد',
            },
          })}
          id="googleTitle"
        />
        {errors?.googleTitle && (
          <Alert variant="destructive" className="p-2 rounded-md mt-3 text-xs">
            {errors.googleTitle.message}
          </Alert>
        )}
      </div>

      <div className="w-full sm:w-1/2 px-3 mb-6">
        <Label htmlFor="isPublished" className="block my-3">
          وضعیت انتشار
        </Label>
        <Controller
          control={control}
          name="isPublished"
          render={({ field: { onChange, ref, value } }) => (
            <Switch onCheckedChange={onChange} ref={ref} checked={value} />
          )}
        />
      </div>

      <div className="w-full px-3 mb-6">
        <Label htmlFor="description">
          توضیحات مختصر
          <span className="text-red-500">*</span>
        </Label>
        <Textarea
          {...register('description', {
            required: 'لطفا توضیحات مختصر را بنویسید.',
            minLength: {
              value: 120,
              message: 'توضیحات باید حداقل ۱۲۰ کاراکتر باشد',
            },
            maxLength: {
              value: 240,
              message: 'توضیحات باید حداکثر ۲۴۰ کاراکتر باشد',
            },
          })}
          id="description"
          rows={3}
        />
        {errors?.description && (
          <Alert variant="destructive" className="p-2 rounded-md mt-3 text-xs">
            {errors.description.message}
          </Alert>
        )}
      </div>

      <div className="w-full sm:w-1/2 px-3 mb-6">
        <Label htmlFor="thumbnail">
          عکس شاخص صفحه
          <span className="text-red-500">*</span>
        </Label>
        <Controller
          control={control}
          name="thumbnail"
          // rules={{
          //   required: 'لطفا یک عکس آپلود کنید.',
          // }}
          render={({ field }) => <ImageUpload {...field} folderName="categories" />}
        />
        {errors?.thumbnail && (
          <Alert variant="destructive" className="p-2 rounded-md mt-3 text-xs">
            {errors.thumbnail.message}
          </Alert>
        )}
      </div>

      <div className="w-full sm:w-1/2 px-3 mb-6">
        <Label htmlFor="score">دسته بندی والد</Label>
        <Controller
          control={control}
          name="parentCategoryId"
          render={({ field: { onChange, value } }) => (
            <Select onValueChange={onChange} defaultValue={String(value)} dir="rtl">
              <SelectTrigger className="w-full">
                <SelectValue placeholder="یک دسته‌بندی انتخاب کنید" />
              </SelectTrigger>
              <SelectContent>
                <SelectGroup>
                  {categories?.length ? (
                    categories.map((category) => (
                      <SelectGroup key={category.id}>
                        <SelectItem
                          key={category.id}
                          value={category.id}
                          dir="rtl"
                          className="font-bold"
                        >
                          {category.title}
                        </SelectItem>
                        {category?.childCategories &&
                          // eslint-disable-next-line @typescript-eslint/no-explicit-any
                          category?.childCategories.map((subLvl1: any) => (
                            <>
                              <SelectItem
                                key={subLvl1.id}
                                value={subLvl1.id}
                                dir="rtl"
                                className="ps-12"
                              >
                                {subLvl1.title}
                              </SelectItem>
                              {subLvl1?.childCategories &&
                                // eslint-disable-next-line @typescript-eslint/no-explicit-any
                                subLvl1?.childCategories.map((subLvl2: any) => (
                                  <SelectItem
                                    key={subLvl2.id}
                                    value={subLvl2.id}
                                    dir="rtl"
                                    className="ps-16"
                                  >
                                    {subLvl2.title}
                                  </SelectItem>
                                ))}
                            </>
                          ))}
                      </SelectGroup>
                    ))
                  ) : (
                    <SelectItem value={'0'} dir="rtl">
                      دسته‌بندی یافت نشد
                    </SelectItem>
                  )}
                </SelectGroup>
              </SelectContent>
            </Select>
          )}
        />
      </div>

      <div className="w-full px-3 mb-6">
        <Label>محتوای صفحه</Label>
        <Controller
          control={control}
          name="content"
          render={({ field }) => <EditorComponent {...field} />}
        />
      </div>

      <div className="w-full px-3 text-end">
        <Button variant="default" size="lg" disabled={isSubmitting} type="submit">
          {isSubmitting ? <Loader2 className="animate-spin" /> : 'ثبت و ذخیره'}
        </Button>
      </div>
    </form>
  );
};

export default EditCategoryForm;
