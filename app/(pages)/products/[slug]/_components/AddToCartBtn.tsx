// @/components/product/AddToCartBtn.tsx

'use client';

import { ShoppingCart } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useCartStore } from '@/store/cart';
import { toast } from '@/hooks/use-toast';
import type { IVariant } from '@/utils/VarientHelper';
import type { IUserCart } from '@/interfaces/ICart';
import { JSX } from 'react';

interface AddToCartBtnProps {
  productId: string;
  currentPrice: number;
  oldPrice?: number | null;
  productName: string;
  thumbnail?: string;
  selectedVariant?: IVariant | null;
  hasVariants?: boolean;
  quantity?: number;
}

/**
 * Generate a unique identifier that includes variant information
 */
function generateCartItemId(productId: string, variant?: IVariant | null): string {
  if (!variant) {
    return productId;
  }

  try {
    // Create a sorted string representation of the variant for consistent comparison
    const variantString = JSON.stringify(variant, Object.keys(variant).sort());
    const hash = btoa(variantString).slice(0, 12); // Create a short hash
    return `${productId}-${hash}`;
  } catch (error) {
    console.error('Error generating cart item ID:', error);
    return productId;
  }
}

export default function AddToCartBtn({
  productId,
  currentPrice,
  oldPrice,
  productName,
  thumbnail = '/placeholder.svg',
  selectedVariant,
  hasVariants = false,
  quantity = 1,
}: AddToCartBtnProps): JSX.Element {
  const { addToCart } = useCartStore();

  const handleAddToCart = async (): Promise<void> => {
    // Validation: if product has variants, one must be selected
    if (hasVariants && !selectedVariant) {
      toast({
        variant: 'destructive',
        title: 'خطا',
        description: 'لطفاً یک گزینه برای هر ویژگی انتخاب کنید',
      });
      return;
    }

    // Validation: check stock
    if (selectedVariant && selectedVariant.stock <= 0) {
      toast({
        variant: 'destructive',
        title: 'خطا',
        description: 'این محصول موجود نیست',
      });
      return;
    }

    // Calculate final price
    const finalPrice = selectedVariant
      ? typeof selectedVariant.price === 'string'
        ? parseFloat(selectedVariant.price)
        : selectedVariant.price
      : currentPrice;

    // Calculate final old price - must be number | null
    const finalOldPrice = selectedVariant?.oldPrice
      ? typeof selectedVariant.oldPrice === 'string'
        ? parseFloat(selectedVariant.oldPrice)
        : selectedVariant.oldPrice
      : (oldPrice ?? null);

    try {
      // Generate ID that includes variant hash for proper differentiation
      const cartItemId = generateCartItemId(productId, selectedVariant);

      // Build cart item
      const cartItem: IUserCart = {
        id: cartItemId,
        productId,
        productName,
        thumbnail,
        quantity,
        price: finalPrice,
        oldPrice: finalOldPrice,
        ...(selectedVariant && { variant: selectedVariant }),
      };

      addToCart(cartItem);

      toast({
        variant: 'default',
        title: 'موفقیت',
        description: `${productName} به سبد خرید اضافه شد`,
      });
    } catch (error) {
      console.error('Error adding to cart:', error);
      toast({
        variant: 'destructive',
        title: 'خطا',
        description: 'خطا در اضافه کردن به سبد خرید',
      });
    }
  };

  return (
    <Button
      onClick={handleAddToCart}
      className="w-full bg-primary hover:bg-primary/90 rounded-full"
      size="lg"
      disabled={hasVariants && !selectedVariant}
    >
      <ShoppingCart className="w-5 h-5 ml-2" />
      اضافه کردن به سبد خرید
    </Button>
  );
}
