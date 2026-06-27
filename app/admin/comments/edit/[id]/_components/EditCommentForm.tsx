'use client';

import { AdminEditCommentById } from '@/actions/admin/comments';
import { RevalidateByPath } from '@/actions/general';
import { Alert } from '@/components/ui/alert';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Switch } from '@/components/ui/switch';
import { Textarea } from '@/components/ui/textarea';
import { toast } from '@/hooks/use-toast';
import type { IDefaultComment } from '@/interfaces/IComments';
import { Loader2 } from 'lucide-react';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { Controller, SubmitHandler, useForm } from 'react-hook-form';

interface IProps {
  comment: IDefaultComment | null;
}

const EditCommentForm = ({ comment }: IProps) => {
  const router = useRouter();

  const {
    register,
    handleSubmit,
    control,
    formState: { errors, isSubmitting },
  } = useForm<IDefaultComment>({
    defaultValues: {
      username: comment?.username,
      score: comment?.score,
      isPublished: comment?.isPublished,
      phoneNumber: comment?.phoneNumber,
      content: comment?.content,
      adminAnswer: comment?.adminAnswer,
      image: comment?.image || null,
    },
  });

  const onSubmit: SubmitHandler<IDefaultComment> = async (data) => {
    try {
      if (!comment?.id) {
        toast({
          variant: 'destructive',
          title: 'خطا در ویرایش کامنت',
        });
        return;
      }

      data.score = Number(data.score);

      const response = await AdminEditCommentById(comment.id, data);

      if (!response) {
        toast({
          variant: 'destructive',
          title: 'خطا در ویرایش کامنت',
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

      // const onPage = PageObjectByComment({ comment });

      await RevalidateByPath('/admin/comments');
      // await RevalidateByPath(onPage?.url!);

      toast({
        variant: 'success',
        title: response.message,
      });

      router.push('/admin/comments');
    } catch (error: unknown) {
      console.log(error);
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="flex flex-wrap -mx-3">
      <div className="w-full sm:w-1/2 px-3 mb-6">
        <Label htmlFor="username">نام کاربر</Label>
        <Input
          {...register('username', {
            required: 'نام کاربر اجباری است',
          })}
          id="username"
        />
        {errors?.username && (
          <Alert variant="destructive" className="p-2 rounded-md mt-3 text-xs">
            {errors.username.message}
          </Alert>
        )}
      </div>

      <div className="w-full sm:w-1/2 px-3 mb-6">
        <Label htmlFor="score">امتیاز</Label>
        <Controller
          control={control}
          name="score"
          rules={{
            required: 'لطفا امتیاز را وارد کنید',
          }}
          render={({ field: { onChange, value } }) => (
            <Select onValueChange={onChange} defaultValue={String(value)} dir="rtl">
              <SelectTrigger className="w-full">
                <SelectValue placeholder="امتیاز را انتخاب کنید" />
              </SelectTrigger>
              <SelectContent>
                <SelectGroup>
                  <SelectItem value="1">1</SelectItem>
                  <SelectItem value="2">2</SelectItem>
                  <SelectItem value="3">3</SelectItem>
                  <SelectItem value="4">4</SelectItem>
                  <SelectItem value="5">5</SelectItem>
                </SelectGroup>
              </SelectContent>
            </Select>
          )}
        />
        {errors?.score && (
          <Alert variant="destructive" className="p-2 rounded-md mt-3 text-xs">
            {errors.score.message}
          </Alert>
        )}
      </div>

      <div className="w-full sm:w-1/2 px-3 mb-6">
        <Label htmlFor="phoneNumber">شماره تماس</Label>
        <Input {...register('phoneNumber')} id="phoneNumber" />
      </div>

      <div className="w-full sm:w-1/2 px-3 mb-6">
        <Label htmlFor="isPublished" className="block my-3">
          وضعیت تایید
        </Label>
        <Controller
          control={control}
          name="isPublished"
          render={({ field: { onChange, ref, value } }) => (
            <Switch onCheckedChange={onChange} ref={ref} checked={value} />
          )}
        />
      </div>

      {comment?.image && comment?.image !== null ? (
        <div className="w-full sm:w-1/2 px-3 mb-6">
          <Label htmlFor="image" className="block my-3">
            عکس آپلود شده
          </Label>

          <a href={comment.image} target="_blank">
            <Image
              src={comment.image}
              alt={comment.username}
              width={64}
              height={64}
              className="aspect-square object-cover object-center border rounded-md"
            />
          </a>
        </div>
      ) : (
        <></>
      )}

      <div className="w-full px-3 mb-6">
        <Label htmlFor="content">نظر کاربر</Label>
        <Textarea
          {...register('content', { required: 'نظر کاربر را بنویسید' })}
          id="content"
          rows={5}
        />
        {errors?.content && (
          <Alert variant="destructive" className="p-2 rounded-md mt-3 text-xs">
            {errors.content.message}
          </Alert>
        )}
      </div>

      <div className="w-full px-3 mb-6">
        <hr />
      </div>

      <div className="w-full px-3 mb-6">
        <Label htmlFor="adminAnswer">پاسخ ادمین</Label>
        <Textarea {...register('adminAnswer')} id="adminAnswer" rows={5} />
      </div>

      <div className="w-full px-3 text-end">
        <Button variant="default" size="lg" disabled={isSubmitting} type="submit">
          {isSubmitting ? <Loader2 className="animate-spin" /> : 'ثبت و ذخیره'}
        </Button>
      </div>
    </form>
  );
};

export default EditCommentForm;
