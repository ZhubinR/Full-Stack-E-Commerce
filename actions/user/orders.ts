'use server';

import db from '@/lib/db';
import { AuthCheckerByRole } from '../auth';
import Kavenegar from 'kavenegar';

export async function GetUserOrders() {
  try {
    const auth = await AuthCheckerByRole('USER');

    if (!auth.decodedJWT?.userId) {
      return { success: false, message: 'خطا در احراز هویت کاربر' };
    }

    const orders = await db.order.findMany({
      where: {
        userId: {
          equals: auth.decodedJWT.userId,
        },
      },
      include: {
        items: {
          include: {
            product: {
              select: {
                title: true,
                thumbnail: true,
              },
            },
          },
        },
        address: true,
      },
      orderBy: {
        createdAt: 'desc',
      },
    });

    return {
      success: true,
      data: orders,
    };
  } catch (error) {
    console.log(error);
  }
}

export async function GetOrderById(id: string) {
  try {
    await AuthCheckerByRole('USER');

    const order = await db.order.findUnique({
      where: {
        id,
      },
      include: {
        items: {
          include: {
            product: {
              select: {
                title: true,
                thumbnail: true,
              },
            },
          },
        },
        address: true,
      },
    });

    return {
      success: true,
      data: order,
    };
  } catch (error) {
    console.log(error);
  }
}

interface IOrderNotification {
  followUpCode: string;
  firstName: string;
  mobile: string;
}

export async function BuyerOrderNotification({
  followUpCode,
  mobile,
  firstName,
}: IOrderNotification) {
  try {
    const smsAPI = Kavenegar.KavenegarApi({
      apikey: process.env.KAVENEGAR_API_KEY as string,
    });

    const smsRequest = new Promise((resolve, reject) => {
      smsAPI.VerifyLookup(
        {
          receptor: mobile,
          token: firstName,
          token2: followUpCode,
          template: 'userAfterPayment',
        },
        function (response, status) {
          if (!response) {
            reject(new Error('Failed to send order notification!'));
          }
          resolve({ response, status });
        },
      );
    });

    if (!smsRequest)
      return {
        success: false,
        message: 'خطا در ارسال پیامک! بعدا تلاش کنید',
      };

    return {
      success: true,
    };
  } catch (error: unknown) {
    console.log(error);
    return {
      success: false,
      message: 'خطا در دریافت اطلاعات سفارشات!',
    };
  }
}
