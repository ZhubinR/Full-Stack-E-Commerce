'use client';

import { useFieldArray, useFormContext } from 'react-hook-form';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Trash2 } from 'lucide-react';

const TechnicalInfoInput = () => {
  const { control, register } = useFormContext();
  const { fields, append, remove } = useFieldArray({
    control,
    name: 'technicalInfo',
  });

  return (
    <>
      <hr />
      <div className="flex justify-between items-center">
        <label className="font-medium">مشخصات فنی</label>
        <Button type="button" variant="outline" onClick={() => append({ key: '', value: '' })}>
          افزودن مشخصه
        </Button>
      </div>

      {fields.map((item, index) => (
        <div key={item.id} className="grid grid-cols-12 gap-2 items-center">
          <Input
            {...register(`technicalInfo.${index}.key`)}
            placeholder="ویژگی"
            className="col-span-5"
          />
          <Input
            {...register(`technicalInfo.${index}.value`)}
            placeholder="مقدار"
            className="col-span-5"
          />
          <Button
            type="button"
            variant="destructive"
            onClick={() => remove(index)}
            className="col-span-2"
          >
            <Trash2 size={16} />
          </Button>
        </div>
      ))}
      <hr />
    </>
  );
};

export default TechnicalInfoInput;
