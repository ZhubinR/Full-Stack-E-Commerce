'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Controller, useForm } from 'react-hook-form';
import { InputOTP, InputOTPGroup, InputOTPSlot } from '@/components/ui/input-otp';
import { Alert, AlertTitle } from '@/components/ui/alert';
import { Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { VerifyAction } from '@/actions/auth';
import { useAuthStore } from '@/store/auth';
import { setCookieByKeyAndValue } from '@/actions/cookie';
import { useRouter } from 'next/navigation';
import { toast } from '@/hooks/use-toast';
import { useCartStore } from '@/store/cart';
import { SaveCartToDatabase } from '@/actions/cart';
import { toPersianNumbers } from '@/utils/toPersianNumbers';

interface ISchema {
  otp: string;
}

const LoginVerifyForm = () => {
  const { authStep, setAuthStep } = useAuthStore();
  const { cartItems } = useCartStore();
  const router = useRouter();

  const {
    handleSubmit,
    control,
    formState: { errors, isSubmitting },
  } = useForm<ISchema>();

  const onVerify = async (data: ISchema) => {
    if (!authStep?.keptMobile || authStep?.keptMobile === null) {
      location.reload();
      return;
    }

    const response = await VerifyAction({
      mobile: authStep.keptMobile,
      otp: data.otp,
    });

    if (!response || !response?.success) {
      toast({
        variant: 'destructive',
        title: response?.message || 'خطایی رخ داد! لطفا بعدا تلاش کنید',
      });
      return;
    }

    if (!response.jwt) {
      toast({
        variant: 'destructive',
        title: 'خطایی رخ داد! لطفا بعدا تلاش کنید',
      });
      return;
    }

    await setCookieByKeyAndValue({
      key: 'token',
      value: response.jwt,
    });

    setTimeout(() => {
      setAuthStep({
        currentStep: 'login',
        keptMobile: null,
      });
    }, 2000);

    // اکر سبد خرید پر بود
    if (cartItems.length > 0) {
      try {
        const response = await SaveCartToDatabase(cartItems);
        if (response?.success) {
          // clearCart();
          router.push('/checkout');
          return;
        }
      } catch (error) {
        console.log(error);
        router.push('/my-account');
      }
    }

    router.push('/my-account');

    toast({
      variant: 'success',
      title: response.message || 'خوش آمدید!',
    });
  };

  return (
    <Card>
      <CardHeader className="space-y-3">
        <CardTitle className="text-base leading-6">
          رمز موقت ارسال شده به {toPersianNumbers(authStep?.keptMobile || '')} را وارد کنید
        </CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit(onVerify)} className="space-y-6">
          <div className="space-y-4 mb-6">
            <Controller
              control={control}
              name="otp"
              rules={{
                required: 'لطفا رمز را وارد کنید',
                minLength: {
                  value: 5,
                  message: 'کد ۵ رقم می‌باشد',
                },
              }}
              render={({ field }) => (
                <InputOTP
                  {...field}
                  autoFocus
                  maxLength={5}
                  onChange={(value) => {
                    field.onChange(value);
                    if (value.length === 5) {
                      handleSubmit(onVerify)();
                    }
                  }}
                >
                  <InputOTPGroup className="w-full" dir="ltr">
                    <InputOTPSlot className="flex-1" index={0} />
                    <InputOTPSlot className="flex-1" index={1} />
                    <InputOTPSlot className="flex-1" index={2} />
                    <InputOTPSlot className="flex-1" index={3} />
                    <InputOTPSlot className="flex-1" index={4} />
                  </InputOTPGroup>
                </InputOTP>
              )}
            />
            {errors?.otp && (
              <Alert variant="destructive" className="text-xs">
                <AlertTitle>{errors.otp.message}</AlertTitle>
              </Alert>
            )}
          </div>

          <div className="mb-0">
            <Button variant="default" type="submit" className="w-full" disabled={isSubmitting}>
              {isSubmitting ? <Loader2 className="animate-spin" /> : 'ورود به حساب کاربری'}
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
};

export default LoginVerifyForm;
