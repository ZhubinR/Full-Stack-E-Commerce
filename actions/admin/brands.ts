'use server';

import db from '@/lib/db';
import { AuthCheckerByRole } from '../auth';
import { IBrand } from '@/interfaces/IBrand';

// create
export async function AdminCreateBrand(data: IBrand) {
  try {
    await AuthCheckerByRole('ADMIN');

    const create = await db.brand.create({
      data: data,
    });

    if (!create) {
      return {
        success: false,
        message: 'خطا در ایجاد برند ',
      };
    }

    return {
      success: true,
      message: 'برند جدید با موفقیت ایجاد شد',
    };
  } catch (error: unknown) {
    console.log(error);
    return {
      success: false,
      message: 'خطا در ایجاد برند جدید',
    };
  }
}
// get all
export async function AdminGetBrands() {
  try {
    await AuthCheckerByRole('ADMIN');

    const brands = await db.brand.findMany();

    if (!brands) {
      return {
        success: false,
        message: 'خطا در دریافت برند ها',
      };
    }

    return {
      success: true,
      data: brands,
      message: 'لیست برند ها با موفقیت دریافت شد',
    };
  } catch (error: unknown) {
    console.log(error);
    return {
      success: false,
      message: 'خطا در دریافت برند ها',
    };
  }
}
// get single
export async function AdminGetBrandById(id: string) {
  try {
    await AuthCheckerByRole('ADMIN');

    const brand = await db.brand.findUnique({
      where: { id },
      // select: {
      //   slug: true,
      //   content: true,
      //   isPublished: true,
      //   googleTitle: true,
      //   thumbnail: true,
      //   title: true,
      // },
    });

    if (!brand) {
      return {
        success: false,
        message: 'خطا در دریافت برند',
      };
    }

    return {
      success: true,
      data: brand,
      message: 'برند با موفقیت دریافت شد',
    };
  } catch (error: unknown) {
    console.log(error);
    return {
      success: false,
      message: 'خطا در دریافت برند',
    };
  }
}
// update
export async function AdminEditBrand(id: string, data: IBrand) {
  try {
    await AuthCheckerByRole('ADMIN');

    const update = await db.brand.update({
      where: { id },
      data,
    });

    if (!update) {
      return {
        success: false,
        message: 'خطا در ویرایش برند',
      };
    }

    return {
      success: true,
      message: 'برند با موفقیت ویرایش شد',
    };
  } catch (error: unknown) {
    console.log(error);
    return {
      success: false,
      message: 'خطا در ویرایش برند',
    };
  }
}
// delete
export async function AdminDeleteBrand(id: string) {
  try {
    await AuthCheckerByRole('ADMIN');

    const deleteBrand = await db.brand.delete({
      where: { id },
    });

    if (!deleteBrand)
      return {
        success: false,
        message: 'خطا در حذف برند!',
      };

    return {
      success: true,
      message: 'برند با موفقیت پاک شد!',
    };
  } catch (error: unknown) {
    console.log(error);
  }
}
