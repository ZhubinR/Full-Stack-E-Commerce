'use server';

import db from '@/lib/db';

export async function GetAllCategories() {
  try {
    const categories = await db.category.findMany({
      where: { isPublished: true },
      orderBy: {
        updatedAt: 'desc',
      },
      include: {
        _count: {
          select: {
            comments: true,
            products: true,
          },
        },
        childCategories: {
          where: { isPublished: true },
          include: {
            _count: {
              select: {
                comments: true,
              },
            },
          },
        },
      },
    });

    // حذف فیلد content از دسته‌ها و زیرمجموعه‌ها
    const sanitizedCategories = categories.map(({ content, childCategories, ...category }) => ({
      ...category,
      childCategories: childCategories.map(({ content, ...child }) => child),
    }));

    return {
      success: true,
      data: sanitizedCategories,
    };
  } catch (error: unknown) {
    console.log(error);
  }
}

export async function GetCategoriesWithSub() {
  try {
    const categories = await db.category.findMany({
      where: { parentCategoryId: null, isPublished: true },
      include: {
        childCategories: {
          where: { isPublished: true },
          include: {
            childCategories: {
              where: { isPublished: true },
            },
          },
        },
        parentCategory: true,
        _count: {
          select: {
            products: true,
            comments: true,
          },
        },
      },
    });

    const sanitizedCategories = categories.map(({ content, childCategories, ...category }) => ({
      ...category,
      childCategories: childCategories.map(({ content, ...child }) => child),
    }));

    return {
      success: true,
      data: sanitizedCategories,
    };
  } catch (error: unknown) {
    console.log(error);
  }
}

export async function GetParentCategories() {
  try {
    const categories = await db.category.findMany({
      where: { parentCategoryId: null, isPublished: true },
      select: {
        id: true,
        title: true,
        googleTitle: true,
        thumbnail: true,
        description: true,
        createdAt: true,
        updatedAt: true,
        slug: true,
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

export async function GetCategoryById(id: string) {
  try {
    const category = await db.category.findUnique({
      where: { id, isPublished: true },
      include: {
        _count: {
          select: {
            products: true,
            comments: true,
          },
        },
      },
    });

    return {
      success: true,
      data: category || null,
    };
  } catch (error: unknown) {
    console.log(error);
  }
}

export async function GetCategoryBySlug(slug: string) {
  try {
    const category = await db.category.findUnique({
      where: { slug: decodeURI(slug), isPublished: true },
      include: {
        childCategories: {
          include: {
            childCategories: true,
          },
        },
        parentCategory: true,
        comments: {
          where: { isPublished: true },
        },
        products: {
          select: {
            id: true,
            title: true,
            thumbnail: true,
            slug: true,
            oldPrice: true,
            currentPrice: true,
            isInDiscount: true,
            isMostPopular: true,
            googleTitle: true,
            isAvailable: true,
          },
        },
        _count: {
          select: {
            products: true,
            comments: true,
          },
        },
      },
    });

    return {
      success: true,
      data: category,
    };
  } catch (error: unknown) {
    console.log(error);
  }
}
