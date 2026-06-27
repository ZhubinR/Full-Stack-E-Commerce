'use server';

import db from '@/lib/db';
import { AuthCheckerByRole } from '../auth';
import { ICategory } from '@/interfaces/ICategory';

export async function AdminDeleteCategory(id: string) {
  try {
    await AuthCheckerByRole('ADMIN');

    const deleteArticle = await db.category.delete({
      where: { id },
    });

    if (!deleteArticle)
      return {
        success: false,
        message: 'خطا در حذف دسته بندی!',
      };

    return {
      success: true,
      message: 'دسته بندی با موفقیت پاک شد!',
    };
  } catch (error: unknown) {
    console.log(error);
  }
}

export async function AdminAddCategory(data: ICategory) {
  try {
    await AuthCheckerByRole('ADMIN');

    const createCategory = await db.category.create({ data });

    if (!createCategory)
      return {
        success: false,
        message: 'خطا در ایجاد صفحه!',
      };

    return {
      success: true,
      message: 'دسته‌بندی با موفقیت ساخته شد!',
    };
  } catch (error: unknown) {
    console.log(error);
  }
}

export async function AdminEditCategory(id: string, data: ICategory) {
  try {
    await AuthCheckerByRole('ADMIN');

    const updateCategory = await db.category.update({
      where: { id },
      data,
    });

    if (!updateCategory)
      return {
        success: false,
        message: 'خطا در ویرایش صفحه!',
      };

    return {
      success: true,
      message: 'دسته‌بندی با موفقیت ویرایش شد!',
    };
  } catch (error: unknown) {
    console.log(error);
  }
}
