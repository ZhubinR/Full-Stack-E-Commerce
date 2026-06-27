'use client';

import type React from 'react';

import { useFormContext, useFieldArray, useWatch, Controller } from 'react-hook-form';
import { Trash2, Plus, Package, AlertCircle } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { toast } from '@/hooks/use-toast';
import ImageUpload from '@/components/admin/ImageUpload';
import { cn } from '@/lib/utils';
import Image from 'next/image';

type IAttribute = {
  name: string;
  values: { value: string; image?: string | null }[];
};

export default function VariantsInput() {
  const { control, register, watch } = useFormContext();

  const { fields, append, remove } = useFieldArray({
    control,
    name: 'variants',
  });

  const attributes = useWatch({ control, name: 'attributes' }) as IAttribute[] | undefined;
  const variants = watch('variants');

  const generateAllVariants = () => {
    if (!attributes || attributes.length === 0) {
      toast({
        variant: 'destructive',
        title: 'لطفا ابتدا ویژگی‌ها را اضافه کنید',
      });
      return;
    }

    // Check if all attributes have values
    const hasEmptyAttribute = attributes.some(
      (attr) => !attr.values || attr.values.length === 0 || attr.values.every((v) => !v.value),
    );

    if (hasEmptyAttribute) {
      toast({
        variant: 'destructive',
        title: 'لطفا برای همه ویژگی‌ها مقدار وارد کنید',
      });
      return;
    }

    // Get all values for each attribute
    const attributeValues = attributes.map((attr) => ({
      name: attr.name,
      values: attr.values.filter((v) => v.value).map((v) => v.value),
    }));

    // Generate cartesian product
    const combinations = cartesianProduct(attributeValues.map((a) => a.values));

    // Create variants from combinations
    const newVariants = combinations.map((combo) => {
      const options: Record<string, string> = {};
      attributeValues.forEach((attr, index) => {
        options[attr.name] = combo[index];
      });
      return {
        options,
        price: '',
        oldPrice: '',
        stock: 0,
        image: null,
      };
    });

    // Clear existing and add new
    while (fields.length > 0) {
      remove(0);
    }

    newVariants.forEach((variant) => append(variant));

    toast({
      variant: 'success',
      title: `${newVariants.length} ترکیب ایجاد شد`,
    });
  };

  // Cartesian product helper
  const cartesianProduct = (arrays: string[][]): string[][] => {
    if (arrays.length === 0) return [[]];
    return arrays.reduce((acc, curr) => acc.flatMap((a) => curr.map((b) => [...a, b])), [
      [],
    ] as string[][]);
  };

  const handleAddVariant = () => {
    if (!attributes || attributes.length === 0) {
      toast({
        variant: 'default',
        title: 'لطفا ابتدا یک ویژگی اضافه کنید',
      });
      return;
    }

    const options: Record<string, string> = {};
    attributes.forEach((attr: IAttribute) => {
      options[attr.name] = '';
    });

    append({
      options,
      price: '',
      oldPrice: '',
      stock: 0,
      image: null,
    });
  };

  // Get attribute image for selected option
  const getOptionImage = (optionName: string, optionValue: string): string | null => {
    if (!attributes) return null;
    const attr = attributes.find((a) => a.name === optionName);
    if (!attr) return null;
    const val = attr.values.find((v) => v.value === optionValue);
    return val?.image || null;
  };

  return (
    <div className="space-y-4 bg-slate-100 p-4 rounded-lg">
      <div className="flex flex-wrap justify-between items-center gap-2">
        <div>
          <label className="font-medium">ترکیب‌ها (Variants)</label>
          <p className="text-xs text-gray-500 mt-1">
            هر ترکیب از ویژگی‌ها می‌تواند قیمت و موجودی متفاوت داشته باشد
          </p>
        </div>
        <div className="flex gap-2">
          <Button
            type="button"
            variant="secondary"
            onClick={generateAllVariants}
            disabled={!attributes || attributes.length === 0}
          >
            <Package size={16} className="me-2" />
            ایجاد خودکار همه ترکیب‌ها
          </Button>
          <Button type="button" variant="outline" onClick={handleAddVariant}>
            <Plus size={16} className="me-2" />
            افزودن دستی
          </Button>
        </div>
      </div>

      {(!attributes || attributes.length === 0) && (
        <div className="text-center py-8 border-2 border-dashed border-amber-300 rounded-lg bg-amber-50">
          <AlertCircle size={32} className="mx-auto text-amber-500 mb-2" />
          <p className="text-sm text-amber-700 font-medium">ابتدا باید ویژگی اضافه کنید</p>
          <p className="text-xs text-amber-600 mt-1">
            بعد از افزودن ویژگی‌ها، می‌توانید ترکیب‌ها را ایجاد کنید
          </p>
        </div>
      )}

      {attributes && attributes.length > 0 && fields.length === 0 && (
        <div className="text-center py-8 border-2 border-dashed border-gray-300 rounded-lg bg-white">
          <Package size={32} className="mx-auto text-gray-400 mb-2" />
          <p className="text-sm text-gray-500">هنوز ترکیبی ایجاد نشده</p>
          <p className="text-xs text-gray-400 mt-1">
            روی &ldquo;ایجاد خودکار همه ترکیب‌ها&rdquo; کلیک کنید یا دستی اضافه کنید
          </p>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {fields.map((field, index) => {
          const variantOptions = variants?.[index]?.options || {};
          const variantImage = variants?.[index]?.image;

          // Try to get image from first option that has one
          const firstOptionWithImage = Object.entries(variantOptions).find(([name, value]) =>
            getOptionImage(name, value as string),
          );
          const previewImage =
            variantImage ||
            (firstOptionWithImage
              ? getOptionImage(firstOptionWithImage[0], firstOptionWithImage[1] as string)
              : null);

          return (
            <div
              key={field.id}
              className={cn(
                'border bg-white p-4 rounded-lg space-y-4 relative',
                variants?.[index]?.stock > 0 ? 'border-green-200' : 'border-gray-200',
              )}
            >
              {/* Header with preview */}
              <div className="flex justify-between items-start">
                <div className="flex items-center gap-3">
                  {previewImage && (
                    <div className="w-12 h-9 rounded overflow-hidden border shadow-sm relative">
                      <Image
                        src={previewImage || '/placeholder.svg'}
                        alt={`ترکیب ${index + 1}`}
                        fill
                        className="object-cover"
                      />
                    </div>
                  )}
                  <div>
                    <h4 className="font-semibold text-sm">ترکیب {index + 1}</h4>
                    {/* Show selected options summary */}
                    <p className="text-xs text-gray-500">
                      {Object.values(variantOptions).filter(Boolean).join(' - ') || 'انتخاب نشده'}
                    </p>
                  </div>
                </div>
                <Button
                  type="button"
                  variant="ghost"
                  size="icon"
                  onClick={() => remove(index)}
                  className="hover:bg-red-100 hover:text-red-600"
                >
                  <Trash2 size={16} />
                </Button>
              </div>

              {/* Options - horizontal layout */}
              <div className="flex flex-wrap gap-2">
                {attributes?.map((attr: IAttribute) => (
                  <div key={attr.name} className="flex-1 min-w-[120px]">
                    <Label
                      htmlFor={`variants.${index}.options.${attr.name}`}
                      className="text-xs text-gray-600"
                    >
                      {attr.name}
                    </Label>
                    <select
                      {...register(`variants.${index}.options.${attr.name}` as const)}
                      // @ts-expect-error options has type error
                      defaultValue={field.options[attr.name] || ''}
                      className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm bg-white"
                    >
                      <option value="">انتخاب کنید</option>
                      {attr.values
                        .filter((v) => v.value)
                        .map((v, i: number) => (
                          <option key={i} value={v.value}>
                            {v.value}
                          </option>
                        ))}
                    </select>
                  </div>
                ))}
              </div>

              {/* Price & Stock - horizontal */}
              <div className="grid grid-cols-3 gap-3">
                <div>
                  <Label className="text-xs text-gray-600">
                    قیمت <span className="text-red-500">*</span>
                  </Label>
                  <Controller
                    control={control}
                    name={`variants.${index}.price`}
                    render={({ field: { onChange, value, ref } }) => {
                      const cleanedValue = value ? String(value).replace(/,/g, '') : '';
                      const formattedValue = cleanedValue.replace(/\B(?=(\d{3})+(?!\d))/g, ',');

                      const handleOnChange = (e: React.ChangeEvent<HTMLInputElement>) => {
                        const inputValue = e.target.value.replace(/,/g, '');
                        if (/^\d*$/.test(inputValue)) {
                          onChange(inputValue);
                        }
                      };

                      return (
                        <Input
                          type="text"
                          autoComplete="off"
                          value={formattedValue}
                          onChange={handleOnChange}
                          placeholder="قیمت"
                          ref={ref}
                          className="text-sm"
                        />
                      );
                    }}
                  />
                </div>

                <div>
                  <Label className="text-xs text-gray-600">قیمت قبلی</Label>
                  <Controller
                    control={control}
                    name={`variants.${index}.oldPrice`}
                    render={({ field: { onChange, value, ref } }) => {
                      const cleanedValue = value ? String(value).replace(/,/g, '') : '';
                      const formattedValue = cleanedValue.replace(/\B(?=(\d{3})+(?!\d))/g, ',');

                      const handleOnChange = (e: React.ChangeEvent<HTMLInputElement>) => {
                        const inputValue = e.target.value.replace(/,/g, '');
                        if (/^\d*$/.test(inputValue)) {
                          onChange(inputValue);
                        }
                      };

                      return (
                        <Input
                          type="text"
                          autoComplete="off"
                          value={formattedValue}
                          onChange={handleOnChange}
                          placeholder="اختیاری"
                          ref={ref}
                          className="text-sm"
                        />
                      );
                    }}
                  />
                </div>

                <div>
                  <Label className="text-xs text-gray-600">
                    موجودی <span className="text-red-500">*</span>
                  </Label>
                  <Input
                    type="number"
                    {...register(`variants.${index}.stock`, { valueAsNumber: true })}
                    placeholder="تعداد"
                    className="text-sm"
                  />
                </div>
              </div>

              {/* Image Upload - collapsible style */}
              <details className="group">
                <summary className="text-xs text-gray-500 cursor-pointer hover:text-gray-700 list-none flex items-center gap-1">
                  <Plus size={12} className="group-open:rotate-45 transition-transform" />
                  عکس اختصاصی برای این ترکیب (اختیاری)
                </summary>
                <div className="mt-3">
                  <Controller
                    control={control}
                    name={`variants.${index}.image`}
                    render={({ field }) => (
                      <ImageUpload {...field} folderName="products/variants" isImage={true} />
                    )}
                  />
                </div>
              </details>
            </div>
          );
        })}
      </div>
    </div>
  );
}
