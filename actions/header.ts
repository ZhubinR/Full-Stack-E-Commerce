'use server';

import { IProduct } from '@/interfaces/IProduct';
import db from '@/lib/db';
export type IHomeProduct = Omit<IProduct, 'brand' | 'productAttributes'>;

export async function GetHeaderCategories() {
  try {
    const categories = await db.category.findMany({
      where: { parentCategoryId: null, isPublished: true },
      select: {
        id: true,
        title: true,
        slug: true,
        childCategories: {
          where: { isPublished: true },
          select: {
            id: true,
            title: true,
            slug: true,
            childCategories: {
              where: { isPublished: true },
              select: {
                id: true,
                title: true,
                slug: true,
              },
            },
          },
        },
      },
    });

    return {
      success: true,
      data: categories,
    };
  } catch (error: unknown) {
    console.log(error);
  }
}

export async function GetAllPagesForSearch() {
  try {
    const categories =
      (await db.category.findMany({
        where: { parentCategoryId: null, isPublished: true },
        select: {
          id: true,
          title: true,
          slug: true,
          childCategories: {
            select: {
              id: true,
              title: true,
              slug: true,
              childCategories: {
                select: {
                  id: true,
                  title: true,
                  slug: true,
                },
              },
            },
          },
        },
      })) ?? [];

    // Flatten categories and their nested childCategories
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const flattenCategories = (categories: any[]): any[] => {
      return categories.flatMap((category) => {
        const currentCategory = {
          id: category.id,
          title: category.title,
          slug: `/categories/${decodeURI(category.slug)}`,
        };

        const childCategories = category.childCategories
          ? flattenCategories(category.childCategories)
          : [];

        return [currentCategory, ...childCategories];
      });
    };

    const formattedCategories = flattenCategories(categories);

    const articles =
      (await db.articles.findMany({
        where: { isPublished: true },
        select: {
          id: true,
          title: true,
          slug: true,
        },
      })) ?? [];
    const formattedArticles =
      articles.map((article) => {
        return {
          id: article.id,
          title: article.title,
          slug: `/articles/${decodeURI(article.slug)}`,
        };
      }) ?? [];

    const products =
      (await db.product.findMany({
        where: { isPublished: true },
        select: {
          id: true,
          title: true,
          slug: true,
        },
      })) ?? [];
    const formattedProducts =
      products.map((product) => {
        return {
          id: product.id,
          title: product.title,
          slug: `/products/${decodeURI(product.slug)}`,
        };
      }) ?? [];

    const allData = [...formattedCategories, ...formattedArticles, ...formattedProducts];

    return allData ?? [];
  } catch (error: unknown) {
    console.log(error);
    return []; // Return an empty array in case of error
  }
}

export async function GetHomeData() {
  try {
    const [lastProducts, popularProducts, discountProducts, sliders, dailyProducts] =
      (await Promise.all([
        db.product.findMany({
          where: {
            isPublished: true,
            isAvailable: true,
          },
          take: 100,
          orderBy: {
            updatedAt: 'desc',
          },
          include: {
            _count: { select: { comments: { where: { isPublished: true } } } },
            category: {
              select: { id: true, title: true, slug: true, thumbnail: true },
            },
          },
        }),

        db.product.findMany({
          where: {
            isMostPopular: true,
            isPublished: true,
            isAvailable: true,
          },
          take: 100,
          orderBy: {
            updatedAt: 'desc',
          },
          include: {
            _count: { select: { comments: { where: { isPublished: true } } } },
            category: {
              select: { id: true, title: true, slug: true, thumbnail: true },
            },
          },
        }),

        db.product.findMany({
          where: {
            isInDiscount: true,
            isPublished: true,
            isAvailable: true,
          },
          take: 100,
          orderBy: {
            updatedAt: 'desc',
          },
          include: {
            _count: { select: { comments: { where: { isPublished: true } } } },
            category: {
              select: { id: true, title: true, slug: true, thumbnail: true },
            },
          },
        }),

        db.slider.findMany(),

        db.product.findMany({
          where: {
            isDailyOffer: true,
            isPublished: true,
            isAvailable: true,
          },
          take: 100,
          orderBy: {
            updatedAt: 'desc',
          },
          include: {
            _count: { select: { comments: { where: { isPublished: true } } } },
            category: {
              select: { id: true, title: true, slug: true, thumbnail: true },
            },
          },
        }),
      ])) ?? [];

    return {
      success: true,
      data: {
        sliders,
        dailyProducts: dailyProducts as IHomeProduct[],
        popularProducts: popularProducts as IHomeProduct[],
        lastProducts: lastProducts as IHomeProduct[],
        discountProducts: discountProducts as IHomeProduct[],
      },
    };
  } catch (error) {
    console.log(error);
    return {
      success: false,
      message: 'خطا در دریافت اطلاعات',
    };
  }
}
