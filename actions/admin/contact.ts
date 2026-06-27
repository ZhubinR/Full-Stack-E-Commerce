'use server';

import db from '@/lib/db';
import { AuthCheckerByRole } from '../auth';

export async function AdminGetMessage() {
  try {
    await AuthCheckerByRole('ADMIN');

    const messages = await db.message.findMany({
      orderBy: {
        createdAt: 'desc',
      },
    });

    if (!messages?.length) {
      return {
        success: false,
        message: 'خطا در دریافت پیام ها!',
      };
    }

    return {
      success: true,
      data: messages,
    };
  } catch (error: unknown) {
    console.error(error);
    return {
      success: false,
      message: 'خطا در دریافت پیام ها!',
    };
  }
}

export async function AdminGetMessageById(id: number) {
  try {
    const message = await db.message.findUnique({
      where: { id },
    });

    if (!message) {
      return {
        success: false,
        message: 'پیام پیدا نشد!',
      };
    }

    return {
      success: true,
      data: message,
    };
  } catch (error: unknown) {
    console.error(error);
    return {
      success: false,
      message: 'پیام پیدا نشد!',
    };
  }
}

// export async function AdminUpdateMessage(
//   id: number,
//   data: { name: string; mobile: string; subject: string; message: string },
// ) {
//   try {
//     const updatedMessage = await db.message.update({
//       where: { id },
//       data,
//     });

//     if (!updatedMessage) {
//       return {
//         success: false,
//         message: 'خطا در ویرایش پیام!',
//       };
//     }

//     return {
//       success: true,
//       message: 'پیام با موفقیت ویرایش شد!',
//       data: updatedMessage,
//     };
//   } catch (error: unknown) {
//     console.error(error);
//     return {
//       success: false,
//       message: 'خطا در ویرایش پیام!',
//     };
//   }
// }

export async function AdminDeleteMessage(id: number) {
  try {
    const deletedMessage = await db.message.delete({
      where: { id },
    });

    if (!deletedMessage) {
      return {
        success: false,
        message: 'خطا در پاک کردن پیام!',
      };
    }

    return {
      success: true,
      message: 'پیام با موفقیت حذف شد',
      data: deletedMessage,
    };
  } catch (error: unknown) {
    console.error(error);
    return {
      success: false,
      message: 'خطا در پاک کردن پیام!',
    };
  }
}
