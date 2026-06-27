'use server';

import db from '@/lib/db';

export async function GetAllBrands() {
  try {
    const brands = await db.brand.findMany({
      where: { isPublished: true },
    });

    if (!brands.length)
      return {
        success: false,
        message: 'برندی یافت نشد!',
      };

    const sanitizedBrands = brands.map(({ content, ...brand }) => brand);

    return {
      success: true,
      data: sanitizedBrands,
    };
  } catch (error: unknown) {
    console.error(error);
  }
}
