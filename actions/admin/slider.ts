'use server';

import { ISlider } from '@/interfaces/ISlider';
import db from '@/lib/db';
import { AuthCheckerByRole } from '../auth';

export async function AdminGetSliders() {
  try {
    const sliders = await db.slider.findMany();

    if (!sliders.length)
      return {
        success: false,
        message: 'خطا در دریافت اطلاعات',
      };

    return {
      success: true,
      data: sliders,
    };
  } catch (error) {
    console.log(error);

    return {
      success: false,
      message: 'خطا در دریافت اطلاعات',
    };
  }
}

export async function AdminGetSliderById(id: string) {
  try {
    await AuthCheckerByRole('ADMIN');

    const slider = await db.slider.findUnique({
      where: { id },
    });

    if (!slider)
      return {
        success: false,
        message: 'خطا در دریافت اطلاعات',
      };

    return {
      success: true,
      data: slider,
    };
  } catch (error) {
    console.log(error);
    return {
      success: false,
      message: 'خطا در دریافت اطلاعات',
    };
  }
}

export async function AdminCreateSlider(data: ISlider) {
  try {
    await AuthCheckerByRole('ADMIN');

    const create = await db.slider.create({ data });

    if (!create)
      return {
        success: false,
        message: 'خطا در ایجاد اسلایدر',
      };

    return {
      success: true,
      message: 'اسلایدر با موفقیت ساخته شد',
    };
  } catch (error) {
    console.log(error);
    return {
      success: false,
      message: 'خطا در ایجاد اسلایدر',
    };
  }
}

export async function AdminEditSlider(id: string, data: ISlider) {
  try {
    await AuthCheckerByRole('ADMIN');

    const update = await db.slider.update({
      where: { id },
      data,
    });

    if (!update)
      return {
        success: false,
        message: 'خطا در ویرایش اسلایدر',
      };

    return {
      success: true,
      message: 'اسلایدر با موفقیت ویرایش شد',
    };
  } catch (error) {
    console.log(error);
    return {
      success: false,
      message: 'خطا در ویرایش اسلایدر',
    };
  }
}

export async function AdminDeleteSlider(id: string) {
  try {
    await AuthCheckerByRole('ADMIN');

    const deleteSlider = await db.slider.delete({
      where: { id },
    });

    if (!deleteSlider)
      return {
        success: false,
        message: 'خطا در حذف اسلایدر',
      };

    return {
      success: true,
      message: 'اسلایدر با موفقیت حذف شد',
    };
  } catch (error) {
    console.log(error);
    return {
      success: false,
      message: 'خطا در حذف اسلایدر',
    };
  }
}
