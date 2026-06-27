'use client';

import { useFormContext, useFieldArray, Controller } from 'react-hook-form';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Trash2, Plus, X } from 'lucide-react';
import ImageUpload from '@/components/admin/ImageUpload';

import type { IFormAttribute, IFormAttributeValue } from '@/utils/VarientHelper';

export default function AttributesInput() {
  const { control, register, setValue, watch } = useFormContext<{
    attributes: IFormAttribute[];
  }>();

  const { fields, append, remove } = useFieldArray({
    control,
    name: 'attributes',
  });

  const attributes = watch('attributes') ?? [];

  const handleAddValue = (attrIndex: number) => {
    const current = attributes?.[attrIndex]?.values ?? [];
    const updated: IFormAttributeValue[] = [...current, { value: '', image: null, color: null }];
    setValue(`attributes.${attrIndex}.values`, updated);
  };

  const handleRemoveValue = (attrIndex: number, valueIndex: number) => {
    const current = attributes?.[attrIndex]?.values ?? [];
    const updated = current.filter((_: IFormAttributeValue, i: number) => i !== valueIndex);
    setValue(`attributes.${attrIndex}.values`, updated);
  };

  const handleValueChange = (attrIndex: number, valueIndex: number, value: string) => {
    const current = attributes?.[attrIndex]?.values ?? [];
    const updated = [...current];
    updated[valueIndex] = { ...updated[valueIndex], value };
    setValue(`attributes.${attrIndex}.values`, updated);
  };

  return (
    <div className="bg-slate-100 p-4 rounded-lg space-y-4">
      <div className="flex justify-between items-center">
        <Label className="font-medium">ویژگی‌ها (Attributes)</Label>
        <Button
          type="button"
          variant="outline"
          onClick={() => append({ name: '', values: [{ value: '', image: null, color: null }] })}
        >
          <Plus size={16} className="me-2" />
          افزودن ویژگی
        </Button>
      </div>

      {fields.map((field, attrIndex) => (
        <div key={field.id} className="border border-gray-300 bg-white p-4 rounded-md space-y-4">
          <div className="flex items-center gap-2">
            <div className="flex-1">
              <Label htmlFor={`attributes.${attrIndex}.name`} className="text-xs mb-1">
                نام ویژگی
              </Label>
              <Input
                {...register(`attributes.${attrIndex}.name`)}
                placeholder="مثلاً: رنگ، سایز، جنس"
              />
            </div>
            <Button
              type="button"
              variant="destructive"
              size="icon"
              onClick={() => remove(attrIndex)}
              className="mt-5"
            >
              <Trash2 size={16} />
            </Button>
          </div>

          <div className="space-y-3">
            <Label className="text-sm font-medium">مقادیر ویژگی:</Label>

            {(attributes?.[attrIndex]?.values ?? []).map(
              (val: IFormAttributeValue, valueIndex: number) => (
                <div key={valueIndex} className="border rounded-lg p-3 space-y-3 bg-gray-50">
                  <div className="flex items-start gap-2">
                    <div className="flex-1">
                      <Label className="text-xs mb-1">نام مقدار</Label>
                      <Input
                        value={val.value ?? ''}
                        onChange={(e) => handleValueChange(attrIndex, valueIndex, e.target.value)}
                        placeholder="مثلاً: آبی، قرمز، XL"
                      />
                    </div>
                    <Button
                      type="button"
                      variant="ghost"
                      size="icon"
                      onClick={() => handleRemoveValue(attrIndex, valueIndex)}
                      className="mt-5"
                    >
                      <X size={16} />
                    </Button>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label className="text-xs mb-1 flex items-center gap-1">
                        کد رنگ
                        <span className="text-gray-400">(اختیاری)</span>
                      </Label>
                      <div className="flex gap-2">
                        <Controller
                          control={control}
                          name={`attributes.${attrIndex}.values.${valueIndex}.color`}
                          render={({ field }) => (
                            <>
                              <Input
                                type="color"
                                {...field}
                                value={field.value ?? '#000000'}
                                className="w-16 h-10 p-1 cursor-pointer"
                              />
                              <Input
                                type="text"
                                {...field}
                                value={field.value ?? ''}
                                placeholder="#000000"
                                className="flex-1"
                                maxLength={7}
                              />
                            </>
                          )}
                        />
                      </div>
                    </div>

                    <div>
                      <Label className="text-xs mb-1 flex items-center gap-1">
                        یا عکس
                        <span className="text-gray-400">(اختیاری)</span>
                      </Label>
                      <Controller
                        control={control}
                        name={`attributes.${attrIndex}.values.${valueIndex}.image`}
                        render={({ field }) => (
                          <ImageUpload {...field} folderName="products/attributes" isImage={true} />
                        )}
                      />
                    </div>
                  </div>

                  {(val.color || val.image) && (
                    <div className="flex items-center gap-2 p-2 bg-white rounded border">
                      <span className="text-xs text-gray-600">پیش‌نمایش:</span>
                      {val.color && (
                        <div
                          className="w-8 h-8 rounded border-2 border-gray-300"
                          style={{ backgroundColor: val.color }}
                          title={val.color}
                        />
                      )}
                      {val.image && <div className="text-xs text-green-600">✓ عکس آپلود شده</div>}
                    </div>
                  )}
                </div>
              ),
            )}

            <Button
              type="button"
              size="sm"
              variant="outline"
              className="w-full border-teal-500"
              onClick={() => handleAddValue(attrIndex)}
            >
              <Plus size={14} className="me-2" />
              افزودن مقدار جدید
            </Button>
          </div>
        </div>
      ))}
    </div>
  );
}
