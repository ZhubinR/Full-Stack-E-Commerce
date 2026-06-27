'use client';

import { useForm } from 'react-hook-form';
import { ILoginSchema } from '@/interfaces/IUser';
import { Input } from '@/components/ui/input';
import { emailRegex } from '@/constants/regex';
import { Button } from '@/components/ui/button';
import { Loader2 } from 'lucide-react';
import { AdminLogin } from '@/actions/auth';
import { setCookieByKeyAndValue } from '@/actions/cookie';
import { toast } from '@/hooks/use-toast';
import { useRouter } from 'next/navigation';

const LoginForm = () => {
  const router = useRouter();

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<ILoginSchema>();

  const onSubmit = async (data: ILoginSchema) => {
    const response = await AdminLogin(data.email, data.password);

    if (!response || !response.success) {
      toast({
        variant: 'destructive',
        title: response?.message,
      });
      return;
    }

    await setCookieByKeyAndValue({
      key: 'token',
      value: response.token!,
    });
    toast({
      variant: 'default',
      title: response.message,
    });
    router.push('/admin');
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="min-w-80 max-w-96 px-4 m-auto">
      <div className="mb-6">
        <label className="block mb-1 text-zinc-400" htmlFor="email">
          ایمیل
        </label>
        <Input
          {...register('email', {
            required: 'لطفا ایمیل را وارد کنید.',
            validate: (value) => {
              if (!emailRegex.test(value)) return 'لطفا یک ایمیل معتبر وارد کنید.';
            },
          })}
          type="email"
          id="email"
          className="text-white"
        />
        {errors?.email && <p className="text-xs text-red-500 mt-2">{errors.email.message}</p>}
      </div>
      <div className="mb-6">
        <label className="block mb-1 text-zinc-400" htmlFor="password">
          کلمه عبور
        </label>
        <Input
          {...register('password', {
            required: 'لطفا کلمه عبور را وارد کنید',
          })}
          type="password"
          id="password"
          className="text-white"
        />
        {errors?.password && <p className="text-xs text-red-500 mt-2">{errors.password.message}</p>}
      </div>
      <div className="text-center">
        <Button type="submit" variant="outline" className="w-full" disabled={isSubmitting}>
          {isSubmitting ? <Loader2 className="animate-spin" /> : 'ورود به سامانه'}
        </Button>
      </div>
    </form>
  );
};

export default LoginForm;
