'use client';

import { useCallback, useEffect, useMemo, useState } from 'react';
import { useForm } from 'react-hook-form';
import { Loader2 } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Separator } from '@/components/ui/separator';
import { formatRialToToman } from '@/utils/formatRialToToman';
import { toPersianNumbers } from '@/utils/toPersianNumbers';
import { GetUserCart } from '@/actions/cart';
import { CreatePaymentRequest, IPaymentRequestData } from '@/actions/payment';
import { CreateUserAddress } from '@/actions/user/address';
import { GetCityByProvinceId } from '@/actions/general';
import { toast } from '@/hooks/use-toast';
import type { ICartItemDisplay } from '@/interfaces/ICart';
import type { ICitySchema, IProvinceSchema } from '@/interfaces/IGeneral';
import type { IUserAddress } from '@/interfaces/IUser';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import AddressFormFields from './AddressFormFields';
import { IVariant } from '@/interfaces/IVariant';

export interface ICheckoutForm {
  firstName: string;
  lastName: string;
  mobile: string;
  addressDetail: string;
  provinceId: number | null;
  cityId: number | null;
  postalCode: string;
  notes?: string;
}

interface IProps {
  provinces: IProvinceSchema[];
  userAddresses: IUserAddress[] | null;
  userMobileValue: string;
}

function CheckoutContent({ provinces, userAddresses, userMobileValue }: IProps) {
  const [cartItems, setCartItems] = useState<ICartItemDisplay[]>([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [cities, setCities] = useState<ICitySchema[]>([]);
  const [loadingCities, setLoadingCities] = useState(false);
  const [selectedProvince, setSelectedProvince] = useState<IProvinceSchema | null>(null);
  const [selectedCity, setSelectedCity] = useState<ICitySchema | null>(null);

  const hasExistingAddresses = useMemo(
    () => userAddresses && userAddresses.length > 0,
    [userAddresses],
  );

  const [isAddingNewAddress, setIsAddingNewAddress] = useState(!hasExistingAddresses);
  const [selectedAddressId, setSelectedAddressId] = useState<string | null>(
    hasExistingAddresses ? userAddresses![0].id : null,
  );

  const SHIPPING_COST = 700000; // 70,000 toman

  const {
    register,
    handleSubmit,
    control,
    setValue,
    formState: { errors, isValid },
    trigger,
  } = useForm<ICheckoutForm>({
    mode: 'onChange',
    defaultValues: {
      firstName: '',
      lastName: '',
      mobile: userMobileValue || '',
      addressDetail: '',
      provinceId: null,
      cityId: null,
      postalCode: '',
      notes: '',
    },
  });

  const handleProvinceChange = useCallback(
    async (province: IProvinceSchema | null) => {
      setSelectedProvince(province);
      setSelectedCity(null);
      setCities([]);
      setValue('provinceId', province ? province.id : null, { shouldValidate: true });
      setValue('cityId', null, { shouldValidate: true });

      if (!province) return [];

      setLoadingCities(true);
      try {
        const result = await GetCityByProvinceId(province.id);
        if (result.success && result.cities) {
          setCities(result.cities);
          return result.cities;
        }
        toast({
          title: 'خطا',
          description: result.message || 'خطا در دریافت شهرها',
          variant: 'destructive',
        });
      } catch (error) {
        console.error(error);
        toast({ title: 'خطا', description: 'خطا در دریافت شهرها', variant: 'destructive' });
      } finally {
        setLoadingCities(false);
      }
      return [];
    },
    [setValue],
  );

  const handleAddressSelect = useCallback(
    async (addressId: string) => {
      if (!userAddresses) return;
      const address = userAddresses.find((addr) => addr.id === addressId);

      if (address) {
        setSelectedAddressId(address.id);
        setIsAddingNewAddress(false);

        setValue('postalCode', address.postalCode);
        setValue('addressDetail', address.addresDetail);

        const province = provinces.find((p) => p.id === address.provincesId) || null;
        const loadedCities = await handleProvinceChange(province);

        const city = loadedCities.find((c) => c.id === address.citiesId) || null;
        setSelectedCity(city);
        setValue('cityId', city ? city.id : null);

        trigger(['postalCode', 'addressDetail', 'provinceId', 'cityId']);
      }
    },
    [userAddresses, provinces, setValue, handleProvinceChange, trigger],
  );

  useEffect(() => {
    if (hasExistingAddresses && userAddresses) {
      handleAddressSelect(userAddresses[0].id);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [hasExistingAddresses]);

  useEffect(() => {
    const fetchCartItems = async () => {
      setLoading(true);
      try {
        const result = await GetUserCart();
        if (result?.success && result?.data) {
          const mappedItems: ICartItemDisplay[] = result.data.map((item: any) => ({
            ...item,
            createdAt: item.createdAt ? new Date(item.createdAt) : new Date(),
            updatedAt: item.updatedAt ? new Date(item.updatedAt) : new Date(),
            variant: item.variant as IVariant | null, // یا تبدیل مناسب
          }));
          setCartItems(mappedItems);
        } else {
          toast({
            title: 'خطا',
            description: result.message || 'خطا در دریافت اطلاعات سبد خرید',
            variant: 'destructive',
          });
          if (typeof window !== 'undefined') location.href = '/cart';
        }
      } catch (error) {
        console.error(error);
        toast({
          title: 'خطا',
          description: 'خطا در دریافت اطلاعات سبد خرید',
          variant: 'destructive',
        });
      } finally {
        setLoading(false);
      }
    };
    fetchCartItems();
  }, []);

  const handleAddNewAddressClick = () => {
    setIsAddingNewAddress(true);
    setSelectedAddressId(null);
    setValue('addressDetail', '');
    setValue('provinceId', null);
    setValue('cityId', null);
    setValue('postalCode', '');
    setSelectedProvince(null);
    setSelectedCity(null);
    setCities([]);
  };

  const getItemTotalPrice = (item: ICartItemDisplay): number => {
    if (Array.isArray(item.variant) && item.variant.length > 0) {
      return item.variant.reduce((sum, v) => {
        const price = Number(v.price || 0);
        const qty = v.quantity || 1;
        return sum + price * qty;
      }, 0);
    }
    return item.price * item.quantity;
  };

  const subtotal = useMemo(() => {
    return cartItems.reduce((sum, item) => sum + getItemTotalPrice(item), 0);
  }, [cartItems]);

  const total = useMemo(() => subtotal + SHIPPING_COST, [subtotal]);

  const onSubmit = async (form: ICheckoutForm) => {
    if (cartItems.length === 0) {
      toast({ title: 'خطا', description: 'سبد خرید شما خالی است', variant: 'destructive' });
      return;
    }

    setSubmitting(true);
    let finalAddressId = selectedAddressId;

    try {
      if (isAddingNewAddress) {
        const addressResult = await CreateUserAddress({
          addressName: 'آدرس تحویل', // یا از فرم بگیرید
          owner: `${form.firstName} ${form.lastName}`,
          neighberhood: 'نامشخص', // یا از فرم اضافه کنید
          addressDetail: form.addressDetail,
          postalCode: form.postalCode,
          provinceId: form.provinceId!,
          cityId: form.cityId!,
          latitude: undefined, // یا از نقشه بگیرید
          longitude: undefined,
        });

        if (!addressResult.success || !addressResult.data?.id) {
          toast({
            title: 'خطا',
            description: addressResult.message || 'خطا در ثبت آدرس',
            variant: 'destructive',
          });
          return;
        }
        finalAddressId = addressResult.data.id;
      }

      if (!finalAddressId) {
        toast({ title: 'خطا', description: 'آدرس تحویل انتخاب نشده است.', variant: 'destructive' });
        return;
      }

      const paymentData: IPaymentRequestData = {
        amount: Math.floor(total / 10),
        description: `خرید ${cartItems.length} محصول`,
        customerInfo: {
          ...form,
          city: selectedCity?.label || '',
        },
        cartItems: cartItems.map((item) => ({
          productId: item.productId,
          quantity: item.quantity,
          price: getItemTotalPrice(item),
        })),
        addressId: finalAddressId,
      };

      const result = await CreatePaymentRequest(paymentData);

      if (result.success && result.url) {
        window.location.href = result.url;
      } else {
        toast({
          title: 'خطا در پرداخت',
          description: result.message || 'خطا در ایجاد درخواست پرداخت',
          variant: 'destructive',
        });
      }
    } catch (error) {
      console.error(error);
      toast({ title: 'خطا', description: 'خطا در پردازش پرداخت', variant: 'destructive' });
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-[400px]">
        <Loader2 className="h-8 w-8 animate-spin" />
      </div>
    );
  }

  if (cartItems.length === 0) {
    return (
      <div className="text-center py-12">
        <h2 className="text-xl font-semibold mb-4">سبد خرید شما خالی است</h2>
        <p className="text-gray-600 mb-6">برای ادامه خرید به صفحه محصولات بروید</p>
        <Button asChild>
          <Link href="/products">مشاهده محصولات</Link>
        </Button>
      </div>
    );
  }

  return (
    <div className="flex flex-wrap -mx-4 gap-y-8">
      {/* Left: Delivery Info */}
      <div className="w-full lg:w-3/5 px-4">
        <Card>
          <CardHeader>
            <CardTitle>اطلاعات تحویل</CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="firstName">
                    نام <span className="text-red-500">*</span>
                  </Label>
                  <Input
                    id="firstName"
                    {...register('firstName', { required: 'نام الزامی است' })}
                  />
                  {errors.firstName && (
                    <span className="text-xs text-red-500">{errors.firstName.message}</span>
                  )}
                </div>

                <div>
                  <Label htmlFor="lastName">
                    نام خانوادگی <span className="text-red-500">*</span>
                  </Label>
                  <Input
                    id="lastName"
                    {...register('lastName', { required: 'نام خانوادگی الزامی است' })}
                  />
                  {errors.lastName && (
                    <span className="text-xs text-red-500">{errors.lastName.message}</span>
                  )}
                </div>

                <div>
                  <Label htmlFor="mobile">
                    شماره موبایل <span className="text-red-500">*</span>
                  </Label>
                  <Input
                    id="mobile"
                    {...register('mobile', {
                      required: 'شماره موبایل الزامی است',
                      pattern: { value: /^09\d{9}$/, message: 'شماره موبایل معتبر نیست' },
                    })}
                  />
                  {errors.mobile && (
                    <span className="text-xs text-red-500">{errors.mobile.message}</span>
                  )}
                </div>

                {/* Existing Addresses */}
                {hasExistingAddresses && (
                  <div className="col-span-2">
                    <Label>انتخاب آدرس</Label>
                    <Select onValueChange={handleAddressSelect} value={selectedAddressId || ''}>
                      <SelectTrigger dir="rtl">
                        <SelectValue placeholder="یکی از آدرس‌های خود را انتخاب کنید..." />
                      </SelectTrigger>
                      <SelectContent>
                        {userAddresses?.map((addr) => (
                          <SelectItem key={addr.id} value={addr.id} dir="rtl">
                            {addr.addresDetail} ({addr.postalCode})
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    <Button
                      type="button"
                      variant="link"
                      className="p-0 h-auto mt-3 text-blue-500 !text-xs"
                      onClick={handleAddNewAddressClick}
                    >
                      افزودن آدرس جدید؟
                    </Button>
                  </div>
                )}

                {/* New Address Form */}
                {isAddingNewAddress && (
                  <div className="col-span-2 grid grid-cols-2 gap-4">
                    <AddressFormFields
                      register={register}
                      errors={errors}
                      control={control}
                      provinces={provinces}
                      cities={cities}
                      loadingCities={loadingCities}
                      selectedProvince={selectedProvince}
                      selectedCity={selectedCity}
                      handleProvinceChange={handleProvinceChange}
                    />
                  </div>
                )}

                <div className="col-start-1 col-end-3">
                  <Label htmlFor="notes">توضیحات (اختیاری)</Label>
                  <Textarea
                    id="notes"
                    {...register('notes')}
                    placeholder="توضیحات اضافی برای سفارش..."
                  />
                </div>
              </div>

              <Button type="submit" disabled={submitting || !isValid} className="w-full" size="lg">
                {submitting ? (
                  <>
                    <Loader2 className="me-2 h-4 w-4 animate-spin" />
                    در حال پردازش...
                  </>
                ) : (
                  'پرداخت و تکمیل سفارش'
                )}
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>

      {/* Right: Order Summary */}
      <div className="w-full lg:w-2/5 px-4">
        <Card className="lg:sticky lg:top-8 border-0 rounded-[20px] shadow-xl">
          <CardHeader className="pb-0">
            <CardTitle>خلاصه سفارش</CardTitle>
          </CardHeader>
          <Separator />
          <CardContent className="space-y-4 pt-4">
            <div className="space-y-3 max-h-60 overflow-y-auto">
              {cartItems.map((item) => (
                <div key={item.id} className="flex items-center gap-3 p-3 border rounded-2xl">
                  <div className="relative w-16 h-16 flex-shrink-0">
                    <Image
                      src={item.thumbnail || '/placeholder.svg?height=64&width=64'}
                      alt={item.productName}
                      fill
                      className="object-cover rounded"
                    />
                  </div>

                  <div className="flex-1 min-w-0">
                    <h4 className="font-medium text-sm text-[#081035] truncate">
                      {item.productName}
                    </h4>

                    {Array.isArray(item.variant) && item.variant.length > 0 && (
                      <div className="mt-2 space-y-1">
                        {item.variant.map((v, index) => (
                          <div
                            key={v.id || index}
                            className="flex items-center justify-between bg-gray-50 p-2 rounded-lg border"
                          >
                            <div className="flex flex-col text-xs text-gray-600">
                              {v.options &&
                                Object.entries(v.options).map(([key, value]) => (
                                  <span key={key}>
                                    {key}: <span className="font-medium">{String(value)}</span>
                                  </span>
                                ))}
                              <span className="text-gray-500">
                                تعداد: {toPersianNumbers(v.quantity?.toString() || '1')}
                              </span>
                            </div>

                            <div className="text-left">
                              <p className="font-semibold text-sm text-primary">
                                {toPersianNumbers(
                                  formatRialToToman(Number(v.price) * (v.quantity || 1)),
                                )}{' '}
                                تومان
                              </p>
                              {v.oldPrice && Number(v.oldPrice) > Number(v.price) && (
                                <p className="text-xs text-gray-500 line-through">
                                  {toPersianNumbers(
                                    formatRialToToman(Number(v.oldPrice) * (v.quantity || 1)),
                                  )}{' '}
                                  تومان
                                </p>
                              )}
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>

            <div className="space-y-2 pt-2 border-t text-neutral-500">
              <div className="flex justify-between">
                <span>جمع محصولات:</span>
                <span>{toPersianNumbers(formatRialToToman(subtotal))} تومان</span>
              </div>
              <div className="flex justify-between">
                <span>هزینه ارسال:</span>
                <span>{toPersianNumbers(formatRialToToman(SHIPPING_COST))} تومان</span>
              </div>
              <Separator />
              <div className="flex justify-between font-bold text-base text-neutral-800">
                <span>مجموع کل:</span>
                <span>{toPersianNumbers(formatRialToToman(total))} تومان</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

export default CheckoutContent;
