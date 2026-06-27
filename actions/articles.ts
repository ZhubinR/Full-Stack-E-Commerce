'use server';

import db from '@/lib/db';

export async function GetArticleBySlug(slug: string) {
  try {
    const article = await db.articles.findUnique({
      where: { slug, isPublished: true },
      include: {
        _count: {
          select: {
            comments: true,
          },
        },
        comments: {
          where: { isPublished: true },
        },
      },
    });

    if (!article)
      return {
        success: false,
        message: 'مقاله ای یافت نشد!',
      };

    return {
      success: true,
      data: article,
    };
  } catch (error) {
    console.log(error);
    return {
      success: false,
      message: 'خطا در دریافت اطلاعات',
    };
  }
}

export async function GetRelatedArticles(take: number) {
  try {
    const articles = await db.articles.findMany({
      where: { isPublished: true },
      take,
      orderBy: {
        updatedAt: 'desc',
      },
      select: {
        id: true,
        title: true,
        googleTitle: true,
        slug: true,
        thumbnail: true,
        description: true,
        createdAt: true,
        updatedAt: true,
      },
    });

    if (!articles.length)
      return {
        success: false,
        message: 'خطا در دریافت اطلاعات',
      };

    return {
      success: true,
      data: articles,
    };
  } catch (error) {
    console.log(error);
    return {
      success: false,
      message: 'خطا در دریافت اطلاعات',
    };
  }
}

export async function GetAllArticles() {
  try {
    const articles = await db.articles.findMany({
      where: { isPublished: true },
      orderBy: {
        updatedAt: 'desc',
      },
    });

    if (!articles.length)
      return {
        success: false,
        message: 'خطا در دریافت اطلاعات',
      };

    const sanitizedArticles = articles.map(({ content, ...article }) => article);

    return {
      success: true,
      data: sanitizedArticles,
    };
  } catch (error) {
    console.log(error);

    return {
      success: false,
      message: 'خطا در دریافت اطلاعات',
    };
  }
}
