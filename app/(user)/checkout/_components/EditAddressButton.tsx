'use client';

import { useState, useEffect, useCallback } from 'react';
import { Button } from '@/components/ui/button';
import { Pencil } from 'lucide-react';
import {
  Dialog,
  DialogTrigger,
  DialogContent,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useForm, Controller } from 'react-hook-form';
import { Textarea } from '@/components/ui/textarea';
import { Alert } from '@/components/ui/alert';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import type { ICity } from '@/interfaces/ICities';
import type { IProvince } from '@/interfaces/IProvince';

import { UpdateAddress } from '@/actions/user/address';
import { IAddress } from '@/interfaces/IAddress';
import { RevalidateByPath } from '@/actions/general';
import dynamic from 'next/dynamic';
import { NeshanReverseGeocodeResponse } from '@/components/DynamicAddress/LeafletMap';
import { toast } from '@/hooks/use-toast';

// Dynamically import the map component
const LeafletMap = dynamic(() => import('@/components/DynamicAddress/LeafletMap'), {
  ssr: false,
});

interface IProps {
  addressId: string;
  addressName: string;
  addresDetail: string;
  provincesId: number;
  citiesId: number;
  postalCode: string;
  owner: string;
  neighberhood: string;
  latitude?: number;
  longitude?: number;
  provinces: IProvince[];
  cities: ICity[];
}

const EditAddressButton = ({
  addressId,
  addressName,
  addresDetail,
  provincesId,
  citiesId,
  postalCode,
  owner,
  neighberhood,
  latitude,
  longitude,
  provinces,
  cities,
}: IProps) => {
  const [open, setOpen] = useState(false);
  const [filteredCities, setFilteredCities] = useState<ICity[]>([]);

  // Use React Hook Form
  const {
    register,
    handleSubmit,
    control,
    setValue,
    watch,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<IAddress>({
    defaultValues: {
      addressName,
      addresDetail,
      provincesId,
      citiesId,
      postalCode,
      owner,
      neighberhood,
      latitude,
      longitude,
    },
  });

  // Watch for province changes
  const selectedProvinceId = watch('provincesId');

  // Initialize form and filtered cities when dialog opens
  useEffect(() => {
    if (open) {
      // Reset form with current values including coordinates
      reset({
        addressName,
        addresDetail,
        provincesId,
        citiesId,
        postalCode,
        owner,
        neighberhood,
        latitude,
        longitude,
      });

      // Initialize filtered cities based on current province
      if (provincesId && cities.length > 0) {
        const filtered = cities.filter((city) => city.province_id === provincesId);
        setFilteredCities(filtered);
      }
    }
  }, [
    open,
    addressId,
    addressName,
    addresDetail,
    provincesId,
    citiesId,
    postalCode,
    owner,
    neighberhood,
    latitude,
    longitude,
    cities,
    reset,
  ]);

  // Update filtered cities when province changes
  // eslint-disable-next-line
  const updateFilteredCities = (provinceId: string) => {
    const id = Number.parseInt(provinceId);
    if (!id) {
      setFilteredCities([]);
      return;
    }

    const filtered = cities.filter((city) => city.province_id === id);
    setFilteredCities(filtered);

    // Reset city selection when province changes (only if it's different from current)
    // if (id !== provincesId) {
    //   setValue('citiesId', undefined, { shouldValidate: true, shouldDirty: true });
    // }
  };

  // Handle address updates from map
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
    [setValue, provinces, cities, updateFilteredCities],
  );

  // const memoizedMap = useMemo(
  //   () => (
  //     <LeafletMap
  //       apiKey={"service.e3d6c10d7f474dde94348c9b0969bf1e"}
  //       onAddressObject={handleAddressReady}
  //       initialLatitude={latitude}
  //       initialLongitude={longitude}
  //     />
  //   ),
  //   [handleAddressReady],
  // );

  const onSubmit = async (data: IAddress) => {
    try {
      if (data.citiesId === null || data.citiesId === undefined) {
        toast({
          title: 'خطا',
          description: 'شهر را انتخاب کنید',
          variant: 'destructive',
        });
        return;
      }

      // Check if coordinates are available (optional for edit, but recommended)
      if (!data.latitude || !data.longitude) {
        toast({
          title: 'هشدار',
          description: 'توصیه می‌شود موقعیت را از روی نقشه انتخاب کنید',
        });
      }

      const response = await UpdateAddress(
        {
          addressName: data.addressName,
          owner: data.owner,
          neighberhood: data.neighberhood,
          addressDetail: data.addresDetail,
          postalCode: data.postalCode,
          provinceId: data.provincesId,
          cityId: data.citiesId,
          latitude: data.latitude ?? undefined,
          longitude: data.longitude ?? undefined,
        },
        addressId,
      );

      if (!response) {
        toast({
          title: 'خطا',
          description: 'خطا در ویرایش آدرس ! لطفا بعدا تلاش کنید',
          variant: 'destructive',
        });
        return;
      }

      if (!response.success) {
        toast({
          title: 'خطا',
          description: response.message || 'خطا در ویرایش آدرس ! لطفا بعدا تلاش کنید',
          variant: 'destructive',
        });
        return;
      }

      await RevalidateByPath('/buyer/addresses');
      toast({
        title: 'موفق',
        description: response.message || 'آدرس با موفقیت ویرایش شد',
      });
      setOpen(false);
    } catch (error: unknown) {
      console.error('Error updating address:', error);
      toast({
        title: 'خطا',
        description: 'خطا در بروزرسانی آدرس',
        variant: 'destructive',
      });
    }
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button variant="outline">
          <Pencil className="w-4 h-4" />
          ویرایش
        </Button>
      </DialogTrigger>

      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
        <DialogTitle>ویرایش آدرس</DialogTitle>
        <DialogDescription>لطفاً اطلاعات مورد نیاز را وارد کنید.</DialogDescription>

        <form onSubmit={handleSubmit(onSubmit)} className="grid grid-cols-1 gap-4">
          {/* Map Section */}
          <div className="w-full">
            <Label className="mb-2.5 block">موقعیت روی نقشه</Label>
            <LeafletMap
              apiKey={'service.75fc169c334049a0a52151092774ece6'}
              onAddressObject={handleAddressReady}
              initialLatitude={latitude}
              initialLongitude={longitude}
            />
          </div>

          {/* Hidden inputs for latitude and longitude */}
          <input type="hidden" {...register('latitude')} />
          <input type="hidden" {...register('longitude')} />

          {/* Form fields in a grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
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
                    onValueChange={(value) => {
                      field.onChange(Number.parseInt(value));
                      updateFilteredCities(value);
                    }}
                  >
                    <SelectTrigger className={errors.provincesId ? 'border-red-500' : ''}>
                      <SelectValue placeholder="انتخاب استان" />
                    </SelectTrigger>
                    <SelectContent className="max-h-[200px]">
                      {provinces?.map((province) => (
                        <SelectItem key={province.id} value={province.id.toString()}>
                          {province.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                )}
              />
              {errors.provincesId && (
                <Alert variant="destructive" className="mt-1 p-2 text-xs">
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
                    onValueChange={(value) => field.onChange(Number.parseInt(value))}
                    disabled={!selectedProvinceId}
                  >
                    <SelectTrigger className={errors.citiesId ? 'border-red-500' : ''}>
                      <SelectValue
                        placeholder={
                          selectedProvinceId ? 'انتخاب شهر' : 'ابتدا استان را انتخاب کنید'
                        }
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
                <Alert variant="destructive" className="mt-1 p-2 text-xs">
                  {errors.citiesId.message}
                </Alert>
              )}
            </div>

            <div>
              <Label className="pb-2" htmlFor="addressName">
                نام آدرس
              </Label>
              <Input
                id="addressName"
                placeholder="مثلا خانه، دفتر کار"
                {...register('addressName', { required: 'این فیلد الزامی است' })}
                className={`w-full ${errors.addressName ? 'border-red-500' : ''}`}
              />
              {errors.addressName && (
                <Alert variant="destructive" className="mt-1 p-2 text-xs">
                  {errors.addressName.message}
                </Alert>
              )}
            </div>

            <div>
              <Label className="pb-2" htmlFor="owner">
                نام دریافت کننده
              </Label>
              <Input
                id="owner"
                placeholder="نام و نام خانوادگی"
                {...register('owner', { required: 'این فیلد الزامی است' })}
                className={`w-full ${errors.owner ? 'border-red-500' : ''}`}
              />
              {errors.owner && (
                <Alert variant="destructive" className="mt-1 p-2 text-xs">
                  {errors.owner.message}
                </Alert>
              )}
            </div>

            <div>
              <Label className="pb-2" htmlFor="neighberhood">
                محله
              </Label>
              <Input
                id="neighberhood"
                placeholder="محله"
                {...register('neighberhood', { required: 'این فیلد الزامی است' })}
                className={`w-full ${errors.neighberhood ? 'border-red-500' : ''}`}
              />
              {errors.neighberhood && (
                <Alert variant="destructive" className="mt-1 p-2 text-xs">
                  {errors.neighberhood.message}
                </Alert>
              )}
            </div>

            <div>
              <Label className="pb-2" htmlFor="postalCode">
                کد پستی
              </Label>
              <Input
                id="postalCode"
                placeholder="کد پستی"
                {...register('postalCode', {
                  required: 'این فیلد الزامی است',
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
                className={`w-full ${errors.postalCode ? 'border-red-500' : ''}`}
              />
              {errors.postalCode && (
                <Alert variant="destructive" className="mt-1 p-2 text-xs">
                  {errors.postalCode.message}
                </Alert>
              )}
            </div>
          </div>

          <div>
            <Label className="pb-2" htmlFor="addresDetail">
              جزئیات آدرس
            </Label>
            <Textarea
              id="addresDetail"
              placeholder="آدرس کامل (خیابان، کوچه، پلاک، طبقه، واحد و ...)"
              {...register('addresDetail', { required: 'این فیلد الزامی است' })}
              className={`w-full ${errors.addresDetail ? 'border-red-500' : ''}`}
              rows={3}
            />
            {errors.addresDetail && (
              <Alert variant="destructive" className="mt-1 p-2 text-xs">
                {errors.addresDetail.message}
              </Alert>
            )}
          </div>

          <div>
            <Button type="submit" variant="default" className="w-full" disabled={isSubmitting}>
              {isSubmitting ? 'در حال ذخیره...' : 'ذخیره تغییرات'}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default EditAddressButton;
