'use client';

import { useEffect, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { useCallback } from 'react';
import { CheckCircle, XCircle, Loader2 } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { VerifyPayment } from '@/actions/payment';
import { toPersianNumbers } from '@/utils/toPersianNumbers';
import { useCartStore } from '@/store/cart';

export default function PaymentVerification() {
  const searchParams = useSearchParams();
  const { clearCart } = useCartStore();
  const [status, setStatus] = useState<'loading' | 'success' | 'error'>('loading');
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const [result, setResult] = useState<any>(null);

  const verifyPayment = useCallback(
    async (authority: string, orderId: string) => {
      try {
        const result = await VerifyPayment(authority, orderId);
        setResult(result);
        setStatus(result.success ? 'success' : 'error');
        if (result.success) {
          clearCart();
        }
      } catch (error: unknown) {
        console.log(error);
        setStatus('error');
        setResult({ message: 'خطا در تایید پرداخت' });
      }
    },
    [clearCart],
  );

  useEffect(() => {
    const authority = searchParams.get('Authority');
    const orderId = searchParams.get('orderId');
    const status = searchParams.get('Status');

    if (status === 'NOK') {
      setStatus('error');
      setResult({ message: 'پرداخت توسط کاربر لغو شد' });
      return;
    }

    if (!authority || !orderId) {
      setStatus('error');
      setResult({ message: 'اطلاعات پرداخت نامعتبر است' });
      return;
    }

    verifyPayment(authority, orderId);
  }, [searchParams, verifyPayment]);

  if (status === 'loading') {
    return (
      <Card className="max-w-md mx-auto">
        <CardContent className="flex flex-col items-center justify-center py-12">
          <Loader2 className="h-12 w-12 animate-spin text-blue-500 mb-4" />
          <h2 className="text-xl font-semibold mb-2">در حال بررسی پرداخت</h2>
          <p className="text-gray-600 text-center">
            لطفاً صبر کنید، در حال تایید پرداخت شما هستیم...
          </p>
        </CardContent>
      </Card>
    );
  }

  if (status === 'success') {
    return (
      <Card className="max-w-md mx-auto">
        <CardHeader className="text-center">
          <CheckCircle className="h-16 w-16 text-green-500 mx-auto mb-4" />
          <CardTitle className="text-green-600">پرداخت موفق</CardTitle>
        </CardHeader>
        <CardContent className="text-center space-y-4">
          <p className="text-gray-700">پرداخت شما با موفقیت انجام شد و سفارش شما ثبت گردید.</p>
          {result.refId && (
            <div className="bg-gray-50 p-4 rounded-lg">
              <p className="text-sm text-gray-600">کد پیگیری:</p>
              <p className="text-lg font-semibold">{toPersianNumbers(result.refId)}</p>
            </div>
          )}
          <div className="space-y-2">
            <Button asChild className="w-full">
              <a href="/my-account">مشاهده سفارشات</a>
            </Button>
            <Button variant="outline" asChild className="w-full">
              <Link href="/products">ادامه خرید</Link>
            </Button>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="max-w-md mx-auto">
      <CardHeader className="text-center">
        <XCircle className="h-16 w-16 text-red-500 mx-auto mb-4" />
        <CardTitle className="text-red-600">پرداخت ناموفق</CardTitle>
      </CardHeader>
      <CardContent className="text-center space-y-4">
        <p className="text-gray-700">{result?.message || 'متأسفانه پرداخت شما انجام نشد.'}</p>
        <div className="space-y-2">
          <Button asChild className="w-full">
            <a href="/cart">بازگشت به سبد خرید</a>
          </Button>
          <Button variant="outline" asChild className="w-full">
            <Link href="/products">ادامه خرید</Link>
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
