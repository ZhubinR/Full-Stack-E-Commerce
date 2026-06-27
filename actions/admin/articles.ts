'use server';

import db from '@/lib/db';
import { AuthCheckerByRole } from '../auth';
import { IArticle } from '@/interfaces/IArticle';

export async function AdminGetArticles() {
  try {
    const articles = await db.articles.findMany({
      orderBy: {
        updatedAt: 'desc',
      },
      include: {
        _count: {
          select: {
            comments: true,
          },
        },
      },
    });

    if (!articles.length)
      return {
        success: false,
        message: 'مقاله ای یافت نشد!',
      };

    return {
      success: true,
      data: articles,
    };
  } catch (error: unknown) {
    console.log(error);
  }
}

export async function AdminDeleteArticle(id: string) {
  try {
    await AuthCheckerByRole('ADMIN');

    const deleteArticle = await db.articles.delete({
      where: { id },
    });

    if (!deleteArticle)
      return {
        success: false,
        message: 'خطا در حذف مقاله!',
      };

    return {
      success: true,
      message: 'مقاله با موفقیت پاک شد!',
    };
  } catch (error: unknown) {
    console.log(error);
  }
}

export async function AdminAddArticle(data: IArticle) {
  try {
    await AuthCheckerByRole('ADMIN');

    const createArticle = await db.articles.create({ data });

    if (!createArticle)
      return {
        success: false,
        message: 'خطا در ایجاد صفحه!',
      };

    return {
      success: true,
      message: 'مقاله با موفقیت ساخته شد!',
    };
  } catch (error: unknown) {
    console.log(error);
  }
}

export async function AdminEditArticle(data: IArticle, id: string) {
  try {
    await AuthCheckerByRole('ADMIN');

    const updateArticle = await db.articles.update({
      where: { id },
      data,
    });

    if (!updateArticle)
      return {
        success: false,
        message: 'خطا در ویرایش صفحه!',
      };

    return {
      success: true,
      message: 'مقاله با موفقیت ویرایش شد!',
    };
  } catch (error: unknown) {
    console.log(error);
  }
}

export async function AdminGetArticleById(id: string) {
  try {
    const article = await db.articles.findUnique({
      where: { id },
      include: {
        _count: {
          select: {
            comments: true,
          },
        },
      },
    });

    if (!article)
      return {
        success: false,
        message: 'مقاله یافت نشد!',
      };

    return {
      success: true,
      data: article,
    };
  } catch (error: unknown) {
    console.log(error);
  }
}
