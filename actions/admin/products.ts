'use server';

import db from '@/lib/db';
import { AuthCheckerByRole } from '../auth';
import type { IDefaultProduct } from '@/interfaces/IProduct';
import { Prisma } from '@/prisma/generated/client';

export async function AdminDeleteProduct(id: string) {
  try {
    await AuthCheckerByRole('ADMIN');

    const deleteArticle = await db.product.delete({
      where: { id },
    });

    if (!deleteArticle)
      return {
        success: false,
        message: 'خطا در حذف محصول!',
      };

    return {
      success: true,
      message: 'محصول با موفقیت پاک شد!',
    };
  } catch (error: unknown) {
    console.log(error);
  }
}

// Helper function to sanitize JSON fields
function sanitizeJsonFields(
  data: IDefaultProduct,
  isUpdate = false,
): { productData: Partial<IDefaultProduct>; attributes: IDefaultProduct['attributes'] | null } {
  const sanitized: Partial<IDefaultProduct> = { ...data };

  // JSON fields
  const jsonFields: (keyof IDefaultProduct)[] = ['technicalInfo', 'variants'];

  jsonFields.forEach((field) => {
    if (field in sanitized) {
      if (sanitized[field] === null) {
        sanitized[field] = Prisma.JsonNull as never; // Type assertion for JsonNull
      } else if (sanitized[field] === undefined && isUpdate) {
        delete sanitized[field];
      }
    }
  });

  // جدا کردن attributes
  const attributes = sanitized.attributes || null;
  if ('attributes' in sanitized) {
    delete sanitized.attributes;
  }

  return {
    productData: sanitized,
    attributes,
  };
}

export async function AdminAddProduct(data: IDefaultProduct) {
  try {
    await AuthCheckerByRole('ADMIN');

    const { productData, attributes } = sanitizeJsonFields(data);

    const createProduct = await db.product.create({
      data: productData as Prisma.ProductCreateInput,
    });

    if (!createProduct)
      return {
        success: false,
        message: 'خطا در افزودن محصول!',
      };

    // ذخیره attributes اگر وجود داشته باشه
    if (attributes && Array.isArray(attributes) && attributes.length > 0) {
      const attributesToCreate: Array<{
        name: string;
        value: string;
        image: string | null;
        color: string | null;
        productId: string;
      }> = [];

      attributes.forEach((attr) => {
        if (attr.name && attr.values && Array.isArray(attr.values)) {
          attr.values.forEach(
            (valueObj: { value: string; image?: string | null; color?: string | null }) => {
              if (valueObj.value && valueObj.value.trim()) {
                attributesToCreate.push({
                  name: attr.name,
                  value: valueObj.value.trim(),
                  image: valueObj.image || null,
                  color: valueObj.color || null,
                  productId: createProduct.id,
                });
              }
            },
          );
        }
      });

      if (attributesToCreate.length > 0) {
        await db.productAttribute.createMany({
          data: attributesToCreate,
          skipDuplicates: true,
        });
      }
    }

    return {
      success: true,
      message: 'محصول با موفقیت اضافه شد!',
      data: createProduct,
    };
  } catch (error: unknown) {
    console.error('Error adding product:', error);
    return {
      success: false,
      message: 'خطایی در افزودن محصول رخ داد!',
    };
  }
}

export async function AdminEditProduct({ id, data }: { id: string; data: IDefaultProduct }) {
  try {
    await AuthCheckerByRole('ADMIN');

    const { productData, attributes } = sanitizeJsonFields(data, true);

    // اول حذف attributes قبلی
    await db.productAttribute.deleteMany({
      where: { productId: id },
    });

    const updateProduct = await db.product.update({
      where: { id },
      data: productData as Prisma.ProductUpdateInput,
    });

    // ذخیره attributes جدید
    if (attributes && Array.isArray(attributes) && attributes.length > 0) {
      const attributesToCreate: Array<{
        name: string;
        value: string;
        image: string | null;
        productId: string;
        color: string | null;
      }> = [];

      attributes.forEach((attr) => {
        if (attr.name && attr.values && Array.isArray(attr.values)) {
          attr.values.forEach(
            (valueObj: { value: string; image?: string | null; color?: string | null }) => {
              if (valueObj.value && valueObj.value.trim()) {
                attributesToCreate.push({
                  name: attr.name,
                  value: valueObj.value.trim(),
                  image: valueObj.image || null,
                  color: valueObj.color || null,
                  productId: id,
                });
              }
            },
          );
        }
      });

      if (attributesToCreate.length > 0) {
        await db.productAttribute.createMany({
          data: attributesToCreate,
          skipDuplicates: true,
        });
      }
    }

    if (!updateProduct)
      return {
        success: false,
        message: 'خطا در ویرایش محصول!',
      };

    return {
      success: true,
      message: 'محصول با موفقیت ویرایش شد!',
    };
  } catch (error: unknown) {
    console.error('Error updating product:', error);
    return {
      success: false,
      message: 'خطایی در ویرایش محصول رخ داد!',
    };
  }
}

export async function AdminGetProducts() {
  try {
    const products = await db.product.findMany({
      orderBy: {
        updatedAt: 'desc',
      },
      include: {
        _count: {
          select: {
            comments: true,
          },
        },
        category: {
          select: {
            id: true,
            title: true,
            slug: true,
            thumbnail: true,
          },
        },
        brand: {
          select: {
            id: true,
            title: true,
            slug: true,
          },
        },
        productAttributes: true,
      },
    });

    if (!products.length) {
      return {
        success: false,
        message: 'محصولی یافت نشد!',
      };
    }

    const sanitizedProducts = products.map(({ content, ...product }) => product);

    return {
      success: true,
      data: sanitizedProducts,
    };
  } catch (error: unknown) {
    console.error(error);
    return {
      success: false,
      message: 'خطایی رخ داد!',
    };
  }
}

export async function UpdateProductAvailability(id: string, availability: boolean) {
  try {
    await AuthCheckerByRole('ADMIN');

    const updateAvailability = await db.product.update({
      where: { id },
      data: {
        isAvailable: availability,
      },
    });

    if (!updateAvailability) {
      return {
        success: false,
        message: 'خطایی در آپدیت محصول رخ داد!',
      };
    }

    return {
      success: true,
      message: `وضعیت موجودی ${updateAvailability.title} تغییر کرد`,
    };
  } catch (error: unknown) {
    console.log(error);
    return {
      success: false,
      message: 'خطایی در دریافت محصولات پیش آمده',
    };
  }
}

export async function UpdateProductDailyOffer(id: string, availability: boolean) {
  try {
    await AuthCheckerByRole('ADMIN');

    const updateDailyOffer = await db.product.update({
      where: { id },
      data: {
        isDailyOffer: availability,
      },
    });

    if (!updateDailyOffer) {
      return {
        success: false,
        message: 'خطایی در آپدیت تخفیف روز محصول رخ داد!',
      };
    }

    return {
      success: true,
      message: `تخفیف روزانه ${updateDailyOffer.title} آپدیت شد!`,
    };
  } catch (error: unknown) {
    console.log(error);
    return {
      success: false,
      message: 'خطایی در دریافت محصولات پیش آمده',
    };
  }
}
