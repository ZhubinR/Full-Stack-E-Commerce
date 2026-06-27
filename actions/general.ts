'use server';

import db from '@/lib/db';
import { revalidatePath, revalidateTag } from 'next/cache';

export async function RevalidateByTag(tag: string) {
  revalidateTag(tag, 'max');
}

export async function RevalidateByPath(path: string) {
  revalidatePath(path);
}

export async function GetSiteMapData() {
  try {
    const [articles, products, categories] = await Promise.all([
      await db.articles.findMany({
        where: { isPublished: true },
        select: {
          slug: true,
          updatedAt: true,
        },
      }),
      // GetAllBrands(),
      await db.product.findMany({
        where: { isPublished: true },
        select: {
          slug: true,
          updatedAt: true,
        },
      }),
      await db.category.findMany({
        where: { isPublished: true },
        select: {
          slug: true,
          updatedAt: true,
        },
      }),
    ]);

    const articleData =
      articles?.map((item) => ({
        url: `${process.env.NEXT_PUBLIC_URL}/articles/${item.slug}`,
        lastModified: item.updatedAt,
        changeFrequency: 'monthly',
        priority: 0.7,
      })) ?? [];

    // const brandData =
    //   brands?.data?.map((item) => ({
    //     url: `${process.env.NEXT_PUBLIC_URL}/brands/${item.slug}`,
    //     lastModified: item.updatedAt,
    //     changeFrequency: 'monthly',
    //     priority: 0.8,
    //   })) ?? [];

    const productData =
      products?.map((item) => ({
        url: `${process.env.NEXT_PUBLIC_URL}/products/${item.slug}`,
        lastModified: item.updatedAt,
        changeFrequency: 'monthly',
        priority: 0.9,
      })) ?? [];

    const categoryData =
      categories?.map((item) => ({
        url: `${process.env.NEXT_PUBLIC_URL}/categories/${item.slug}`,
        lastModified: item.updatedAt,
        changeFrequency: 'monthly',
        priority: 0.9,
      })) ?? [];

    // const mergedData = [...articleData, ...brandData, ...productData, ...categoryData];
    const mergedData = [...articleData, ...productData, ...categoryData];

    return {
      success: true,
      data: mergedData,
    };
  } catch (error) {
    console.log(error);
    return {
      success: false,
      message: 'خطا در دریافت اطلاعات!',
    };
  }
}

export async function GetProvinces() {
  try {
    const provinces = await db.province.findMany();

    return {
      success: true,
      provinces: provinces || [],
    };
  } catch (error: unknown) {
    console.log(error);
    return {
      success: false,
      message: 'خطا در دریافت اطلاعات استان‌ها و شهر‌ها!',
    };
  }
}

export async function GetCityByProvinceId(province_id: number) {
  try {
    const cities = await db.city.findMany({
      where: { province_id },
    });

    return {
      success: true,
      cities: cities,
    };
  } catch (error: unknown) {
    console.log(error);
    return {
      success: false,
      message: 'خطا در دریافت اطلاعات استان‌ها و شهر‌ها!',
    };
  }
}
