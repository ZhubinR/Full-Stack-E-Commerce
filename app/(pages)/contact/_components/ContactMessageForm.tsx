'use client';
import { CreateMessage } from '@/actions/contact';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { toast } from '@/hooks/use-toast';
import { IMessage } from '@/interfaces/IMessage';
import { Send } from 'lucide-react';
import { useForm } from 'react-hook-form';

export default function ContactMessageForm() {
  const {
    register,
    reset,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<IMessage>();

  const onSubmit = async (data: IMessage) => {
    const response = await CreateMessage(data);

    if (!response || !response.success) {
      toast({
        variant: 'destructive',
        title: response.message,
      });
    } else {
      toast({
        variant: 'success',
        title: response.message,
      });

      reset();
    }
  };
  return (
    <Card className="shadow-lg flex flex-col justify-center">
      <CardHeader>
        <CardTitle className="text-2xl">ارسال پیام</CardTitle>
        <CardDescription>
          فرم زیر را پر کنید و ما در اسرع وقت با شما تماس خواهیم گرفت.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form className="space-y-4" onSubmit={handleSubmit(onSubmit)}>
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">
                نام
              </Label>
              <Input
                type="text"
                id="name"
                {...register('name', { required: 'نام الزامی است' })}
                className="w-full"
              />
              {errors.name && <span className="text-red-500">{errors.name.message}</span>}
            </div>
            <div className="space-y-2">
              <Label htmlFor="mobile" className="block text-sm font-medium text-gray-700 mb-1">
                شماره تماس
              </Label>
              <Input
                type="text"
                id="mobile"
                {...register('mobile', {
                  required: 'شماره الزامی است',
                  // pattern: {
                  //   value: mobileRegex,
                  //   message: 'شماره تلفن وارد شده معتبر نیست',
                  // },
                })}
                className="w-full"
              />
              {errors.mobile && <span className="text-red-500">{errors.mobile.message}</span>}
            </div>
          </div>
          <div className="space-y-2">
            <Label htmlFor="mobile" className="block text-sm font-medium text-gray-700 mb-1">
              موضوع
            </Label>
            <Input
              type="text"
              id="mobile"
              {...register('subject', { required: 'موضوع الزامی است' })}
              className="w-full"
            />
            {errors.subject && <span className="text-red-500">{errors.subject.message}</span>}
          </div>
          <div className="space-y-2">
            <Label htmlFor="mobile" className="block text-sm font-medium text-gray-700 mb-1">
              پیام شما
            </Label>
            <Textarea
              id="message"
              {...register('message', { required: 'پیام الزامی است' })}
              className="w-full h-32"
              placeholder="پیام خود را اینجا بنویسید..."
            />
            {errors.message && <span className="text-red-500">{errors.message.message}</span>}
          </div>
          <Button type="submit" className="w-full bg-primary hover:bg-primary text-white">
            <Send className="ml-2 h-4 w-4" />
            {isSubmitting ? 'در حال ارسال ...' : 'ارسال پیام'}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
