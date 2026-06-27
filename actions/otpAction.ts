'use server';

import db from '@/lib/db';
import Kavenegar from 'kavenegar';

const GenerateOtpCode = () => {
  const min = 10000;
  const max = 99999;
  const randomCode = Math.floor(Math.random() * (max - min + 1)) + min;
  return String(randomCode);
};

export const SendOtpAction = async ({ userId, mobile }: { userId: string; mobile: string }) => {
  const smsAPI = Kavenegar.KavenegarApi({
    apikey: process.env.KAVENEGAR_API_KEY as string,
  });

  const otpCode = GenerateOtpCode();

  const createOTP = await db.otp.create({
    data: {
      code: otpCode,
      userId: userId,
      expireAt: new Date(Date.now() + 4 * 60 * 1000), // 4 minutes from now
    },
  });

  if (!createOTP)
    return {
      success: false,
      message: 'خطایی پیش آمد! بعدا تلاش کنید',
    };

  const smsRequest = new Promise((resolve, reject) => {
    smsAPI.VerifyLookup(
      {
        receptor: mobile,
        token: otpCode,
        template: 'bavinkalaVerification',
      },
      function (response, status) {
        if (!response) {
          reject(new Error('Failed to send OTP code'));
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
    message: `کد برای ${mobile} ارسال شد!`,
    otp: otpCode,
  };
};
