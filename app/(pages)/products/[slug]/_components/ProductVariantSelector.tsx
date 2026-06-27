'use client';

import { useState, useMemo, useEffect, JSX } from 'react';
import { Label } from '@/components/ui/label';
import Image from 'next/image';
import { Check } from 'lucide-react';
import { toPersianNumbers } from '@/utils/toPersianNumbers';
import { formatRialToToman } from '@/utils/formatRialToToman';
import { cn } from '@/lib/utils';
import type { IVariant, IAttribute } from '@/utils/VarientHelper';

interface ProductVariantSelectorProps {
  variants: IVariant[];
  attributes: IAttribute[];
  onVariantChange: (variant: IVariant | null) => void;
}

export default function ProductVariantSelector({
  variants,
  attributes,
  onVariantChange,
}: ProductVariantSelectorProps): JSX.Element | null {
  const [selectedOptions, setSelectedOptions] = useState<Record<string, string>>({});

  const selectedVariant = useMemo(() => {
    if (!variants.length || !attributes.length) return null;

    const allAttributesSelected = attributes.every((attr) => selectedOptions[attr.name]);
    if (!allAttributesSelected) return null;

    return variants.find((variant) =>
      Object.entries(selectedOptions).every(([key, value]) => variant.options[key] === value),
    );
  }, [variants, selectedOptions, attributes]);

  useEffect(() => {
    onVariantChange(selectedVariant || null);
  }, [selectedVariant, onVariantChange]);

  const handleOptionChange = (attributeName: string, value: string): void => {
    setSelectedOptions((prev) => ({
      ...prev,
      [attributeName]: value,
    }));
  };

  const getPriceDifference = (attributeName: string, value: string): number | null => {
    const matchingVariants = variants.filter(
      (v) => v.options[attributeName] === value && v.stock > 0,
    );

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
  };

  const isOptionAvailable = (attributeName: string, value: string): boolean => {
    return variants.some((v) => {
      const matchesCurrentSelection = Object.entries(selectedOptions)
        .filter(([key]) => key !== attributeName)
        .every(([key, val]) => v.options[key] === val);

      return v.options[attributeName] === value && matchesCurrentSelection && v.stock > 0;
    });
  };

  const getContrastColor = (hexColor: string): string => {
    const hex = hexColor.replace('#', '');
    const r = parseInt(hex.substring(0, 2), 16);
    const g = parseInt(hex.substring(2, 4), 16);
    const b = parseInt(hex.substring(4, 6), 16);
    const brightness = (r * 299 + g * 587 + b * 114) / 1000;
    return brightness > 128 ? 'text-gray-800' : 'text-white';
  };

  // Return null if no variants (handles migration edge cases)
  if (!variants.length || !attributes.length) {
    return null;
  }

  return (
    <div className="space-y-5">
      {attributes.map((attribute, index) => {
        const hasImages = Object.values(attribute.images).some(Boolean);
        const hasColors = Object.values(attribute.colors).some((c) => c !== null);

        return (
          <div key={`attribute-${index}`} className="space-y-3">
            {/* Attribute Label */}
            <div className="flex items-center gap-2">
              <Label className="text-sm font-semibold text-gray-800">{attribute.name}:</Label>
              {selectedOptions[attribute.name] && (
                <span className="text-sm text-primary font-medium">
                  {selectedOptions[attribute.name]}
                </span>
              )}
            </div>

            {/* Attribute Values */}
            <div className="flex flex-wrap gap-2">
              {attribute.values.map((value, valueIndex) => {
                const isSelected = selectedOptions[attribute.name] === value;
                const imageUrl = attribute.images[value];
                const colorCode = attribute.colors[value];
                const isAvailable = isOptionAvailable(attribute.name, value);
                const priceDiff = getPriceDifference(attribute.name, value);

                // Type 1: Color circles (only if colorCode is not null)
                if (hasColors && colorCode) {
                  return (
                    <button
                      key={`${value}-${valueIndex}`}
                      type="button"
                      onClick={() => handleOptionChange(attribute.name, value)}
                      disabled={!isAvailable}
                      className={cn(
                        'relative group transition-all duration-200',
                        !isAvailable && 'opacity-50 cursor-not-allowed',
                      )}
                      title={`${value} - ${colorCode}`}
                      aria-label={`انتخاب رنگ ${value}`}
                    >
                      <div
                        className={cn(
                          'w-10 h-10 rounded-full border-[3px] overflow-hidden transition-all shadow-md',
                          isSelected
                            ? 'border-primary ring-2 ring-primary/30 scale-110'
                            : isAvailable
                              ? 'border-gray-300 hover:border-gray-400 hover:scale-105'
                              : 'border-gray-200',
                        )}
                        style={{ backgroundColor: colorCode }}
                      >
                        {isSelected && (
                          <div className="absolute inset-0 flex items-center justify-center">
                            <Check
                              size={18}
                              className={cn('drop-shadow-md', getContrastColor(colorCode))}
                              strokeWidth={3}
                            />
                          </div>
                        )}
                        {!isAvailable && (
                          <div className="absolute inset-0 bg-white/70 flex items-center justify-center">
                            <div className="w-full h-[2px] bg-gray-500 rotate-[-30deg]" />
                          </div>
                        )}
                      </div>
                      <span
                        className={cn(
                          'block text-[10px] mt-1.5 text-center max-w-10 truncate',
                          isSelected ? 'text-primary font-bold' : 'text-gray-600',
                        )}
                      >
                        {value}
                      </span>
                    </button>
                  );
                }

                // Type 2: Images
                if (hasImages && imageUrl) {
                  return (
                    <button
                      key={`${value}-${valueIndex}`}
                      type="button"
                      onClick={() => handleOptionChange(attribute.name, value)}
                      disabled={!isAvailable}
                      className={cn(
                        'relative group transition-all duration-200',
                        !isAvailable && 'opacity-50 cursor-not-allowed',
                      )}
                      title={value}
                      aria-label={`انتخاب ${value}`}
                    >
                      <div
                        className={cn(
                          'relative w-14 h-10 rounded-lg border-2 overflow-hidden transition-all shadow-sm',
                          isSelected
                            ? 'border-primary ring-2 ring-primary/30 scale-105'
                            : isAvailable
                              ? 'border-gray-200 hover:border-gray-400'
                              : 'border-gray-100',
                        )}
                      >
                        <Image
                          src={imageUrl}
                          alt={value}
                          fill
                          className="object-cover"
                          sizes="56px"
                        />
                        {isSelected && (
                          <div className="absolute inset-0 bg-primary/20 flex items-center justify-center">
                            <div className="bg-primary rounded-full p-0.5 shadow-sm">
                              <Check size={12} className="text-white" strokeWidth={3} />
                            </div>
                          </div>
                        )}
                        {!isAvailable && (
                          <div className="absolute inset-0 bg-white/80 flex items-center justify-center">
                            <div className="w-full h-[1px] bg-gray-400 rotate-[-30deg]" />
                          </div>
                        )}
                      </div>
                      <span
                        className={cn(
                          'block text-[10px] mt-1 text-center max-w-14 truncate',
                          isSelected ? 'text-primary font-medium' : 'text-gray-600',
                        )}
                      >
                        {value}
                      </span>
                    </button>
                  );
                }

                // Type 3: Text buttons (fallback)
                return (
                  <button
                    key={`${value}-${valueIndex}`}
                    type="button"
                    onClick={() => handleOptionChange(attribute.name, value)}
                    disabled={!isAvailable}
                    className={cn(
                      'relative px-4 py-2.5 rounded-lg border-2 transition-all text-sm min-w-[80px]',
                      isSelected
                        ? 'border-primary bg-primary text-white shadow-sm'
                        : isAvailable
                          ? 'border-gray-200 bg-white hover:border-gray-300 text-gray-800'
                          : 'border-gray-100 bg-gray-50 text-gray-400 cursor-not-allowed line-through',
                    )}
                    aria-pressed={isSelected}
                    aria-disabled={!isAvailable}
                  >
                    <span className="font-medium">{value}</span>
                    {isAvailable && priceDiff !== null && priceDiff > 0 && (
                      <span
                        className={cn(
                          'block text-[10px] mt-0.5',
                          isSelected ? 'text-white/80' : 'text-gray-500',
                        )}
                      >
                        +{toPersianNumbers(formatRialToToman(priceDiff))} تومان
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        );
      })}

      {/* Warning: Not all attributes selected */}
      {attributes.some((attr) => !selectedOptions[attr.name]) && (
        <div className="bg-amber-50 border border-amber-200 rounded-lg p-3 flex items-center gap-2">
          <div className="w-2 h-2 bg-amber-400 rounded-full animate-pulse" />
          <p className="text-xs text-amber-700 font-medium">
            لطفاً یک گزینه برای هر ویژگی انتخاب کنید
          </p>
        </div>
      )}

      {/* Error: Selected variant out of stock */}
      {selectedVariant && selectedVariant.stock === 0 && (
        <div className="bg-red-50 border border-red-200 rounded-lg p-3">
          <p className="text-sm text-red-700 font-medium">این ترکیب موجود نیست</p>
        </div>
      )}
    </div>
  );
}
