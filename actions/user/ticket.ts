'use server';

import { ITicket } from '@/interfaces/IUser';
import db from '@/lib/db';
import { AuthCheckerByRole } from '../auth';

export async function CreateUserTicket(data: ITicket) {
  try {
    const auth = await AuthCheckerByRole('USER');

    if (!auth.decodedJWT?.userId)
      return {
        success: false,
        message: 'خطا در ایجاد تیکت! بعدا تلاش کنید.',
      };

    const ticket = await db.ticket.create({
      data: {
        ...data,
        status: 'OPEN',
        userId: auth.decodedJWT.userId,
      },
    });

    if (!ticket)
      return {
        success: false,
        message: 'خطا در ایجاد تیکت! بعدا تلاش کنید.',
      };

    return {
      success: true,
      message: 'تیکت با موفقیت ایجاد شد.',
    };
  } catch (error: unknown) {
    console.error(error);
    return {
      success: false,
      message: 'خطا در ایجاد تیکت! بعدا تلاش کنید.',
    };
  }
}
