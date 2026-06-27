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
import { IArticle } from '@/interfaces/IArticle';
import { AdminEditArticle } from '@/actions/admin/articles';
import { RevalidateByPath } from '@/actions/general';
import { Label } from '@/components/ui/label';
import { Alert } from '@/components/ui/alert';

interface IProps {
  article: IArticle;
}

const EditArticleForm = ({ article }: IProps) => {
  const router = useRouter();

  const {
    register,
    control,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<IArticle>({
    defaultValues: {
      title: article.title,
      googleTitle: article.googleTitle,
      slug: article.slug,
      description: article.description,
      isPublished: article.isPublished,
      thumbnail: article.thumbnail,
      content: article.content,
    },
  });

  const onSubmit = async (data: IArticle) => {
    try {
      data.slug = decodeURI(data.slug.split(' ').join('-').toLowerCase());

      const response = await AdminEditArticle(data, article.id);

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

      await RevalidateByPath('/admin/articles');
      await RevalidateByPath('/articles');
      await RevalidateByPath('/');

      toast({
        variant: 'success',
        title: response.message,
      });
      router.push('/admin/articles');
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
            dokhtari.com/articles/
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
          render={({ field }) => <ImageUpload {...field} folderName="articles" />}
        />
        {errors?.thumbnail && (
          <Alert variant="destructive" className="p-2 rounded-md mt-3 text-xs">
            {errors.thumbnail.message}
          </Alert>
        )}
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

export default EditArticleForm;
