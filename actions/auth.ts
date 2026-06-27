'use server';

import db from '@/lib/db';
import { jwtDecode } from 'jwt-decode';
import * as jose from 'jose';
import bcrypt from 'bcryptjs';
import { IDecodedToken, onCreateJWT } from '@/lib/jwt';
import { getCookieByKey } from './cookie';
import { SendOtpAction } from './otpAction';
import { RoleEnums } from '@/prisma/generated';

export async function AdminLogin(email: string, password: string) {
  try {
    if (!email || !password)
      return {
        success: false,
        message: 'خطا در ارسال اطلاعات!',
      };

    const findUser = await db.user.findUnique({
      where: { email },
      select: {
        id: true,
        password: true,
        isAdmin: true,
        role: true,
        mobile: true,
      },
    });

    if (!findUser)
      return {
        success: false,
        message: 'ایمیل یا کلمه عبور اشتباه است!',
      };

    const isCorrectPassword = await bcrypt.compare(password, findUser.password!);

    if (!isCorrectPassword)
      return {
        success: false,
        message: 'ایمیل یا کلمه عبور اشتباه است!',
      };

    if (!findUser.isAdmin || findUser.role !== 'ADMIN') {
      return {
        success: false,
        message: 'ایمیل یا کلمه عبور اشتباه است!',
      };
    }

    // Create JWT Token
    const jwt = await onCreateJWT({
      isAdmin: findUser.isAdmin,
      userId: findUser.id.toString(),
      role: findUser.role,
      mobile: findUser.mobile,
    });

    return {
      success: true,
      message: 'با موفقیت وارد شدید!',
      token: jwt,
    };
  } catch (error: unknown) {
    console.log(error);
  }
}

export const AuthCheckerByRole = async (role: RoleEnums) => {
  const jwt = await getCookieByKey('token');
  if (!jwt)
    return {
      success: false,
      message: 'Unauthorized!',
    };

  // Verify JWT token
  const secret = new TextEncoder().encode(process.env.JWT_SECRET);
  try {
    await jose.jwtVerify(jwt, secret);
  } catch (error: unknown) {
    console.log(error);
    return {
      success: false,
      message: 'Unauthorized!',
    };
  }

  const decodedJWT: IDecodedToken = jwtDecode(jwt);

  if (role === 'ADMIN') {
    if (!decodedJWT.isAdmin)
      return {
        success: false,
        message: 'Unauthorized!',
      };

    if (decodedJWT.role !== 'ADMIN')
      return {
        success: false,
        message: 'Unauthorized!',
      };
  }

  const userId = decodedJWT.userId;

  if (!userId)
    return {
      success: false,
      message: 'Unauthorized!',
    };

  return {
    success: true,
    message: 'Valid user!',
    jwt,
    decodedJWT,
  };
};

async function createUser(mobile: string) {
  return await db.user.create({
    data: {
      mobile,
      role: 'USER',
      isAdmin: false,
    },
  });
}

export async function FirstLoginStep(mobile: string) {
  try {
    const findUser = await db.user.findUnique({
      where: { mobile },
      select: {
        id: true,
        role: true,
        mobile: true,
        email: true,
        isAdmin: true,
      },
    });

    // If the user doesn't exist, create a new one
    if (!findUser) {
      const newUser = await createUser(mobile);

      if (!newUser)
        return {
          success: false,
          message: 'خطایی پیش آمد! بعدا تلاش کنید',
        };

      const otpReq = await SendOtpAction({
        mobile: newUser.mobile || mobile,
        userId: newUser.id,
      });

      return {
        success: true,
        message: otpReq.message,
      };
    }

    if (findUser?.role !== 'USER')
      return {
        success: false,
        message: 'خطایی پیش آمد! با پشتیبانی تماس بگیرید.',
      };

    const otpReq = await SendOtpAction({
      mobile: findUser.mobile || mobile,
      userId: findUser.id,
    });

    return {
      success: true,
      message: otpReq.message,
    };
  } catch (error: unknown) {
    console.error(error);
    return {
      success: false,
      message: 'خطایی پیش آمد! بعدا تلاش کنید',
    };
  }
}

interface IVerifySchema {
  mobile: string;
  otp: string;
}

export async function VerifyAction(data: IVerifySchema) {
  try {
    const findUserId = await db.user.findUnique({
      where: {
        mobile: data.mobile,
      },
    });

    if (!findUserId)
      return {
        success: false,
        message: 'خطایی پیش آمد! بعدا تلاش کنید',
      };

    const findOtp = await db.otp.findFirst({
      where: {
        userId: findUserId.id,
        code: data.otp,
      },
      select: {
        createdAt: true,
        expireAt: true,
        user: {
          select: {
            id: true,
            role: true,
            mobile: true,
            isAdmin: true,
          },
        },
      },
    });

    if (!findOtp)
      return {
        success: false,
        message: 'کد وارد شده اشتباه است!',
      };

    if (new Date().getTime() > findOtp.expireAt.getTime())
      return {
        success: false,
        message: 'کد منقضی شده است!',
      };

    if (!findOtp.user)
      return {
        success: false,
        message: 'خطا در ورود به حساب! لطفا مجددا تلاش کنید',
      };

    const user = findOtp.user;

    if (user.role !== 'USER')
      return {
        success: false,
        message: 'خطا در ورود به حساب! با پشتیبانی تماس بگیرید.',
      };

    if (user.mobile !== data.mobile)
      return {
        success: false,
        message: 'خطا در ورود به حساب! لطفا مجددا تلاش کنید',
      };

    // Create JWT Token
    const jwt = await onCreateJWT({
      isAdmin: user.isAdmin,
      userId: user.id,
      role: user.role,
      mobile: user.mobile,
    });

    // delete the OTP
    await db.otp.deleteMany({
      where: {
        userId: user.id,
        code: data.otp,
      },
    });

    return {
      success: true,
      message: 'با موفقیت وارد شدید!',
      jwt,
    };
  } catch (error: unknown) {
    console.error(error);
    return {
      success: false,
      message: 'خطایی پیش آمد! بعدا تلاش کنید',
    };
  }
}
