'use client';

import { SubmitHandler, useForm } from 'react-hook-form';
import { Loader2 } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Alert, AlertTitle } from '@/components/ui/alert';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { FirstLoginStep } from '@/actions/auth';
import { toast } from '@/hooks/use-toast';
import { useAuthStore } from '@/store/auth';

interface ISchema {
  mobile: string;
}

const LoginFirstStep = () => {
  const { setAuthStep } = useAuthStore();

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<ISchema>();

  const onLogin: SubmitHandler<ISchema> = async (data) => {
    const response = await FirstLoginStep(data.mobile);

    if (!response || !response?.success) {
      toast({
        variant: 'destructive',
        title: response?.message || 'خطایی رخ داد! لطفا بعدا تلاش کنید.',
      });
      return;
    }

    setAuthStep({
      currentStep: 'verify',
      keptMobile: data.mobile,
    });

    toast({
      variant: 'success',
      title: response.message,
    });
  };

  return (
    <>
      <Card>
        <CardHeader className="space-y-3 items-center text-center">
          {/* <Image src={LogoImage} alt="حمام چال" className="table mx-auto mb-6" /> */}
          {/* <Link href="/" className="text-2xl font-bold font-zain text-primary table mx-auto mb-6">
                        حمام چال
                    </Link> */}
          <CardTitle>ورود یا ثبت نام</CardTitle>
          <CardDescription>
            برای ورود یا ثبت نام در سایت، لطفا شماره موبایل خود را وارد کنید.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit(onLogin)}>
            <div className="mb-6 space-y-2">
              <Label htmlFor="mobile">
                شماره موبایل
                <span className="text-red-500">*</span>
              </Label>
              <Input
                {...register('mobile', {
                  required: 'لطفا موبایل یا ایمیل خود را وارد کنید.',
                  validate: (value) => {
                    if (/^09\d{7,9}$/.test(value)) {
                      return true; // Valid mobile number
                    } else {
                      return 'لطفا شماره موبایل معتبر وارد کنید.';
                    }
                  },
                })}
                type="number"
                id="mobile"
                autoFocus
              />
              {errors?.mobile && (
                <Alert variant="destructive" className="text-xs">
                  <AlertTitle>{errors.mobile.message}</AlertTitle>
                </Alert>
              )}
            </div>
            <div className="mb-0">
              <Button variant="default" type="submit" className="w-full" disabled={isSubmitting}>
                {isSubmitting ? <Loader2 className="animate-spin" /> : 'مرحله بعد'}
              </Button>
            </div>
          </form>

          <p className="mt-5 text-zinc-500 text-sm">
            ورود به منزله پذیرش{' '}
            <a href="#" className="text-sky-600">
              قوانین حریم خصوصی
            </a>{' '}
            است.
          </p>
        </CardContent>
      </Card>
    </>
  );
};

export default LoginFirstStep;
