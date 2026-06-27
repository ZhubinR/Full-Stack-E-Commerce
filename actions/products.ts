'use server';

import db from '@/lib/db';

export async function GetAllProducts() {
  try {
    const products = await db.product.findMany({
      where: { isPublished: true },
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
          where: { isPublished: true },
          select: {
            id: true,
            title: true,
            slug: true,
            thumbnail: true,
          },
        },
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

export async function GetFilteredProducts(
  take?: number,
  skip?: number,
  filters?: {
    category?: string;
    available?: boolean;
    discount?: boolean;
    minPrice?: number;
    maxPrice?: number;
  },
) {
  try {
    // Build where clause
    const where: any = { isPublished: true };

    if (filters?.category) {
      where.categoryId = filters.category;
    }

    if (filters?.available) {
      where.isAvailable = true;
    }

    if (filters?.discount) {
      where.isInDiscount = true;
    }

    if (filters?.minPrice !== undefined || filters?.maxPrice !== undefined) {
      where.currentPrice = {};
      if (filters.minPrice !== undefined) {
        where.currentPrice.gte = filters.minPrice;
      }
      if (filters.maxPrice !== undefined) {
        where.currentPrice.lte = filters.maxPrice;
      }
    }

    const totalCount = await db.product.count({ where });

    const products = await db.product.findMany({
      where,
      take: take || 20,
      skip: skip || 0,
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
      },
    });

    const sanitizedProducts = products.map(({ content, ...product }) => product);

    return {
      success: true,
      data: sanitizedProducts,
      totalCount,
      totalPages: Math.ceil(totalCount / (take || 20)),
    };
  } catch (error: unknown) {
    console.error(error);
    return {
      success: false,
      message: 'خطایی رخ داد!',
      data: [],
      totalCount: 0,
      totalPages: 0,
    };
  }
}

export async function GetRelatedProducts(categoryId: string, take: number) {
  const products = await db.product.findMany({
    where: {
      categoryId,
      isPublished: true,
    },
    take,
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
        where: { isPublished: true },
        select: {
          id: true,
          title: true,
          slug: true,
          thumbnail: true,
        },
      },
    },
  });

  if (products.length <= 0)
    return {
      success: false,
      message: 'محصولی یافت نشد!',
    };

  const sanitizedProducts = products.map(({ content, ...product }) => product);

  return {
    success: true,
    data: sanitizedProducts,
  };
}

export async function GetPopularProducts(take?: number) {
  const products = await db.product.findMany({
    where: { isMostPopular: true, isPublished: true },
    take: take || 15,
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
        where: { isPublished: true },
        select: {
          id: true,
          title: true,
          slug: true,
          thumbnail: true,
        },
      },
    },
  });

  if (!products.length)
    return {
      success: false,
      message: 'محصولی یافت نشد!',
    };

  const sanitizedProducts = products.map(({ content, ...product }) => product);

  return {
    success: true,
    data: sanitizedProducts,
  };
}

export async function GetDiscountProducts(take?: number) {
  const products = await db.product.findMany({
    where: { isInDiscount: true, isPublished: true },
    take: take || 15,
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
        where: { isPublished: true },
        select: {
          id: true,
          title: true,
          slug: true,
          thumbnail: true,
        },
      },
    },
  });

  if (!products.length)
    return {
      success: false,
      message: 'محصولی یافت نشد!',
    };

  const sanitizedProducts = products.map(({ content, ...product }) => product);

  return {
    success: true,
    data: sanitizedProducts,
  };
}

export async function GetProductBySlug(slug: string) {
  const product = await db.product.findUnique({
    where: { isPublished: true, slug: decodeURI(slug) },
    include: {
      comments: {
        where: { isPublished: true },
      },
      category: {
        select: {
          id: true,
          title: true,
          slug: true,
          parentCategory: {
            select: {
              id: true,
              title: true,
              slug: true,
              parentCategory: {
                select: {
                  id: true,
                  title: true,
                  slug: true,
                },
              },
            },
          },
        },
      },
      brand: {
        select: {
          id: true,
          title: true,
          slug: true,
        },
      },
      productAttributes: {
        select: {
          id: true,
          name: true,
          value: true,
          image: true,
          color: true,
        },
      },
      _count: {
        select: {
          comments: {
            where: { isPublished: true },
          },
        },
      },
    },
  });

  return {
    success: true,
    data: product,
  };
}

export async function GetProductById(id: string) {
  const product = await db.product.findUnique({
    where: { isPublished: true, id },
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
    },
  });

  return {
    success: true,
    data: product,
  };
}

export async function GetPriceRange() {
  try {
    const result = await db.product.aggregate({
      where: { isPublished: true },
      _min: {
        currentPrice: true,
      },
      _max: {
        currentPrice: true,
      },
    });

    return {
      success: true,
      minPrice: result._min.currentPrice || 0,
      maxPrice: result._max.currentPrice || 10000000,
    };
  } catch (error: unknown) {
    console.error(error);
    return {
      success: false,
      minPrice: 0,
      maxPrice: 10000000,
    };
  }
}
