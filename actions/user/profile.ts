'use server';

import { AuthCheckerByRole } from '../auth';
import db from '@/lib/db';
import bcrypt from 'bcryptjs';

export async function updateUserProfile(data: {
  firstName: string;
  lastName: string;
  email: string;
  nationalCode?: string;
  job?: string;
}) {
  try {
    // Manual validation
    // if (!data.firstName || data.firstName.length < 2) {
    //     return { success: false, message: 'نام باید حداقل 2 کاراکتر باشد' };
    // }
    // if (!data.lastName || data.lastName.length < 2) {
    //     return { success: false, message: 'نام خانوادگی باید حداقل 2 کاراکتر باشد' };
    // }
    // if (!data.email || !/^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(data.email)) {
    //     return { success: false, message: 'ایمیل معتبر نیست' };
    // }
    // if (data.nationalCode && data.nationalCode.length !== 10) {
    //     return { success: false, message: 'کد ملی باید 10 رقمی باشد' };
    // }

    const auth = await AuthCheckerByRole('USER');

    if (!auth.decodedJWT?.userId) {
      return { success: false, message: 'خطا در احراز هویت کاربر' };
    }

    // Update user profile
    const updatedUser = await db.user.update({
      where: { id: auth.decodedJWT.userId },
      data: {
        email: data.email,
        firstName: data.firstName,
        lastName: data.lastName,
        nationalCode: data.nationalCode || null,
        job: data.job || null,
      },
    });

    if (!updatedUser) {
      return { success: false, message: 'خطا در به‌روزرسانی اطلاعات کاربر' };
    }

    return { success: true, message: 'اطلاعات حساب کاربری با موفقیت به‌روزرسانی شد' };
  } catch (error: any) {
    if (error.code === 'P2002') {
      return { success: false, message: 'این ایمیل قبلاً ثبت شده است' };
    }
    console.error('Error updating profile:', error);
    return { success: false, message: 'خطا در به‌روزرسانی پروفایل' };
  }
}

export async function updateUserPassword(data: {
  currentPassword: string;
  newPassword: string;
  confirmPassword: string;
}) {
  try {
    // Manual validation
    // if (!data.currentPassword) {
    //     return { success: false, message: 'رمز عبور فعلی الزامی است' };
    // }
    // if (!data.newPassword || data.newPassword.length < 6) {
    //     return { success: false, message: 'رمز عبور جدید باید حداقل 6 کاراکتر باشد' };
    // }
    // if (data.newPassword !== data.confirmPassword) {
    //     return { success: false, message: 'رمز عبور جدید و تکرار آن مطابقت ندارند' };
    // }

    const auth = await AuthCheckerByRole('USER');

    if (!auth.decodedJWT?.userId) {
      return { success: false, message: 'خطا در احراز هویت کاربر' };
    }

    const user = await db.user.findUnique({
      where: { id: auth.decodedJWT.userId },
      select: { password: true },
    });

    if (!user) {
      return { success: false, message: 'کاربر یافت نشد' };
    }

    const isPasswordValid = await bcrypt.compare(data.currentPassword, user.password || '');

    if (!isPasswordValid) {
      return { success: false, message: 'رمز عبور فعلی نادرست است' };
    }

    const hashedPassword = await bcrypt.hash(data.newPassword, 10);

    await db.user.update({
      where: { id: auth.decodedJWT.userId },
      data: { password: hashedPassword },
    });

    return { success: true, message: 'رمز عبور با موفقیت تغییر یافت' };
  } catch (error) {
    console.error('Error updating password:', error);
    return { success: false, message: 'خطا در تغییر رمز عبور' };
  }
}

export async function getUserProfile() {
  try {
    const auth = await AuthCheckerByRole('USER');

    if (!auth.decodedJWT?.userId) {
      return { success: false, message: 'خطا در احراز هویت کاربر' };
    }

    const user = await db.user.findUnique({
      where: { id: auth.decodedJWT.userId },
    });

    if (!user) {
      return { success: false, message: 'کاربر یافت نشد' };
    }

    return {
      success: true,
      data: {
        firstName: user.firstName || '',
        lastName: user.lastName || '',
        email: user.email || '',
        mobile: user.mobile,
        nationalCode: user.nationalCode || '',
        job: user.job || '',
      },
    };
  } catch (error) {
    console.error('Error getting profile:', error);
    return { success: false, message: 'خطا در دریافت اطلاعات پروفایل' };
  }
}

export async function GetDashboardData() {
  try {
    const auth = await AuthCheckerByRole('USER');

    if (!auth.decodedJWT?.userId) {
      return { success: false, message: 'خطا در احراز هویت کاربر' };
    }

    // Fetch user data
    const user = await db.user.findUnique({
      where: { id: auth.decodedJWT.userId },
      include: {
        _count: {
          select: {
            addresses: true,
            tickets: true,
            orders: true,
          },
        },
      },
    });

    if (!user) {
      return { success: false, message: 'کاربر یافت نشد' };
    }

    return {
      success: true,
      data: {
        totalOrders: user._count.orders || 0,
        totalAddresses: user._count.addresses || 0,
        totalTickets: user._count.tickets || 0,
      },
    };
  } catch (error: unknown) {
    console.error('Error getting dashboard data:', error);
    return { success: false, message: 'خطا در دریافت اطلاعات داشبورد' };
  }
}
