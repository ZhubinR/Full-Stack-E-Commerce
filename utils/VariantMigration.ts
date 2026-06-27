import type { IVariant } from './VarientHelper';

interface OldVariantFormat {
  image: string | null;
  price: string | number;
  stock: number;
  options: string;
  oldPrice?: string | number | '';
}

export function isOldVariantFormat(variant: unknown): variant is OldVariantFormat {
  if (!variant || typeof variant !== 'object') return false;

  const v = variant as Record<string, unknown>;

  return (
    typeof v.options === 'string' &&
    (typeof v.price === 'number' || typeof v.price === 'string') &&
    typeof v.stock === 'number'
  );
}

export function migrateVariant(oldVariant: OldVariantFormat): IVariant {
  const price =
    typeof oldVariant.price === 'string' ? parseFloat(oldVariant.price) : oldVariant.price;

  const oldPrice =
    oldVariant.oldPrice && oldVariant.oldPrice !== ''
      ? typeof oldVariant.oldPrice === 'string'
        ? parseFloat(oldVariant.oldPrice)
        : oldVariant.oldPrice
      : undefined;

  return {
    options: {
      رنگ: oldVariant.options,
    },
    price: price,
    oldPrice: oldPrice,
    stock: oldVariant.stock,
    image: oldVariant.image,
    colors: {
      [oldVariant.options]: null,
    },
  };
}

export function migrateVariants(variants: unknown[]): IVariant[] {
  if (!Array.isArray(variants)) return [];

  return variants
    .filter((v) => isOldVariantFormat(v))
    .map((v) => migrateVariant(v as OldVariantFormat));
}

export function parseVariantsWithMigration(jsonValue: unknown): IVariant[] {
  if (!jsonValue) return [];

  try {
    let parsed = jsonValue;

    if (typeof jsonValue === 'string') {
      parsed = JSON.parse(jsonValue);
    }

    if (!Array.isArray(parsed)) return [];

    const variants: IVariant[] = [];

    parsed.forEach((item, index) => {
      if (isOldVariantFormat(item)) {
        const migrated = migrateVariant(item);
        if (!migrated.id) {
          migrated.id = `variant-${index}-${Math.random().toString(36).substr(2, 9)}`;
        }
        variants.push(migrated);
      } else if (
        item &&
        typeof item === 'object' &&
        typeof (item as Record<string, unknown>).options === 'object' &&
        typeof (item as Record<string, unknown>).stock === 'number'
      ) {
        const v = item as IVariant;
        if (!v.id) {
          v.id = `variant-${index}-${Math.random().toString(36).substr(2, 9)}`;
        }
        variants.push(v);
      }
    });

    return variants;
  } catch (error) {
    console.error('Error parsing variants:', error);
    return [];
  }
}

export function extractColorMapFromAttributes(
  attributes: Array<{
    name: string;
    value: string;
    color: string | null;
  }>,
): Record<string, string | null> {
  const colorMap: Record<string, string | null> = {};

  attributes.forEach((attr) => {
    if (attr.name.toLowerCase() === 'رنگ' || attr.name.toLowerCase() === 'color') {
      colorMap[attr.value] = attr.color;
    }
  });

  return colorMap;
}
