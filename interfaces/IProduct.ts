import { Prisma } from '@/prisma/generated/client';

// تایپ‌های پایه از Prisma
export type IProduct = Prisma.ProductGetPayload<{
  include: {
    _count: {
      select: {
        comments: true;
      };
    };
    category: {
      select: {
        id: true;
        title: true;
        slug: true;
        thumbnail: true;
      };
    };
    brand: {
      select: {
        id: true;
        title: true;
        slug: true;
      };
    };
    productAttributes: true;
  };
}>;

// تایپ برای صفحه سینگل
export type IProductSingle = Prisma.ProductGetPayload<{
  include: {
    comments: {
      where: { isPublished: true };
    };
    category: {
      select: {
        id: true;
        title: true;
        slug: true;
        parentCategory: {
          select: {
            id: true;
            title: true;
            slug: true;
            parentCategory: {
              select: {
                id: true;
                title: true;
                slug: true;
              };
            };
          };
        };
      };
    };
    brand: {
      select: {
        id: true;
        title: true;
        slug: true;
      };
    };
    productAttributes: {
      select: {
        id: true;
        name: true;
        value: true;
        image: true;
        color: true;
      };
    };
    _count: {
      select: {
        comments: { where: { isPublished: true } };
      };
    };
  };
}>;

export type IProductNonContent = Omit<IProduct, 'content'>;

export interface IProductAttribute {
  id: string;
  name: string;
  value: string;
  image: string | null;
  color: string | null;
  productId?: string; // ← این را optional کن
}

export type IProductSchema = Prisma.ProductCreateInput;

// تایپ‌های سفارشی برای Variants
export interface IVariantOption {
  [key: string]: string;
}

export interface IVariant {
  options: Record<string, string>;
  price: string | number;
  oldPrice?: string | number;
  stock: number;
  image?: string | null;
}

// تایپ سفارشی برای Attributes در فرم (نه دیتابیس)
export interface IFormAttribute {
  name: string;
  values: {
    value: string;
    image?: string | null;
    color?: string | null;
  }[];
}

// تایپ برای فرم‌ها - ترکیبی از فیلدهای Product و فیلدهای اضافی
export interface IDefaultProduct {
  id?: string;
  title: string;
  slug: string;
  googleTitle?: string | null;
  description: string;
  thumbnail?: string | null;
  content?: string | null;
  currentPrice: number;
  oldPrice?: number | null;
  categoryId?: string | null;
  brandId?: string | null;
  isPublished?: boolean;
  isAvailable?: boolean;
  isMostPopular?: boolean;
  isInDiscount?: boolean;
  isDailyOffer?: boolean;
  isFragile?: boolean;
  gallery?: string[];
  technicalInfo?: any; // JsonValue
  variants?: IVariant[] | any; // JsonValue or IVariant[]
  attributes?: IFormAttribute[]; // این فقط برای فرم است
  aparatVideo?: string | null;
  weight?: number | null;
  length?: number | null;
  width?: number | null;
  height?: number | null;
  aiKeywords?: string[];
  createdAt?: Date;
  updatedAt?: Date;
}

// تایپ برای ارسال به سرور (بدون attributes چون جداگانه ذخیره میشه)
export type IProductSubmit = Omit<IDefaultProduct, 'attributes'>;

// تایپ برای فرم Edit که شامل productAttributes از دیتابیس هم هست
export interface IProductEdit extends IDefaultProduct {
  productAttributes?: IProductAttribute[];
}

export type IHomeProduct = {
  id: string;
  title: string;
  slug: string;
  thumbnail: string | null;
  currentPrice: number;
  oldPrice?: number | null;
  isAvailable: boolean;
  category: {
    id: string;
    title: string;
    slug: string;
    thumbnail: string | null;
  } | null;
  _count: {
    comments: number;
  };
};
