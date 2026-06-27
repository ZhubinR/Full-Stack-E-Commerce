'use client';

import { useRouter } from 'next/navigation';
import { Controller, useForm } from 'react-hook-form';
import { startTransition, useState } from 'react';
import { toast } from '@/hooks/use-toast';
import { Input } from '@/components/ui/input';
import { Alert, AlertTitle } from '@/components/ui/alert';
import { AlertCircle, Send, Upload, X } from 'lucide-react';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { IDefaultComment } from '@/interfaces/IComments';
import { CreateComment } from '@/actions/comments';
import { Label } from '../ui/label';
import { validateThumbnailFile } from '@/lib/files';
import { uploadToS3 } from '../admin/ImageUpload';
import Image from 'next/image';

interface IProps {
  articleId?: string | null;
  productId?: string | null;
  categoryId?: string | null;
}

const CommentForm = ({ categoryId, productId, articleId }: IProps) => {
  const router = useRouter();

  const [image, setImage] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);

  const {
    control,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<IDefaultComment>({ mode: 'onChange' });

  const onSubmit = async (data: IDefaultComment) => {
    try {
      data.categoryId = categoryId || null;
      data.productId = productId || null;
      data.articlesId = articleId || null;

      data.score = Number(data.score);

      if (image && image !== null) {
        const result = await uploadToS3(image, 'comments');
        data.image = result?.url || null;
      }

      const response = await CreateComment(data);

      if (!response || !response?.success) {
        toast({
          variant: 'destructive',
          title: response?.message || 'خطایی پیش آمد! دوباره تلاش کنید',
        });
        return;
      }

      toast({
        variant: 'success',
        title: 'نظر شما ثبت شد!',
        description: 'پس از تایید مدیر سایت نمایش داده می‌شود',
      });

      startTransition(() => {
        router.refresh();
        reset();
        setPreview(null);
      });
    } catch (error: unknown) {
      console.log(error);
    }
  };

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const validation = validateThumbnailFile(file);
      if (!validation.valid) {
        toast({
          variant: 'destructive',
          title: validation.message,
        });
        return;
      }

      setImage(file);
      setPreview(URL.createObjectURL(file));
    }
  };

  const handleRemoveImage = () => {
    setImage(null);
    setPreview(null);
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="mb-8 sm:mb-10 lg:mb-12 flex flex-wrap -mx-4">
      <div className="w-full sm:w-1/2 px-4 mb-5 md:mb-6">
        <Label htmlFor="username" className="text-slate-700">
          نام شما
          <span className="text-red-500">*</span>
        </Label>
        <Controller
          control={control}
          rules={{
            required: {
              value: true,
              message: 'نام الزامی میباشد',
            },
          }}
          name="username"
          render={({ field }) => <Input {...field} className="bg-white" />}
        />
        {errors?.username && (
          <Alert className="!mt-3" variant="destructive">
            <AlertCircle className="h-4 w-4" />
            <AlertTitle className="mb-0 text-sm">{errors.username.message}</AlertTitle>
          </Alert>
        )}
      </div>
      <div className="w-full sm:w-1/2 px-4 mb-5 md:mb-6">
        <Label htmlFor="phoneNumber" className="text-slate-700">
          شماره تماس شما
          <span className="text-red-500 ml-2 me-1">*</span>
          <small className="text-slate-500">(نمایش داده نمی‌شود)</small>
        </Label>
        <Controller
          control={control}
          name="phoneNumber"
          rules={{
            required: {
              value: true,
              message: 'شماره تماس الزامی است',
            },
          }}
          render={({ field }) => <Input {...field} className="bg-white" />}
        />
        {errors?.phoneNumber && (
          <Alert className="!mt-3" variant="destructive">
            <AlertCircle className="h-4 w-4" />
            <AlertTitle className="mb-0 text-sm">{errors.phoneNumber.message}</AlertTitle>
          </Alert>
        )}
      </div>
      <div className="w-full sm:w-1/2 px-4 mb-5 md:mb-6">
        <Label htmlFor="score" className="text-slate-700">
          امتیاز شما <span className="text-red-500">*</span>
        </Label>

        <Controller
          control={control}
          name="score"
          render={({ field }) => (
            <Select onValueChange={field.onChange} defaultValue={String(field.value)} dir="rtl">
              <SelectTrigger className="bg-white">
                <SelectValue placeholder="امتیاز شما" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="5">5</SelectItem>
                <SelectItem value="4">4</SelectItem>
                <SelectItem value="3">3</SelectItem>
                <SelectItem value="2">2</SelectItem>
                <SelectItem value="1">1</SelectItem>
              </SelectContent>
            </Select>
          )}
        />
        {errors?.score && (
          <Alert className="!mt-3" variant="destructive">
            <AlertCircle className="h-4 w-4" />
            <AlertTitle className="mb-0 text-sm">{errors.score.message}</AlertTitle>
          </Alert>
        )}
      </div>
      {/* <div className="hidden sm:block sm:w-1/2"></div> */}
      <div className="w-full sm:w-1/2 px-4 mb-5 md:mb-6">
        <label
          htmlFor="image"
          className="relative w-full flex flex-col items-center bg-white text-slate-700 gap-2 rounded-md p-3 font-medium border shadow-sm cursor-pointer"
        >
          <Upload size={20} />
          افزودن عکس (اختیاری)
          <input
            type="file"
            accept="image/*"
            id="image"
            name="image"
            onChange={handleImageChange}
            className="absolute invisible opacity-0"
          />
        </label>

        {/* پیش‌نمایش‌ها */}
        {preview && (
          <div className="mt-3 relative w-24 h-24">
            <Image
              src={preview}
              alt="preview"
              width={64}
              height={64}
              className="w-full h-full object-cover rounded-md border"
            />
            <button
              type="button"
              onClick={handleRemoveImage}
              className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full p-1"
            >
              <X size={14} />
            </button>
          </div>
        )}
      </div>

      <div className="w-full px-4 mb-5 md:mb-6">
        <Label htmlFor="content" className="text-slate-700">
          متن نظر شما
          <span className="text-red-500 ml-2 me-1">*</span>
        </Label>

        <Controller
          control={control}
          name="content"
          rules={{
            required: {
              value: true,
              message: 'متن نظر الزامی میباشد',
            },
          }}
          render={({ field }) => (
            <Textarea
              {...field}
              className="bg-white"
              rows={5}
              placeholder="نظر خود را بنویسید..."
            />
          )}
        />
        {errors?.content && (
          <Alert className="!mt-3" variant="destructive">
            <AlertCircle className="h-4 w-4" />
            <AlertTitle className="mb-0 text-sm">{errors.content.message}</AlertTitle>
          </Alert>
        )}
      </div>
      <div className="w-full px-4">
        <Button type="submit" className="items-center gap-2" disabled={isSubmitting}>
          {isSubmitting ? '...' : 'ثبت و ارسال'}
          <Send />
        </Button>
      </div>
    </form>
  );
};

export default CommentForm;
