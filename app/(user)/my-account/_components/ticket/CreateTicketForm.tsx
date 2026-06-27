'use client';

import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Button } from '@/components/ui/button';
import { Controller, useForm } from 'react-hook-form';
import { ITicket } from '@/interfaces/IUser';
import { CreateUserTicket } from '@/actions/user/ticket';
import { toast } from '@/hooks/use-toast';
import { RevalidateByPath } from '@/actions/general';
import { Loader2 } from 'lucide-react';

interface IProps {
  isOpen: boolean;
  onOpenChange: (isOpen: boolean) => void;
}

const CreateTicketForm = ({ isOpen, onOpenChange }: IProps) => {
  const {
    register,
    handleSubmit,
    control,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<ITicket>();

  const onSubmit = async (form: ITicket) => {
    const response = await CreateUserTicket(form);

    if (!response || !response?.success) {
      toast({
        title: 'خطا',
        description: response?.message || 'خطا در ذخیره آدرس',
        variant: 'destructive',
      });
      return;
    }

    await RevalidateByPath('/my-account');

    toast({
      description: response.message,
      variant: 'success',
    });
    reset();
    onOpenChange(!isOpen);
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <div>
        <Label htmlFor="subject">موضوع تیکت</Label>
        <Input
          id="subject"
          placeholder="موضوع مشکل یا سوال خود را بنویسید"
          {...register('subject', { required: 'موضوع الزامی است' })}
        />
        {errors.subject && <span className="text-red-500 text-xs">{errors.subject.message}</span>}
      </div>
      <div>
        <Label htmlFor="priority">اولویت</Label>
        <Controller
          name="priority"
          control={control}
          rules={{ required: 'اولویت الزامی است' }}
          render={({ field }) => (
            <Select
              dir="rtl"
              onValueChange={(value) => field.onChange(value)}
              value={field.value || ''}
            >
              <SelectTrigger>
                <SelectValue placeholder="انتخاب اولویت" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="LOW">پایین</SelectItem>
                <SelectItem value="NORMAL">عادی</SelectItem>
                <SelectItem value="HIGH">بالا</SelectItem>
              </SelectContent>
            </Select>
          )}
        />
        {errors.priority && <span className="text-red-500 text-xs">اولویت الزامی است</span>}
      </div>
      <div>
        <Label htmlFor="message">پیام</Label>
        <Textarea
          id="message"
          placeholder="توضیح کاملی از مشکل یا سوال خود ارائه دهید"
          rows={5}
          {...register('message', { required: 'لطفا پیام خود را بنویسسید.' })}
        />
        {errors?.message && <span className="text-red-500 text-xs">{errors.message.message}</span>}
      </div>

      <div className="flex gap-3 pt-4">
        <Button type="submit" className="flex-1" disabled={isSubmitting}>
          {isSubmitting ? <Loader2 className="h-4 w-4 animate-spin me-2" /> : null}
          ثبت تیکت
        </Button>
        <Button
          type="button"
          variant="outline"
          onClick={() => {
            reset();
            onOpenChange(!isOpen);
          }}
        >
          انصراف
        </Button>
      </div>
    </form>
  );
};

export default CreateTicketForm;
