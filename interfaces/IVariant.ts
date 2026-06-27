// @/interfaces/IVariant.ts

import { JsonValue } from '@prisma/client/runtime/client';

/**
 * Core Variant Type - تعریف اصلی
 * ⚠️ برای استفاده عملی، از @/utils/VarientHelper import کنید
 */
export interface IVariant {
  options: Record<string, string>;
  price: string | number;
  oldPrice?: string | number;
  stock: number;
  image?: string | null;
  colors: Record<string, string | null>;
  id?: string; // ✅ optional باقی میماند
}

/**
 * Type Guard برای variant
 * بدون check کردن id چون اون optional است
 */
export function isValidVariant(variant: unknown): variant is IVariant {
  if (!variant || typeof variant !== 'object') return false;

  const v = variant as Record<string, unknown>;

  return (
    typeof v.options === 'object' &&
    v.options !== null &&
    typeof v.stock === 'number' &&
    (typeof v.price === 'string' || typeof v.price === 'number') &&
    typeof v.colors === 'object' &&
    v.colors !== null
  );
}

/**
 * Parse Variant از JSON
 * ⚠️ بهتر است از @/utils/VarientHelper.parseVariant استفاده کنید
 */
export function parseVariant(jsonValue: unknown): IVariant | null {
  if (!jsonValue) return null;

  try {
    let parsed = jsonValue;

    // اگر string است، parse کن
    if (typeof jsonValue === 'string') {
      parsed = JSON.parse(jsonValue);
    }

    // Type guard کن
    if (isValidVariant(parsed)) {
      // ✅ اگر id نیست، آن رو اضافه کن
      if (!parsed.id) {
        parsed.id = `variant-${Math.random().toString(36).substr(2, 9)}`;
      }
      return parsed;
    }

    return null;
  } catch (error) {
    console.error('Error parsing variant:', error);
    return null;
  }
}

/**
 * Parse array of variants
 * ⚠️ بهتر است از @/utils/VarientHelper.parseVariants استفاده کنید
 */
export function parseVariants(jsonValue: JsonValue | null | undefined): IVariant[] {
  if (!jsonValue) return [];

  try {
    let parsed = jsonValue;

    if (typeof jsonValue === 'string') {
      parsed = JSON.parse(jsonValue);
    }

    if (Array.isArray(parsed)) {
      const result: IVariant[] = [];

      parsed.forEach((item, index) => {
        if (isValidVariant(item)) {
          // ✅ اگر id نیست، آن رو اضافه کن
          if (!item.id) {
            item.id = `variant-${index}-${Math.random().toString(36).substr(2, 9)}`;
          }
          result.push(item);
        }
      });

      return result;
    }

    return [];
  } catch (error) {
    console.error('Error parsing variants:', error);
    return [];
  }
}

// فیلدهای دیگر...
export interface IAttribute {
  name: string;
  values: string[];
  images: Record<string, string | null>;
  colors: Record<string, string | null>;
}

export interface IFormAttribute {
  name: string;
  values: {
    value: string;
    image?: string | null;
    color?: string | null;
  }[];
}

export function parseAttributes(
  productAttributes: Array<{
    name: string;
    value: string;
    image: string | null;
    color: string | null;
  }>,
): IAttribute[] {
  if (!productAttributes || productAttributes.length === 0) return [];

  const grouped: Record<
    string,
    {
      values: Set<string>;
      images: Record<string, string | null>;
      colors: Record<string, string | null>;
    }
  > = {};

  productAttributes.forEach((attr) => {
    if (!grouped[attr.name]) {
      grouped[attr.name] = {
        values: new Set(),
        images: {},
        colors: {},
      };
    }
    grouped[attr.name].values.add(attr.value);
    grouped[attr.name].images[attr.value] = attr.image;
    grouped[attr.name].colors[attr.value] = attr.color;
  });

  return Object.entries(grouped).map(([name, data]) => ({
    name,
    values: Array.from(data.values),
    images: data.images,
    colors: data.colors,
  }));
}
