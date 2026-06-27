// @/utils/VarientHelper.ts

import { JsonValue } from '@prisma/client/runtime/client';
import { parseVariantsWithMigration } from './VariantMigration';

/**
 * Core Variant Type
 */
export interface IVariant {
  options: Record<string, string>;
  price: string | number;
  oldPrice?: string | number;
  stock: number;
  image?: string | null;
  colors: Record<string, string | null>;
  id?: string;
}

/**
 * Attribute Type
 */
export interface IAttribute {
  name: string;
  values: string[];
  images: Record<string, string | null>;
  colors: Record<string, string | null>;
}

/**
 * Form Attribute Type
 */
export interface IFormAttribute {
  name: string;
  values: {
    value: string;
    image?: string | null;
    color?: string | null;
  }[];
}

/**
 * Form Attribute Value Type
 */
export interface IFormAttributeValue {
  value: string;
  image?: string | null;
  color?: string | null;
}

/**
 * Type Guard for IVariant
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
    v.colors !== null &&
    Object.keys(v.options).length > 0
  );
}

/**
 * Parse a single variant with migration support
 */
export function parseVariant(jsonValue: unknown): IVariant | null {
  if (!jsonValue) return null;

  try {
    let parsed = jsonValue;

    if (typeof jsonValue === 'string') {
      parsed = JSON.parse(jsonValue);
    }

    if (isValidVariant(parsed)) {
      if (!parsed.id) {
        parsed.id = `variant-${Math.random().toString(36).substr(2, 9)}`;
      }
      return parsed;
    }

    return null;
  } catch (error) {
    console.error('Error parsing variant:', error, 'Input:', jsonValue);
    return null;
  }
}

/**
 * Parse array of Variants with automatic migration
 * Uses parseVariantsWithMigration to handle both old and new formats
 */
export function parseVariants(jsonValue: JsonValue | null | undefined): IVariant[] {
  if (!jsonValue) return [];

  try {
    let parsed = jsonValue;

    if (typeof jsonValue === 'string') {
      parsed = JSON.parse(jsonValue);
    }

    if (!Array.isArray(parsed)) return [];

    // Use migration utility to handle both old and new formats
    return parseVariantsWithMigration(parsed);
  } catch (error) {
    console.error('Error parsing variants:', error, 'Input:', jsonValue);
    return [];
  }
}

/**
 * Parse Product Attributes
 */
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

/**
 * Find variant by options
 */
export function findVariantByOptions(
  variants: IVariant[],
  selectedOptions: Record<string, string>,
): IVariant | undefined {
  return variants.find((variant) =>
    Object.entries(selectedOptions).every(([key, value]) => variant.options[key] === value),
  );
}

/**
 * Get price difference for variant option
 */
export function getPriceDifference(
  variants: IVariant[],
  attributeName: string,
  value: string,
  selectedOptions: Record<string, string>,
): number | null {
  const matchingVariants = variants.filter((v) => {
    const matchesCurrentSelection = Object.entries(selectedOptions)
      .filter(([key]) => key !== attributeName)
      .every(([key, val]) => v.options[key] === val);

    return v.options[attributeName] === value && matchesCurrentSelection && v.stock > 0;
  });

  if (matchingVariants.length === 0) return null;

  const minPrice = Math.min(
    ...matchingVariants.map((v) => {
      const price = typeof v.price === 'string' ? parseFloat(v.price) : v.price;
      return isNaN(price) ? 0 : price;
    }),
  );

  const allAvailableVariants = variants.filter((v) => v.stock > 0);
  if (allAvailableVariants.length === 0) return null;

  const lowestPrice = Math.min(
    ...allAvailableVariants.map((v) => {
      const price = typeof v.price === 'string' ? parseFloat(v.price) : v.price;
      return isNaN(price) ? 0 : price;
    }),
  );

  return minPrice - lowestPrice;
}

/**
 * Check if option is available
 */
export function isOptionAvailable(
  variants: IVariant[],
  attributeName: string,
  value: string,
  selectedOptions: Record<string, string>,
): boolean {
  return variants.some((v) => {
    const matchesCurrentSelection = Object.entries(selectedOptions)
      .filter(([key]) => key !== attributeName)
      .every(([key, val]) => v.options[key] === val);

    return v.options[attributeName] === value && matchesCurrentSelection && v.stock > 0;
  });
}
