'use client';

import { useEffect, useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { ShoppingCart, ArrowLeft } from 'lucide-react';
import Link from 'next/link';
import CartCard from '@/components/cart/CartCard';
import { useRouter } from 'next/navigation';
import { toast } from '@/hooks/use-toast';
import { toPersianNumbers } from '@/utils/toPersianNumbers';
import { formatRialToToman } from '@/utils/formatRialToToman';
import { useCartStore } from '@/store/cart';
import { SaveCartToDatabase } from '@/actions/cart';
import { getCookieByKey } from '@/actions/cookie';
import { AlertDialog, AlertDialogContent } from '@/components/ui/alert-dialog';
import ShowLoginForms from '@/app/(user)/login/_components/ShowLoginForms';

export default function CartContent() {
  const router = useRouter();
  const [showLoginModal, setLoginModal] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const { cartItems, loadCartFromStorage } = useCartStore();

  console.log(cartItems);
  // Load cart items on component mount
  useEffect(() => {
    loadCartFromStorage();
  }, [loadCartFromStorage]);

  // Calculate total
  const total = cartItems.reduce((sum, item) => sum + (item.price || 0) * (item.quantity || 1), 0);
  const formattedTotal = toPersianNumbers(formatRialToToman(total));

  const onClickHandler = async () => {
    const token = await getCookieByKey('token');
    if (!token || token === '' || token === undefined) {
      setLoginModal(true);
      return;
    }

    setIsLoading(true);
    try {
      const response = await SaveCartToDatabase(cartItems);

      if (response?.success) {
        toast({
          title: 'موفقیت',
          description: 'سبد خرید شما ذخیره شد',
        });
        router.push('/checkout');
      } else {
        throw new Error('Failed to save cart');
      }
    } catch (error: unknown) {
      console.error('Error saving cart:', error);
      toast({
        variant: 'destructive',
        title: 'خطا در ذخیره سبد خرید',
        description: 'لطفاً دوباره تلاش کنید',
      });
    } finally {
      setIsLoading(false);
    }
  };

  if (cartItems.length === 0) {
    return (
      <div className="text-center py-12">
        <ShoppingCart className="w-24 h-24 text-gray-300 mx-auto mb-6" />
        <h2 className="text-2xl font-bold text-gray-900 mb-4">سبد خرید شما خالی است</h2>
        <p className="text-gray-600 mb-8">محصولی به سبد خرید اضافه نکرده‌اید.</p>
        <Button asChild>
          <Link href="/products">
            <ArrowLeft className="w-4 h-4 ms-2" />
            مشاهده محصولات
          </Link>
        </Button>
      </div>
    );
  }

  return (
    <>
      <AlertDialog open={showLoginModal} onOpenChange={setLoginModal}>
        <AlertDialogContent className="p-0">
          <ShowLoginForms />
        </AlertDialogContent>
      </AlertDialog>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Cart Items */}
        <div className="lg:col-span-2 space-y-4">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold">
              سبد خرید ({toPersianNumbers(cartItems.length.toString())} محصول)
            </h2>
          </div>

          {cartItems.map((item) => (
            <CartCard
              key={item.id}
              {...item}
              thumbnail={item.thumbnail || '/placeholder.svg'}
              productName={item.productName || ''}
            />
          ))}
        </div>

        {/* Order Summary */}
        <div className="lg:col-span-1">
          <Card className="sticky top-4 rounded-[20px] border-0 shadow-xl">
            <CardHeader className="pb-3">
              <CardTitle>خلاصه سفارش</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {/* Item Count */}
              <div className="flex justify-between text-sm text-gray-600">
                <span>تعداد محصولات:</span>
                <span className="font-medium">
                  {toPersianNumbers(
                    cartItems.reduce((sum, item) => sum + (item.quantity || 1), 0).toString(),
                  )}
                </span>
              </div>

              {/* Item Types Count */}
              <div className="flex justify-between text-sm text-gray-600">
                <span>انواع محصول:</span>
                <span className="font-medium">{toPersianNumbers(cartItems.length.toString())}</span>
              </div>

              <hr className="my-2" />

              {/* Subtotal */}
              <div className="flex justify-between text-neutral-600">
                <span>مجموع:</span>
                <span className="font-medium">{formattedTotal} تومان</span>
              </div>

              {/* Shipping Info */}
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-3 text-xs text-blue-700">
                <p className="font-medium mb-1">هزینه ارسال:</p>
                <p>در مرحله تسویه حساب محاسبه می‌شود</p>
              </div>

              {/* Coupon Code */}
              <div className="space-y-2">
                <label className="block text-sm font-medium text-gray-700">
                  کد تخفیف (اختیاری)
                </label>
                <div className="flex items-center gap-2">
                  <Input
                    placeholder="کد تخفیف را وارد کنید"
                    className="w-full border-gray-300 bg-white rounded-lg"
                  />
                  <Button
                    variant="outline"
                    className="w-fit border-primary text-primary rounded-lg hover:bg-primary/10"
                  >
                    اعمال
                  </Button>
                </div>
              </div>

              <hr />

              {/* Total to Pay */}
              <div className="bg-gradient-to-r from-primary/10 to-primary/5 rounded-lg p-4">
                <p className="text-sm text-gray-600 mb-2">مبلغ قابل پرداخت</p>
                <p className="text-2xl font-bold text-primary">
                  {formattedTotal}
                  <span className="text-sm ms-1">تومان</span>
                </p>
              </div>

              {/* Checkout Button */}
              <Button
                className="w-full bg-primary hover:bg-primary/90 text-white rounded-full font-semibold"
                size="lg"
                onClick={onClickHandler}
                disabled={isLoading || cartItems.length === 0}
              >
                {isLoading ? (
                  <>
                    <span className="animate-spin me-2">⏳</span>
                    درحال پردازش...
                  </>
                ) : (
                  'ادامه فرآیند خرید'
                )}
              </Button>

              {/* Continue Shopping */}
              <Button variant="outline" className="w-full rounded-full" asChild>
                <Link href="/products">
                  <ArrowLeft className="w-4 h-4 ms-2" />
                  ادامه خریداری
                </Link>
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </>
  );
}
