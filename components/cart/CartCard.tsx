// @/components/cart/CartCard.tsx

'use client';

import { Trash2, Plus, Minus } from 'lucide-react';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useCartStore } from '@/store/cart';
import { toPersianNumbers } from '@/utils/toPersianNumbers';
import { formatRialToToman } from '@/utils/formatRialToToman';
import type { IUserCart } from '@/interfaces/ICart';
import { JSX } from 'react';

interface CartCardProps extends IUserCart {
  thumbnail: string;
  productName: string;
}

export default function CartCard({
  id,
  productName,
  thumbnail,
  quantity,
  price,
  oldPrice,
  variant,
}: CartCardProps): JSX.Element {
  const { updateQuantity, removeFromCart } = useCartStore();
  console.log(variant);

  const handleQuantityChange = (newQuantity: number) => {
    if (newQuantity > 0) {
      updateQuantity(id, newQuantity);
    }
  };

  const totalPrice = price * quantity;
  const totalOldPrice = oldPrice ? oldPrice * quantity : null;
  const discountPercentage =
    totalOldPrice && totalOldPrice > totalPrice
      ? Math.round(((totalOldPrice - totalPrice) / totalOldPrice) * 100)
      : 0;

  return (
    <div className="flex flex-col sm:flex-row items-start gap-4 p-4 border rounded-lg bg-white hover:shadow-md transition-shadow">
      {/* Product Image */}
      <div className="relative w-full sm:w-24 sm:h-24 flex-shrink-0">
        <Image
          src={thumbnail || '/placeholder.svg'}
          alt={productName}
          width={96}
          height={96}
          className="object-cover rounded-lg w-full h-auto sm:h-24"
        />
        {discountPercentage > 0 && (
          <div className="absolute top-2 right-2 bg-red-500 text-white text-xs font-bold px-2 py-1 rounded">
            {discountPercentage}%
          </div>
        )}
      </div>

      {/* Product Info */}
      <div className="flex-1 min-w-0 w-full">
        {/* Product Name */}
        <h3 className="font-semibold text-base mb-2 text-gray-900 line-clamp-2">{productName}</h3>

        {/* Variant Info */}
        {variant && (
          <div className="mb-3 space-y-2">
            {/* Variant Display Box */}
            <div className="bg-gray-50 rounded-lg p-2.5 border border-gray-200">
              <div className="space-y-1.5">
                {Object.entries(variant.options).map(([key, value]) => {
                  const isColorAttribute =
                    key.toLowerCase() === 'رنگ' || key.toLowerCase() === 'color';
                  const colorCode =
                    isColorAttribute && variant.colors ? variant.colors[value] : null;

                  return (
                    <div key={`${key}-${value}`} className="flex items-center gap-2.5 text-sm">
                      {/* Color Swatch */}
                      {isColorAttribute && colorCode && (
                        <div
                          className="w-5 h-5 rounded-full border-2 border-gray-300 flex-shrink-0 shadow-sm"
                          style={{ backgroundColor: colorCode }}
                          title={`${key}: ${value}`}
                          role="img"
                          aria-label={`${key}: ${value}`}
                        />
                      )}

                      {/* Attribute Text */}
                      <div className="flex-1">
                        <span className="text-gray-700">
                          <span className="font-semibold text-gray-800">{key}:</span>{' '}
                          <span className="text-gray-600">{value}</span>
                        </span>
                      </div>
                    </div>
                  );
                })}

                {/* Price Difference for Variant */}
                {typeof variant.price === 'number' && variant.price > 0 && (
                  <div className="border-t border-gray-200 pt-1.5 mt-1.5">
                    <p className="text-xs text-green-600 font-medium">قیمت برای این ویژگی</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {/* Price and Quantity Controls */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3 mt-4 pt-3 border-t border-gray-100">
          {/* Quantity Control */}
          <div className="flex items-center gap-1 border border-gray-300 rounded-lg bg-gray-50">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => handleQuantityChange(quantity - 1)}
              className="h-8 w-8 p-0 hover:bg-gray-100"
              disabled={quantity <= 1}
              aria-label="کاهش تعداد"
            >
              <Minus className="w-4 h-4" />
            </Button>
            <Input
              type="number"
              value={quantity}
              onChange={(e) => {
                const val = parseInt(e.target.value);
                if (!isNaN(val) && val > 0) {
                  handleQuantityChange(val);
                }
              }}
              className="w-12 h-8 text-center border-0 p-0 bg-transparent font-medium"
              min="1"
              aria-label="تعداد محصول"
            />
            <Button
              variant="ghost"
              size="sm"
              onClick={() => handleQuantityChange(quantity + 1)}
              className="h-8 w-8 p-0 hover:bg-gray-100"
              aria-label="افزایش تعداد"
            >
              <Plus className="w-4 h-4" />
            </Button>
          </div>

          {/* Price Display */}
          <div className="flex-1 text-right sm:text-left">
            <div className="flex gap-1">
              <p className="font-bold text-lg text-primary">
                {toPersianNumbers(formatRialToToman(totalPrice))}
                <span className="text-sm ms-1 text-gray-600">تومان</span>
              </p>
              {totalOldPrice && totalOldPrice > totalPrice && (
                <div className="flex items-center gap-2 text-xs">
                  <p className="text-gray-500 line-through">
                    {toPersianNumbers(formatRialToToman(totalOldPrice))} تومان
                  </p>
                </div>
              )}
            </div>
          </div>

          {/* Remove Button */}
          <Button
            variant="ghost"
            size="sm"
            onClick={() => removeFromCart(id)}
            className="text-red-500 hover:text-red-700 hover:bg-red-50 self-end sm:self-auto"
            aria-label="حذف محصول"
          >
            <Trash2 className="w-4 h-4" />
          </Button>
        </div>
      </div>
    </div>
  );
}
