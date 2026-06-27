import { Prisma } from '@/prisma/generated/client';

export type ICategory = Prisma.CategoryGetPayload<{
  include: {
    _count: {
      select: {
        comments: true;
        products: true;
      };
    };
  };
  childCategories: {
    include: {
      _count: {
        select: {
          comments: true;
        };
      };
    };
  };
}>;

export type IDefaultCategory = Prisma.CategoryGetPayload<{}>;

export type IParentCategory = Prisma.CategoryGetPayload<{
  where: { parentCategoryId: null };
  select: {
    id: true;
    title: true;
    googleTitle: true;
    thumbnail: true;
    description: true;
    createdAt: true;
    updatedAt: true;
    slug: true;
  };
}>;

export type ICategoryNonContent = Omit<ICategory, 'content'>;

// تایپ بازگشتی برای حذف فیلد خاص از تمامی سطوح
export type RecursiveOmit<T, K extends keyof any> = T extends object
  ? T extends Array<infer U>
    ? Array<RecursiveOmit<U, K>> // اگر آرایه باشد، روی اعضای آن اعمال شود
    : {
        [P in Exclude<keyof T, K>]: RecursiveOmit<T[P], K>;
      }
  : T;

// تایپ اصلی دسته‌بندی‌ها
export type ICategoriesWithSub = Prisma.CategoryGetPayload<{
  include: {
    childCategories: {
      include: {
        childCategories: true;
      };
    };
    parentCategory: true;
    _count: {
      select: {
        comments: true;
        products: true;
      };
    };
  };
}>;

// حذف `content` از تمامی سطوح
export type ICategoriesWithSubNonContent = RecursiveOmit<ICategoriesWithSub, 'content'>;
