import db from '@/lib/db';

export async function GetSliders() {
  try {
    const sliders = await db.slider.findMany();

    if (!sliders.length) {
      return {
        success: false,
        nessage: 'خطا در دریافت اطلاعات',
      };
    }

    return {
      success: true,
      data: sliders,
    };
  } catch (error: unknown) {
    console.log(error);
    return {
      success: false,
      nessage: 'خطا در دریافت اطلاعات',
    };
  }
}
