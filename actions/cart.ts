'use server';

import { Prisma } from '@/prisma/generated/client';
import type { IUserCart } from '@/interfaces/ICart';
import type { IVariant } from '@/utils/VarientHelper';
import db from '@/lib/db';
import { AuthCheckerByRole } from './auth';

/**
 * Helper function: Convert IVariant to plain JSON object for Prisma
 */
function variantToJson(
  variant: IVariant | null | undefined,
): Prisma.InputJsonValue | typeof Prisma.JsonNull | undefined {
  if (!variant) {
    return undefined; // ✅ بدون define کردن field
  }

  // ✅ Convert IVariant to plain object that Prisma can accept
  return {
    id: variant.id,
    options: variant.options,
    price: variant.price,
    oldPrice: variant.oldPrice,
    stock: variant.stock,
    image: variant.image,
    colors: variant.colors,
  };
}

export async function GetUserCart() {
  try {
    const auth = await AuthCheckerByRole('USER');

    if (!auth.decodedJWT?.userId) {
      return {
        success: false,
        message: 'خطا در دریافت اطلاعات سبد خرید!',
      };
    }

    const getCart = await db.user.findUnique({
      where: { id: auth.decodedJWT.userId },
      include: {
        cart: {
          select: {
            id: true,
            productId: true,
            quantity: true,
            price: true,
            productName: true,
            thumbnail: true,
            oldPrice: true,
            variant: true,
          },
        },
      },
    });

    if (!getCart) {
      return {
        success: false,
        message: 'خطا در دریافت اطلاعات سبد خرید!',
      };
    }

    return {
      success: true,
      message: 'اطلاعات سبد خرید با موفقیت دریافت شد!',
      data: getCart.cart || [],
    };
  } catch (error) {
    console.error('[GetUserCart]', error);
    return {
      success: false,
      message: 'خطا در دریافت اطلاعات سبد خرید!',
    };
  }
}

export async function mergeCartItems(cartItems: IUserCart[]) {
  const map = new Map<string, any>();

  for (const item of cartItems) {
    if (!map.has(item.productId)) {
      map.set(item.productId, {
        ...item,
        quantity: item.quantity ?? 1,
        variant: item.variant ? [{ ...item.variant, quantity: item.quantity ?? 1 }] : [],
      });
    } else {
      const existing = map.get(item.productId);

      existing.quantity += item.quantity ?? 1;

      if (item.variant) {
        existing.variant.push({
          ...item.variant,
          quantity: item.quantity ?? 1,
        });
      }

      map.set(item.productId, existing);
    }
  }

  return Array.from(map.values());
}

export async function SaveCartToDatabase(cartItems: IUserCart[]) {
  try {
    const auth = await AuthCheckerByRole('USER');

    if (!auth.decodedJWT?.userId) {
      return { success: false, message: 'کاربر احراز هویت نشده است!' };
    }

    const userId = auth.decodedJWT.userId;

    const merged = await mergeCartItems(cartItems);

    await db.$transaction(async (tx) => {
      await tx.cart.deleteMany({ where: { userId } });

      if (merged.length > 0) {
        await Promise.all(
          merged.map((item) =>
            tx.cart.create({
              data: {
                userId,
                productId: item.productId,
                quantity: item.quantity,
                price: item.price ?? 0,
                productName: item.productName ?? '',
                thumbnail: item.thumbnail ?? '/placeholder.svg',
                oldPrice: item.oldPrice ?? null,
                variant: item.variant ?? [],
              },
            }),
          ),
        );
      }
    });

    return { success: true, message: 'سبد خرید ذخیره شد.' };
  } catch (error) {
    console.error('[SaveCartToDatabase]', error);
    return { success: false, message: 'خطا در ذخیره سبد خرید!' };
  }
}

export async function AddToCartAction({ data }: { data: IUserCart }) {
  try {
    const auth = await AuthCheckerByRole('USER');

    if (!auth.decodedJWT?.userId) {
      return { success: false, message: 'کاربر احراز هویت نشده است!' };
    }

    const cartData = {
      userId: auth.decodedJWT.userId,
      productId: data.productId,
      quantity: data.quantity ?? 1,
      price: data.price ?? 0,
      productName: data.productName ?? '',
      thumbnail: data.thumbnail ?? '/placeholder.svg',
      oldPrice: data.oldPrice ?? null,
    } as any;

    // ✅ فقط اگر variant وجود داشت، اضافه کن
    const variantJson = variantToJson(data.variant);
    if (variantJson !== undefined) {
      cartData.variant = variantJson;
    }

    const createCart = await db.cart.upsert({
      where: { id: data.id ?? data.productId },
      update: {
        quantity: data.quantity ?? 1,
        price: data.price ?? 0,
        // ✅ استفاده از helper function برای variant
        ...(variantToJson(data.variant) !== undefined && {
          variant: variantToJson(data.variant),
        }),
      },
      create: cartData,
    });

    return {
      success: true,
      message: 'محصول به سبد خرید اضافه شد!',
      data: createCart,
    };
  } catch (error) {
    console.error('[AddToCartAction]', error);
    return { success: false, message: 'خطا در افزودن به سبد خرید!' };
  }
}

export async function UpdateCartAction(productId: string, data: Partial<IUserCart>) {
  try {
    const updateData: Record<string, any> = {};

    if (data.quantity !== undefined) updateData.quantity = data.quantity;
    if (data.price !== undefined) updateData.price = data.price;
    if (data.productName !== undefined) updateData.productName = data.productName;
    if (data.thumbnail !== undefined) updateData.thumbnail = data.thumbnail;
    if (data.oldPrice !== undefined) updateData.oldPrice = data.oldPrice ?? null;
    if (data.variant !== undefined) {
      // ✅ فقط اگر variant وجود داشت، اضافه کن
      const variantJson = variantToJson(data.variant);
      if (variantJson !== undefined) {
        updateData.variant = variantJson;
      }
    }

    const updateCart = await db.cart.update({
      where: { id: productId },
      data: updateData,
    });

    return {
      success: true,
      message: 'سبد خرید بروز شد!',
      data: updateCart,
    };
  } catch (error) {
    console.error('[UpdateCartAction]', error);
    return { success: false, message: 'خطا در بروزرسانی سبد خرید!' };
  }
}

export async function RemoveFromCartAction(productId: string) {
  try {
    await db.cart.delete({ where: { id: productId } });

    return { success: true, message: 'محصول از سبد خرید حذف شد!' };
  } catch (error) {
    console.error('[RemoveFromCartAction]', error);
    return { success: false, message: 'خطا در حذف از سبد خرید!' };
  }
}

export async function ClearUserCart() {
  try {
    const auth = await AuthCheckerByRole('USER');

    if (!auth.decodedJWT?.userId) {
      return { success: false, message: 'کاربر احراز هویت نشده است!' };
    }

    await db.cart.deleteMany({ where: { userId: auth.decodedJWT.userId } });

    return { success: true, message: 'سبد خرید پاک شد!' };
  } catch (error) {
    console.error('[ClearUserCart]', error);
    return { success: false, message: 'خطا در پاک کردن سبد خرید!' };
  }
}
