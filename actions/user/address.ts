'use server';

import db from '@/lib/db';

import type { IUserAddress } from '@/interfaces/IUser';
import { AuthCheckerByRole } from '../auth';

interface CreateAddressInput {
  addressName: string;
  owner: string;
  neighberhood: string;
  addressDetail: string;
  postalCode: string;
  provinceId: number;
  cityId: number;
  latitude?: number;
  longitude?: number;
  unitNumber?: string | null;
}

interface CreateAddressResponse {
  success: boolean;
  message: string;
  data?: IUserAddress;
}

/**
 * ایجاد آدرس جدید برای کاربر
 */
export async function CreateUserAddress(input: CreateAddressInput): Promise<CreateAddressResponse> {
  try {
    const auth = await AuthCheckerByRole('USER');
    if (!auth.decodedJWT?.userId) {
      return { success: false, message: 'خطا در احراز هویت کاربر' };
    }

    // اعتبارسنجی فیلدهای الزامی
    if (
      !input.addressName ||
      !input.owner ||
      !input.neighberhood ||
      !input.addressDetail ||
      !input.postalCode ||
      !input.provinceId ||
      !input.cityId
    ) {
      return { success: false, message: 'تمام فیلدهای ضروری را پر کنید' };
    }

    if (!/^\d{10}$/.test(input.postalCode)) {
      return { success: false, message: 'کد پستی باید ۱۰ رقمی باشد' };
    }

    const province = await db.province.findUnique({ where: { id: input.provinceId } });
    if (!province) return { success: false, message: 'استان معتبر نیست' };

    const city = await db.city.findUnique({ where: { id: input.cityId } });
    if (!city || city.province_id !== input.provinceId) {
      return { success: false, message: 'شهر معتبر نیست یا متعلق به استان انتخابی نیست' };
    }

    const address = await db.userAddress.create({
      data: {
        userId: auth.decodedJWT.userId,
        addressName: input.addressName,
        owner: input.owner,
        neighberhood: input.neighberhood,
        addresDetail: input.addressDetail,
        postalCode: input.postalCode,
        provincesId: input.provinceId,
        citiesId: input.cityId,
        latitude: input.latitude ?? null,
        longitude: input.longitude ?? null,
        unitNumber: input.unitNumber ?? null,
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      include: { provinces: true, cities: true },
    });

    return {
      success: true,
      message: 'آدرس با موفقیت ثبت شد',
      data: {
        id: address.id,
        addressName: address.addressName,
        owner: address.owner,
        neighberhood: address.neighberhood,
        addresDetail: address.addresDetail,
        postalCode: address.postalCode,
        provincesId: address.provincesId,
        citiesId: address.citiesId,
        latitude: address.latitude,
        longitude: address.longitude,
        unitNumber: address.unitNumber ?? null,
        userId: address.userId,
        createdAt: address.createdAt,
        updatedAt: address.updatedAt,
      },
    };
  } catch (error) {
    console.error('CreateUserAddress error:', error);
    return { success: false, message: 'خطایی در ثبت آدرس رخ داد' };
  }
}

/** ویرایش آدرس */
export async function UpdateAddress(
  input: CreateAddressInput,
  addressId: string,
): Promise<CreateAddressResponse> {
  try {
    const auth = await AuthCheckerByRole('USER');
    if (!auth.decodedJWT?.userId) {
      return { success: false, message: 'خطا در احراز هویت کاربر' };
    }

    // چک کردن وجود آدرس و مالکیت آن
    const existing = await db.userAddress.findUnique({
      where: { id: addressId },
    });
    if (!existing || existing.userId !== auth.decodedJWT.userId) {
      return { success: false, message: 'آدرس یافت نشد یا دسترسی ندارید' };
    }

    // اعتبارسنجی مشابه ایجاد
    if (
      !input.addressName ||
      !input.owner ||
      !input.neighberhood ||
      !input.addressDetail ||
      !input.postalCode ||
      !input.provinceId ||
      !input.cityId
    ) {
      return { success: false, message: 'تمام فیلدهای ضروری را پر کنید' };
    }

    if (!/^\d{10}$/.test(input.postalCode)) {
      return { success: false, message: 'کد پستی باید ۱۰ رقمی باشد' };
    }

    const province = await db.province.findUnique({ where: { id: input.provinceId } });
    if (!province) return { success: false, message: 'استان معتبر نیست' };

    const city = await db.city.findUnique({ where: { id: input.cityId } });
    if (!city || city.province_id !== input.provinceId) {
      return { success: false, message: 'شهر معتبر نیست' };
    }

    const address = await db.userAddress.update({
      where: { id: addressId },
      data: {
        addressName: input.addressName,
        owner: input.owner,
        neighberhood: input.neighberhood,
        addresDetail: input.addressDetail,
        postalCode: input.postalCode,
        provincesId: input.provinceId,
        citiesId: input.cityId,
        latitude: input.latitude ?? null,
        longitude: input.longitude ?? null,
        unitNumber: input.unitNumber ?? null,
        updatedAt: new Date(),
      },
      include: { provinces: true, cities: true },
    });

    return {
      success: true,
      message: 'آدرس با موفقیت ویرایش شد',
      data: {
        id: address.id,
        addressName: address.addressName,
        owner: address.owner,
        neighberhood: address.neighberhood,
        addresDetail: address.addresDetail,
        postalCode: address.postalCode,
        provincesId: address.provincesId,
        citiesId: address.citiesId,
        latitude: address.latitude,
        longitude: address.longitude,
        unitNumber: address.unitNumber ?? null,
        userId: address.userId,
        createdAt: address.createdAt,
        updatedAt: address.updatedAt,
      },
    };
  } catch (error) {
    console.error('UpdateAddress error:', error);
    return { success: false, message: 'خطایی در ویرایش آدرس رخ داد' };
  }
}

/**
 * دریافت تمام آدرس‌های کاربر
 */
export async function GetUserAddresses(): Promise<{
  success: boolean;
  message: string;
  data?: IUserAddress[];
}> {
  try {
    const auth = await AuthCheckerByRole('USER');

    if (!auth.decodedJWT?.userId) {
      return { success: false, message: 'خطا در احراز هویت کاربر' };
    }

    const addresses = await db.userAddress.findMany({
      where: {
        userId: auth.decodedJWT?.userId,
      },
      include: {
        provinces: true,
        cities: true,
      },
      orderBy: {
        createdAt: 'desc',
      },
    });

    const formattedAddresses: IUserAddress[] = addresses.map((addr) => ({
      id: addr.id,
      addressName: addr.addressName || '',
      owner: addr.owner,
      neighberhood: addr.neighberhood,
      addresDetail: addr.addresDetail,
      postalCode: addr.postalCode,
      userId: addr.userId,
      latitude: addr.latitude,
      longitude: addr.longitude,
      provincesId: addr.provincesId,
      citiesId: addr.citiesId,
      unitNumber: addr.unitNumber || null,
      createdAt: addr.createdAt,
      updatedAt: addr.updatedAt,
    }));

    return {
      success: true,
      message: 'آدرس‌ها بازیابی شدند',
      data: formattedAddresses,
    };
  } catch (error) {
    console.error('خطا در دریافت آدرس‌ها:', error);
    return {
      success: false,
      message: 'خطایی در دریافت آدرس‌ها رخ داده است',
    };
  }
}

/**
 * دریافت یک آدرس خاص
 */
export async function GetUserAddressById(addressId: string): Promise<{
  success: boolean;
  message: string;
  data?: IUserAddress;
}> {
  try {
    const auth = await AuthCheckerByRole('USER');

    if (!auth.decodedJWT?.userId) {
      return { success: false, message: 'خطا در احراز هویت کاربر' };
    }

    const address = await db.userAddress.findFirst({
      where: {
        id: addressId,
        userId: auth.decodedJWT?.userId,
      },
      include: {
        provinces: true,
        cities: true,
      },
    });

    if (!address) {
      return {
        success: false,
        message: 'آدرس یافت نشد',
      };
    }

    return {
      success: true,
      message: 'آدرس بازیابی شد',
      data: {
        id: address.id,
        addressName: address.addressName || '',
        owner: address.owner,
        neighberhood: address.neighberhood,
        addresDetail: address.addresDetail,
        postalCode: address.postalCode,
        userId: address.userId,
        latitude: address.latitude,
        longitude: address.longitude,
        provincesId: address.provincesId,
        citiesId: address.citiesId,
        unitNumber: address.unitNumber || null,
        createdAt: address.createdAt,
        updatedAt: address.updatedAt,
      },
    };
  } catch (error) {
    console.error('خطا در دریافت آدرس:', error);
    return {
      success: false,
      message: 'خطایی در دریافت آدرس رخ داده است',
    };
  }
}

export async function DeleteAddressById(addressId: string): Promise<{
  success: boolean;
  message: string;
}> {
  try {
    // احراز هویت کاربر
    const auth = await AuthCheckerByRole('USER');
    if (!auth.decodedJWT?.userId) {
      return { success: false, message: 'خطا در احراز هویت کاربر' };
    }

    // پیدا کردن آدرس و چک کردن مالکیت آن
    const address = await db.userAddress.findUnique({
      where: { id: addressId },
      select: { id: true, userId: true },
    });

    if (!address) {
      return { success: false, message: 'آدرس مورد نظر یافت نشد' };
    }

    if (address.userId !== auth.decodedJWT.userId) {
      return { success: false, message: 'شما اجازه حذف این آدرس را ندارید' };
    }

    // حذف واقعی آدرس از دیتابیس
    await db.userAddress.delete({
      where: { id: addressId },
    });

    return {
      success: true,
      message: 'آدرس با موفقیت حذف شد',
    };
  } catch (error) {
    console.error('خطا در حذف آدرس:', error);
    return {
      success: false,
      message: 'خطایی در حذف آدرس رخ داد. لطفاً دوباره تلاش کنید.',
    };
  }
}
