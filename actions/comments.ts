'use server';

import db from '@/lib/db';
import { IDefaultComment } from '@/interfaces/IComments';

export async function CreateComment(data: IDefaultComment) {
  try {
    const create = await db.comment.create({ data });

    if (!create)
      return {
        success: false,
        message: 'خطایی رخ داد!',
      };

    return {
      success: true,
      message: 'نظر شما با موفقیت ثبت شد!',
    };
  } catch (error: unknown) {
    console.error(error);
    return {
      success: false,
      message: 'خطایی رخ داد!',
    };
  }
}
