// @/components/admin/orders/ShowOrderDetails.tsx

'use client';

import Image from 'next/image';
import { Card, CardContent } from '@/components/ui/card';
import type { TOrderWithDetails } from '@/interfaces/IOrder';
import GetStatusColor from '../../_components/GetStatusColor';
import { toPersianNumbers } from '@/utils/toPersianNumbers';
import { ChangeOrderStatusBtn } from '@/components/admin/orders/ChangeOrderStatusBtn';
import { isValidVariant, parseVariant } from '@/utils/VarientHelper';
import type { IVariant } from '@/utils/VarientHelper';
import { JSX } from 'react';

interface IProps {
  order: TOrderWithDetails;
  totalOrders: number;
}

/**
 * Component to render variant information
 */
function VariantInfo({ variant }: { variant: IVariant }): JSX.Element {
  if (!variant || !variant.options || Object.keys(variant.options).length === 0) {
    return <p className="text-gray-500">هیچ ویژگی ثبت نشده</p>;
  }

  const priceNum = typeof variant.price === 'string' ? parseFloat(variant.price) : variant.price;
  const oldPriceNum = variant.oldPrice
    ? typeof variant.oldPrice === 'string'
      ? parseFloat(variant.oldPrice)
      : variant.oldPrice
    : null;

  return (
    <div className="border-t pt-2 mt-2">
      <p className="font-medium text-sm mb-3 text-gray-700">ویژگی‌های محصول:</p>
      <div className="space-y-2 bg-blue-50 p-3 rounded-lg">
        {/* Display Options */}
        {variant.options && Object.entries(variant.options).length > 0 && (
          <div className="space-y-1.5">
            {Object.entries(variant.options).map(([key, value]) => {
              const isColorAttribute = key.toLowerCase() === 'رنگ' || key.toLowerCase() === 'color';
              const colorCode = isColorAttribute && variant.colors ? variant.colors[value] : null;

              return (
                <div
                  key={`option-${key}`}
                  className="flex items-center gap-3 text-sm bg-white p-3 rounded border border-blue-200"
                >
                  {/* Color indicator for color attributes */}
                  {isColorAttribute && colorCode && (
                    <div
                      className="w-7 h-7 rounded-full border-2 border-gray-400 flex-shrink-0 shadow-sm"
                      style={{ backgroundColor: colorCode }}
                      title={String(value)}
                      role="img"
                      aria-label={`رنگ: ${value}`}
                    />
                  )}

                  <div className="flex-1">
                    <span className="text-gray-700">
                      <span className="font-semibold text-blue-700">{key}:</span> {String(value)}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* Display variant image if exists */}
        {variant.image && (
          <div className="flex items-center gap-3 mt-3 bg-white p-3 rounded border border-blue-200">
            <Image
              src={variant.image}
              alt="تصویر ویژگی"
              width={50}
              height={50}
              className="rounded border border-gray-300 object-cover"
            />
            <span className="text-xs text-gray-600">تصویر ویژگی</span>
          </div>
        )}

        {/* Display price surcharge if exists */}
        {!isNaN(priceNum) && priceNum > 0 && (
          <div className="border-t border-blue-200 pt-2 mt-2 bg-white p-2 rounded">
            <p className="text-sm text-green-700 font-semibold">
              + هزینه اضافی: {priceNum.toLocaleString()} ریال
            </p>
          </div>
        )}

        {/* Display old price if exists */}
        {oldPriceNum && !isNaN(oldPriceNum) && oldPriceNum > 0 && (
          <div className="border-t border-blue-200 pt-2 mt-2 bg-white p-2 rounded">
            <p className="text-sm text-gray-600 line-through">
              قیمت قدیم: {oldPriceNum.toLocaleString()} ریال
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

/**
 * Main component to display order details
 */
export default function ShowOrderDetails({ order, totalOrders }: IProps): JSX.Element {
  return (
    <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
      {/* Order Status Card */}
      <Card>
        <CardContent className="pt-6 space-y-3">
          <h2 className="text-lg font-bold">اطلاعات سفارش</h2>
          <p>
            کد پیگیری: <span className="font-medium">{order.followUpCode}</span>
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <p>
              وضعیت سفارش:&nbsp;
              <GetStatusColor orderStatus={order.orderStatus} />
            </p>
            <p>
              هزینه ارسال:{' '}
              <span className="font-medium">{order.shipPrice?.toLocaleString() || '0'} ریال</span>
            </p>
            <p>
              تخفیف:{' '}
              <span className="font-medium">
                {order.discountPrice?.toLocaleString() || '0'} ریال
              </span>
            </p>
            <p className="font-bold">
              مبلغ نهایی:{' '}
              <span className="text-primary">{order.grandTotal.toLocaleString()} ریال</span>
            </p>
          </div>
          <p>
            توضیحات: <span className="text-gray-600">{order.notes || 'ثبت نشده'}</span>
          </p>
          <p>
            تاریخ ثبت:{' '}
            <span className="font-medium">{new Date(order.createdAt).toLocaleString('fa-IR')}</span>
          </p>
        </CardContent>
      </Card>

      {/* Customer Info Card */}
      <Card>
        <CardContent className="pt-6 space-y-3">
          <h2 className="text-lg font-bold">اطلاعات خریدار</h2>
          <p>
            نام: <span className="font-medium">{order.user?.firstName || 'نام‌شخص'}</span>
          </p>
          <p>
            نام خانوادگی: <span className="font-medium">{order.user?.lastName || 'نام‌شخص'}</span>
          </p>
          <p>
            موبایل: <span className="font-medium">{order.user?.mobile || 'نام‌شخص'}</span>
          </p>
          <p>
            تعداد سفارش‌های قبلی:{' '}
            <span className="font-medium">
              {toPersianNumbers(totalOrders?.toString() || '0')} عدد
            </span>
          </p>
          <hr />
          <ChangeOrderStatusBtn
            orderId={order.id}
            username={`${order.user?.firstName || ''} ${order.user?.lastName || ''}`}
          />
        </CardContent>
      </Card>

      {/* Shipping Address Card */}
      <Card className="md:col-span-2">
        <CardContent className="pt-6 space-y-3">
          <h2 className="text-lg font-bold">آدرس ارسال</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            <p>
              <span className="font-medium">نام آدرس:</span>{' '}
              {order.address?.addressName || 'نام‌شخص'}
            </p>
            <p>
              <span className="font-medium">گیرنده:</span> {order.address?.owner || 'نام‌شخص'}
            </p>
            <p>
              <span className="font-medium">کد پستی:</span> {order.address?.postalCode || 'نام‌شخص'}
            </p>
            <p>
              <span className="font-medium">استان:</span>{' '}
              {order.address?.provinces?.value || 'نام‌شخص'}
            </p>
            <p>
              <span className="font-medium">شهر:</span> {order.address?.cities?.value || 'نام‌شخص'}
            </p>
          </div>
          <p>
            <span className="font-medium">آدرس کامل:</span>{' '}
            {order.address?.addresDetail || 'نام‌شخص'}
          </p>
        </CardContent>
      </Card>

      {/* Order Items Card */}
      <Card className="md:col-span-2">
        <CardContent className="pt-6">
          <h2 className="text-lg font-bold mb-4">محصولات سفارش</h2>
          <div className="grid grid-cols-1 gap-4">
            {order.items && order.items.length > 0 ? (
              order.items.map((item) => {
                // Parse variant from Prisma JSON field
                const variant = parseVariant(item.variant);
                const isValidVar = variant && isValidVariant(variant);

                return (
                  <div
                    key={item.id}
                    className="flex flex-col lg:flex-row items-start gap-4 border rounded-lg p-4 bg-gray-50 hover:bg-gray-100 transition"
                  >
                    {/* Product Image */}
                    <Image
                      src={item.product.thumbnail || '/images/placeholder.png'}
                      alt={item.product.title}
                      width={120}
                      height={120}
                      className="rounded-md object-cover flex-shrink-0"
                    />

                    {/* Product Info */}
                    <div className="flex-1 space-y-2 w-full">
                      {/* Product Title */}
                      <p className="font-bold text-base">{item.product.title}</p>

                      {/* Price and Quantity Info */}
                      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 text-sm">
                        <p>
                          <span className="font-medium">قیمت واحد:</span>{' '}
                          {item.price.toLocaleString()} ریال
                        </p>
                        <p>
                          <span className="font-medium">تعداد:</span>{' '}
                          {toPersianNumbers(item.quantity.toString())}
                        </p>
                        <p>
                          <span className="font-medium">جمع:</span>{' '}
                          {(item.price * item.quantity).toLocaleString()} ریال
                        </p>
                      </div>

                      {/* Variant Info */}
                      {isValidVar ? (
                        <VariantInfo variant={variant} />
                      ) : item.variant ? (
                        <div className="text-xs text-amber-600 italic bg-amber-50 p-2 rounded border border-amber-200">
                          اطلاعات ویژگی نامعتبر یا ناقص است
                        </div>
                      ) : (
                        <p className="text-xs text-gray-500 italic">بدون ویژگی</p>
                      )}
                    </div>
                  </div>
                );
              })
            ) : (
              <p className="text-gray-500">هیچ محصولی در این سفارش ثبت نشده</p>
            )}
          </div>
        </CardContent>
      </Card>
    </section>
  );
}
