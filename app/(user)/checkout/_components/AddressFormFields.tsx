'use client';

import * as React from 'react';
import { Controller, type Control, type FieldErrors, type UseFormRegister } from 'react-hook-form';
import { ICheckoutForm } from './CheckoutContent';
import { ICitySchema, IProvinceSchema } from '@/interfaces/IGeneral';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Loader2 } from 'lucide-react';
import { CitySelect } from '@/components/cart/CitySelect';
import { Textarea } from '@/components/ui/textarea';
import { ProvinceSelect } from '@/components/cart/ProvinceSelect';

export interface IAddressFormFieldsProps {
  register: UseFormRegister<ICheckoutForm>;
  errors: FieldErrors<ICheckoutForm>;
  control: Control<ICheckoutForm>;
  provinces: IProvinceSchema[];
  cities: ICitySchema[];
  loadingCities: boolean;
  selectedProvince: IProvinceSchema | null;
  selectedCity: ICitySchema | null;
  handleProvinceChange: (province: IProvinceSchema | null) => Promise<ICitySchema[]>;
}

const AddressFormFields = React.memo(
  ({
    register,
    errors,
    control,
    provinces,
    cities,
    loadingCities,
    selectedProvince,
    selectedCity,
    handleProvinceChange,
  }: IAddressFormFieldsProps) => (
    <>
      {/* کد پستی */}
      <div>
        <Label htmlFor="postalCode">
          کد پستی <span className="text-red-500">*</span>
        </Label>
        <Input
          id="postalCode"
          {...register('postalCode', {
            required: 'کد پستی الزامی است',
            pattern: { value: /^\d{10}$/, message: 'کد پستی باید 10 رقمی باشد' },
          })}
          placeholder="10 رقم کد پستی"
        />
        {errors.postalCode && (
          <span className="text-xs text-red-500">{errors.postalCode.message}</span>
        )}
      </div>

      {/* استان */}
      <div>
        <Label htmlFor="province">
          استان <span className="text-red-500">*</span>
        </Label>
        <Controller
          control={control}
          name="provinceId"
          rules={{ required: 'استان الزامی است' }}
          render={({ field }) => (
            <ProvinceSelect
              provinces={provinces || []}
              onProvinceChange={(province) => {
                handleProvinceChange(province);
                field.onChange(province ? province.id : null);
              }}
              selectedProvince={selectedProvince}
            />
          )}
        />
        {errors.provinceId && (
          <span className="text-xs text-red-500">{errors.provinceId.message}</span>
        )}
      </div>

      {/* شهر */}
      <div>
        <Label htmlFor="cityId">
          شهر <span className="text-red-500">*</span>
        </Label>
        {loadingCities ? (
          <Button variant="outline" className="w-full justify-start bg-transparent" disabled>
            <Loader2 className="h-4 w-4 animate-spin me-2" />
            در حال بارگذاری...
          </Button>
        ) : (
          <Controller
            control={control}
            name="cityId"
            rules={{ required: 'شهر الزامی است' }}
            render={({ field }) => (
              <CitySelect
                cities={cities}
                onCityChange={(city) => {
                  field.onChange(city ? city.id : null);
                }}
                selectedCity={selectedCity}
                disabled={!selectedProvince}
                disabledMessage="ابتدا استان را انتخاب کنید"
              />
            )}
          />
        )}
        {errors.cityId && (
          <span className="text-xs text-red-500">{errors.cityId.message as string}</span>
        )}
      </div>

      {/* آدرس کامل */}
      <div className="col-span-2">
        <Label htmlFor="address">
          آدرس <span className="text-red-500">*</span>
        </Label>
        <Textarea
          id="address"
          {...register('addressDetail', {
            required: 'آدرس الزامی است',
            minLength: { value: 10, message: 'حداقل 10 کاراکتر' },
          })}
          placeholder="آدرس کامل (خیابان، کوچه، پلاک، طبقه، واحد)"
          rows={3}
        />
        {errors.addressDetail && (
          <span className="text-xs text-red-500">{errors.addressDetail.message}</span>
        )}
      </div>
    </>
  ),
);

AddressFormFields.displayName = 'AddressFormFields';

export default AddressFormFields;
