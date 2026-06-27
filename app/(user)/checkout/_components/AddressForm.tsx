'use client';
import dynamic from 'next/dynamic';
import { useCallback, useState } from 'react';
import { Alert } from '@/components/ui/alert';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import type { IAddress } from '@/interfaces/IAddress';
import type { ICity } from '@/interfaces/ICities';
import type { IProvince } from '@/interfaces/IProvince';
import { useForm, Controller } from 'react-hook-form';
import { CreateUserAddress } from '@/actions/user/address';

import { NeshanReverseGeocodeResponse } from '@/components/DynamicAddress/LeafletMap';
import { RevalidateByPath } from '@/actions/general';
import { toast } from '@/hooks/use-toast';

const LeafletMap = dynamic(() => import('@/components/DynamicAddress/LeafletMap'), {
  ssr: false,
});

interface IProps {
  provinces: IProvince[];
  cities: ICity[];
  onChange: () => void;
}

export default function AddressForm({ provinces, cities, onChange }: IProps) {
  const [filteredCities, setFilteredCities] = useState<ICity[]>([]);
  const [mapCenter, setMapCenter] = useState<[number, number]>([35.6892, 51.389]); // پیشفرض تهران

  const {
    register,
    handleSubmit,
    control,
    setValue,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<IAddress>({
    defaultValues: {},
  });

  const selectedProvinceId = watch('provincesId');

  const updateFilteredCities = (provinceId: string) => {
    const id = Number.parseInt(provinceId);
    if (!id) {
      setFilteredCities([]);
      return;
    }

    const filtered = cities.filter((city) => city.province_id === id);
    setFilteredCities(filtered);

    setValue('citiesId', null);
  };

  const handleAddressReady = useCallback(
    (data: NeshanReverseGeocodeResponse, lat: number, lng: number) => {
      // Set the latitude and longitude from the map
      setValue('latitude', lat, { shouldValidate: true, shouldDirty: true });
      setValue('longitude', lng, { shouldValidate: true, shouldDirty: true });

      // (remove "استان " prefix)
      const provinceName = data.state?.replace(/^استان\s*/, '');

      // find matching province by label
      const matchedProvince = provinces.find((p) => p.label === provinceName);

      // find matching city by label (only if province matched)
      const matchedCity = cities.find(
        (c) => c.label === data.city && c.province_id === matchedProvince?.id,
      );

      if (matchedProvince) {
        setValue('provincesId', matchedProvince.id, { shouldValidate: true, shouldDirty: true });
        updateFilteredCities(String(matchedProvince.id));
      }

      if (matchedCity) {
        setValue('citiesId', matchedCity.id, { shouldValidate: true, shouldDirty: true });
      }

      setValue('neighberhood', data.neighbourhood, { shouldValidate: true, shouldDirty: true });
      setValue(
        'addresDetail',
        `${provinceName}, ${data.formatted_address},  ${data.neighbourhood}`,
        { shouldValidate: true, shouldDirty: true },
      );
    },
    //eslint-disable-next-line
    [setValue, provinces, cities],
  );

  async function onSubmit(data: IAddress) {
    if (data.citiesId === null || data.citiesId === undefined) {
      toast({
        title: 'خطا',
        description: 'شهر را انتخاب کنید',
        variant: 'destructive',
      });
      return;
    }

    // Check if latitude and longitude are available
    if (!data.latitude || !data.longitude) {
      toast({
        title: 'خطا',
        description: 'لطفاً موقعیت را از روی نقشه انتخاب کنید',
        variant: 'destructive',
      });
      return;
    }

    const response = await CreateUserAddress({
      addressName: data.addressName,
      owner: data.owner,
      neighberhood: data.neighberhood,
      addressDetail: data.addresDetail,
      postalCode: data.postalCode,
      provinceId: data.provincesId,
      cityId: data.citiesId,
      latitude: data.latitude,
      longitude: data.longitude,
    });

    if (!response) {
      onChange();
      toast({
        title: 'خطا',
        description: 'مشکلی در ثبت آدرس پیش آمد',
        variant: 'destructive',
      });
      return;
    }

    if (!response.success) {
      onChange();
      return toast({
        title: 'خطا',
        description: response.message || 'مشکلی در ثبت آدرس پیش آمد',
        variant: 'destructive',
      });
    }
    await RevalidateByPath('/checkout');
    onChange();
    toast({
      title: 'موفقیت',
      description: response.message || 'آدرس با موفقیت ثبت شد',
    });
  }

  async function fetchCoordinates(query: string): Promise<[number, number] | null> {
    try {
      const res = await fetch(
        // `https://api.neshan.org/v1/search?term=${encodeURIComponent(query)}&lat=32&lng=53`,
        `https://api.neshan.org/v1/search?term=${encodeURIComponent(query)}&lat=${mapCenter[0]}&lng=${mapCenter[1]}`,
        {
          headers: {
            'Api-Key': 'service.e3d6c10d7f474dde94348c9b0969bf1e',
          },
        },
      );
      if (!res.ok) return null;

      const data = await res.json();
      if (data.items && data.items.length > 0) {
        const { x, y } = data.items[0].location; // x = lng, y = lat
        return [y, x];
      }
      return null;
    } catch (err) {
      console.error('Error fetching coordinates:', err);
      return null;
    }
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="grid grid-cols-1 md:grid-cols-2 gap-4">
      <div>
        <Label htmlFor="provincesId" className="mb-2.5 block">
          استان
        </Label>
        <Controller
          name="provincesId"
          control={control}
          rules={{ required: 'انتخاب استان الزامی است' }}
          render={({ field }) => (
            <Select
              value={field.value ? field.value.toString() : ''}
              // onValueChange={(value) => {
              //   field.onChange(Number.parseInt(value));
              //   updateFilteredCities(value);
              // }}
              onValueChange={async (value) => {
                const provinceId = Number.parseInt(value);
                field.onChange(provinceId);
                updateFilteredCities(value);

                const selectedProvince = provinces.find((p) => p.id === provinceId);
                if (selectedProvince) {
                  const coords = await fetchCoordinates(selectedProvince.label);
                  if (coords) setMapCenter(coords);
                }
              }}
            >
              <SelectTrigger className={errors.provincesId ? 'border-red-500' : ''}>
                <SelectValue placeholder="انتخاب استان" />
              </SelectTrigger>
              <SelectContent className="max-h-[200px]">
                {provinces.map((province) => (
                  <SelectItem key={province.id} value={province.id.toString()}>
                    {province.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          )}
        />
        {errors.provincesId && (
          <Alert variant="destructive" className="mt-1 p-2 text-xs block">
            {errors.provincesId.message}
          </Alert>
        )}
      </div>

      <div>
        <Label htmlFor="citiesId" className="mb-2.5 block">
          شهر
        </Label>
        <Controller
          name="citiesId"
          control={control}
          rules={{ required: 'انتخاب شهر الزامی است' }}
          render={({ field }) => (
            <Select
              value={field.value ? field.value.toString() : ''}
              // onValueChange={(value) => field.onChange(Number.parseInt(value))}
              onValueChange={async (value) => {
                const cityId = Number.parseInt(value);
                field.onChange(cityId);

                const selectedCity = filteredCities.find((c) => c.id === cityId);
                if (selectedCity) {
                  const coords = await fetchCoordinates(selectedCity.label);
                  if (coords) setMapCenter(coords);
                }
              }}
              disabled={!selectedProvinceId}
            >
              <SelectTrigger className={errors.citiesId ? 'border-red-500' : ''}>
                <SelectValue
                  placeholder={selectedProvinceId ? 'انتخاب شهر' : 'ابتدا استان را انتخاب کنید'}
                />
              </SelectTrigger>
              <SelectContent className="max-h-[200px]">
                {filteredCities.map((city) => (
                  <SelectItem key={city.id} value={city.id.toString()}>
                    {city.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          )}
        />
        {errors.citiesId && (
          <Alert variant="destructive" className="mt-1 p-2 text-xs block">
            {errors.citiesId.message}
          </Alert>
        )}
      </div>

      <div className="col-span-2">
        <LeafletMap
          apiKey={'service.75fc169c334049a0a52151092774ece6'}
          onAddressObject={handleAddressReady}
          initialLatitude={mapCenter[0]}
          initialLongitude={mapCenter[1]}
        />
      </div>

      {/* Hidden inputs for latitude and longitude */}
      <input type="hidden" {...register('latitude')} />
      <input type="hidden" {...register('longitude')} />

      <div>
        <Label htmlFor="addressName" className="mb-2.5 block">
          نام آدرس
        </Label>
        <Input
          id="addressName"
          placeholder="مثلا خانه، دفتر کار"
          {...register('addressName', { required: 'نام آدرس الزامی است' })}
          className={errors.addressName ? 'border-red-500' : ''}
        />
        {errors.addressName && (
          <Alert variant="destructive" className="mt-1 p-2 text-xs block">
            {errors.addressName.message}
          </Alert>
        )}
      </div>

      <div>
        <Label htmlFor="owner" className="mb-2.5 block">
          نام دریافت کننده
        </Label>
        <Input
          id="owner"
          placeholder="نام و نام خانوادگی"
          {...register('owner', { required: 'نام دریافت کننده الزامی است' })}
          className={errors.owner ? 'border-red-500' : ''}
        />
        {errors.owner && (
          <Alert variant="destructive" className="mt-1 p-2 text-xs block">
            {errors.owner.message}
          </Alert>
        )}
      </div>

      <div>
        <Label htmlFor="neighberhood" className="mb-2.5 block">
          محله
        </Label>
        <Input
          id="neighberhood"
          placeholder="محله"
          {...register('neighberhood', { required: 'محله الزامی است' })}
          className={errors.neighberhood ? 'border-red-500' : ''}
        />
        {errors.neighberhood && (
          <Alert variant="destructive" className="mt-1 p-2 text-xs block">
            {errors.neighberhood.message}
          </Alert>
        )}
      </div>

      <div>
        <Label htmlFor="postalCode" className="mb-2.5 block">
          کد پستی
        </Label>
        <Input
          id="postalCode"
          placeholder="کد پستی"
          {...register('postalCode', {
            required: 'کد پستی الزامی است',
            pattern: {
              value: /^[0-9-]{10,20}$/,
              message: 'کد پستی معتبر نیست',
            },
            minLength: {
              value: 10,
              message: 'کد پستی باید ۱۰ رقمی باشد',
            },
            maxLength: {
              value: 10,
              message: 'کد پستی باید ۱۰ رقمی باشد',
            },
          })}
          className={errors.postalCode ? 'border-red-500' : ''}
        />
        {errors.postalCode && (
          <Alert variant="destructive" className="mt-1 p-2 text-xs block">
            {errors.postalCode.message}
          </Alert>
        )}
      </div>

      <div className="md:col-span-2">
        <Label htmlFor="addresDetail" className="mb-2.5 block">
          آدرس کامل
        </Label>
        <Textarea
          id="addresDetail"
          placeholder="آدرس کامل (خیابان، کوچه، پلاک، طبقه، واحد و ...)"
          {...register('addresDetail', { required: 'آدرس کامل الزامی است' })}
          className={errors.addresDetail ? 'border-red-500' : ''}
          rows={3}
        />
        {errors.addresDetail && (
          <Alert variant="destructive" className="mt-1 p-2 text-xs block">
            {errors.addresDetail.message}
          </Alert>
        )}
      </div>

      {/* <div>
        <Label htmlFor="unitNumber" className="mb-2.5 block">
          پلاک
        </Label>
        <Input
          id="unitNumber"
          placeholder="پلاک"
          type="number"
          {...register('unitNumber', { required: 'پلاک الزامی است' })}
          className={errors.unitNumber ? 'border-red-500' : ''}
        />
        {errors.unitNumber && (
          <Alert variant="destructive" className="mt-1 p-2 text-xs block">
            {errors.unitNumber.message}
          </Alert>
        )}
      </div> */}

      <div className="md:col-span-2 flex justify-end">
        <Button type="submit" disabled={isSubmitting}>
          {isSubmitting ? 'در حال ارسال...' : 'ثبت آدرس'}
        </Button>
      </div>
    </form>
  );
}
