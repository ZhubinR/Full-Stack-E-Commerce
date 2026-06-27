'use server';

import { IDefaultComment } from '@/interfaces/IComments';
import db from '@/lib/db';
import { AuthCheckerByRole } from '../auth';

export async function AdminGetComments() {
  try {
    const comments = await db.comment.findMany({
      orderBy: {
        isPublished: 'asc',
      },
      include: {
        articles: {
          select: {
            id: true,
            title: true,
            slug: true,
          },
        },
        product: {
          select: {
            id: true,
            title: true,
            slug: true,
          },
        },
        category: {
          select: {
            id: true,
            title: true,
            slug: true,
          },
        },
      },
    });

    if (!comments.length)
      return {
        success: false,
        message: 'کامنتی یافت نشد!',
      };

    return {
      success: true,
      data: comments,
    };
  } catch (error: unknown) {
    console.log(error);
  }
}

export async function AdminGetCommentById(id: string) {
  const comment = await db.comment.findUnique({
    where: { id },
  });

  return {
    success: true,
    data: comment,
  };
}

export async function AdminEditCommentById(id: string, data: IDefaultComment) {
  try {
    await AuthCheckerByRole('ADMIN');

    const editComment = await db.comment.update({
      where: { id },
      data: {
        username: data.username,
        adminAnswer: data.adminAnswer,
        score: Number(data.score),
        content: data.content,
        phoneNumber: data.phoneNumber,
        isPublished: data.isPublished,
      },
    });

    if (!editComment)
      return {
        success: false,
        message: 'خطا در ویرایش کامنت',
      };

    return {
      success: true,
      message: 'کامنت با موفقیت ویرایش شد!',
    };
  } catch (error: unknown) {
    console.log(error);
  }
}
