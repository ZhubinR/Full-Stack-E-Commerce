'use server';

import { IMessage } from '@/interfaces/IMessage';
import db from '@/lib/db';

export async function CreateMessage(data: IMessage) {
  try {
    const newMessage = await db.message.create({
      data,
    });

    if (!newMessage) {
      return {
        success: false,
        message: 'خطا در ارسال پیام!',
      };
    }

    return {
      success: true,
      message: 'پیام شما با موفقیت ارسال شد!',
    };
  } catch (error: unknown) {
    console.error(error);
    return {
      success: false,
      message: 'خطا در ارسال پیام!',
    };
  }
}
