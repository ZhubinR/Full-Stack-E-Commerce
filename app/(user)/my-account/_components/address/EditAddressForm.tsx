'use client';
import { useState, useEffect, useCallback } from 'react';
import { useForm, Controller } from 'react-hook-form';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Loader2 } from 'lucide-react';
import type { IUserAddress } from '@/interfaces/IUser';
import { ProvinceSelect } from '@/components/cart/ProvinceSelect';
import type { ICitySchema, IProvinceSchema } from '@/interfaces/IGeneral';
import { CitySelect } from '@/components/cart/CitySelect';
import { toast } from '@/hooks/use-toast';
import { GetCityByProvinceId, RevalidateByPath } from '@/actions/general';
import { UpdateAddress } from '@/actions/user/address';
import dynamic from 'next/dynamic';
import type { NeshanReverseGeocodeResponse } from '@/components/DynamicAddress/LeafletMap';

const LeafletMap = dynamic(() => import('@/components/DynamicAddress/LeafletMap'), {
  ssr: false,
});

interface EditAddressModalProps {
  currentAddress: IUserAddress;
  isOpen: boolean;
  onOpenChange: (isOpen: boolean) => void;
  provinces: IProvinceSchema[];
}

interface IEditAddressForm {
  addressName: string;
  owner: string;
  neighberhood: string;
  addressDetail: string;
  postalCode: string;
  provinceId: number;
  cityId: number;
  unitNumber?: string;
  latitude?: number;
  longitude?: number;
}

export default function EditAddressForm({
  isOpen,
  onOpenChange,
  provinces,
  currentAddress,
}: EditAddressModalProps) {
  const [cities, setCities] = useState<ICitySchema[]>([]);
  const [loadingCities, setLoadingCities] = useState(false);
  const [selectedCity, setSelectedCity] = useState<ICitySchema | null>(null);
  const [selectedProvince, setSelectedProvince] = useState<IProvinceSchema | null>(null);

  const {
    register,
    handleSubmit,
    control,
    setValue,
    trigger,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<IEditAddressForm>({
    defaultValues: {
      addressName: currentAddress.addressName || '',
      owner: currentAddress.owner || '',
      neighberhood: currentAddress.neighberhood || '',
      addressDetail: currentAddress.addresDetail || '',
      postalCode: currentAddress.postalCode || '',
      provinceId: currentAddress.provincesId || 0,
      cityId: currentAddress.citiesId || 0,
      unitNumber: currentAddress.unitNumber || '',
      latitude: currentAddress.latitude ?? undefined,
      longitude: currentAddress.longitude ?? undefined,
    },
  });

  useEffect(() => {
    const initializeAddressFields = async () => {
      if (currentAddress.provincesId && provinces.length > 0) {
        const initialProvince = provinces.find((p) => p.id === currentAddress.provincesId);
        if (initialProvince) {
          setSelectedProvince(initialProvince);
          setValue('provinceId', initialProvince.id);
          await trigger('provinceId');

          setLoadingCities(true);
          try {
            const result = await GetCityByProvinceId(initialProvince.id);
            if (result.success && result.cities) {
              const cityOptions: ICitySchema[] = result.cities.map((city) => ({
                id: city.id,
                value: city.id.toString(),
                label: city.label,
                province_id: city.province_id ?? null,
                province_value: city.province_value ?? null,
              }));
              setCities(cityOptions);

              if (currentAddress.citiesId) {
                const initialCity = cityOptions.find((c) => c.id === currentAddress.citiesId);
                if (initialCity) {
                  setSelectedCity(initialCity);
                  setValue('cityId', initialCity.id);
                  await trigger('cityId');
                }
              }
            } else {
              toast({
                title: 'خطا',
                description: result.message || 'خطا در دریافت شهرها',
                variant: 'destructive',
              });
            }
          } catch (error: unknown) {
            console.error(error);
            toast({
              title: 'خطا',
              description: 'خطا در دریافت شهرها هنگام بارگذاری اولیه',
              variant: 'destructive',
            });
          } finally {
            setLoadingCities(false);
          }
        }
      }
    };

    if (isOpen) {
      initializeAddressFields();
    } else {
      setSelectedProvince(null);
      setSelectedCity(null);
      setCities([]);
      reset();
    }
  }, [currentAddress, provinces, isOpen, setValue, trigger, reset]);

  const handleProvinceChange = async (province: IProvinceSchema | null) => {
    setSelectedProvince(province);
    setSelectedCity(null);
    setCities([]);
    setValue('provinceId', province ? province.id : 0);
    setValue('cityId', 0);
    trigger(['provinceId', 'cityId']);

    if (province) {
      setLoadingCities(true);
      try {
        const result = await GetCityByProvinceId(province.id);
        if (result.success && result.cities) {
          const cityOptions: ICitySchema[] = result.cities.map((city) => ({
            id: city.id,
            value: city.id.toString(),
            label: city.label,
            province_id: city.province_id ?? null,
            province_value: city.province_value ?? null,
          }));
          setCities(cityOptions);
        } else {
          toast({
            title: 'خطا',
            description: result.message || 'خطا در دریافت شهرها',
            variant: 'destructive',
          });
        }
      } catch (error: unknown) {
        console.error(error);
        toast({
          title: 'خطا',
          description: 'خطا در دریافت شهرها',
          variant: 'destructive',
        });
      } finally {
        setLoadingCities(false);
      }
    }
  };

  const handleCityChange = (city: ICitySchema | null) => {
    setSelectedCity(city);
    setValue('cityId', city ? Number.parseInt(city.value) : 0);
    trigger('cityId');
  };

  const handleAddressReady = useCallback(
    (data: NeshanReverseGeocodeResponse, lat: number, lng: number) => {
      setValue('latitude', lat, { shouldValidate: true, shouldDirty: true });
      setValue('longitude', lng, { shouldValidate: true, shouldDirty: true });

      const provinceName = data.state?.replace(/^استان\s*/, '');
      const matchedProvince = provinces.find((p) => p.label === provinceName);

      if (matchedProvince) {
        setValue('provinceId', matchedProvince.id, { shouldValidate: true, shouldDirty: true });
        setSelectedProvince(matchedProvince);

        GetCityByProvinceId(matchedProvince.id).then((result) => {
          if (result.success && result.cities) {
            const cityOptions: ICitySchema[] = result.cities.map((city) => ({
              id: city.id,
              value: city.id.toString(),
              label: city.label,
              province_id: city.province_id ?? null,
              province_value: city.province_value ?? null,
            }));
            setCities(cityOptions);

            const matchedCity = cityOptions.find((c) => c.label === data.city);
            if (matchedCity) {
              setValue('cityId', matchedCity.id, { shouldValidate: true, shouldDirty: true });
              setSelectedCity(matchedCity);
            }
          }
        });
      }

      setValue('neighberhood', data.neighbourhood, { shouldValidate: true, shouldDirty: true });
      setValue(
        'addressDetail',
        `${provinceName}, ${data.formatted_address}, ${data.neighbourhood}`,
        {
          shouldValidate: true,
          shouldDirty: true,
        },
      );
    },
    [setValue, provinces],
  );

  const onSubmit = async (form: IEditAddressForm) => {
    const response = await UpdateAddress(
      {
        addressName: form.addressName,
        owner: form.owner,
        neighberhood: form.neighberhood,
        addressDetail: form.addressDetail,
        postalCode: form.postalCode,
        provinceId: form.provinceId,
        cityId: form.cityId,
        unitNumber: form.unitNumber || undefined,
        latitude: form.latitude,
        longitude: form.longitude,
      },
      currentAddress.id,
    );

    if (!response || !response?.success) {
      toast({
        title: 'خطا',
        description: response?.message || 'خطا در ذخیره آدرس',
        variant: 'destructive',
      });
      return;
    }

    await RevalidateByPath('/my-account');

    toast({
      description: response.message,
      variant: 'success',
    });
    reset();
    onOpenChange(!isOpen);
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <div className="col-span-2">
        <Label className="mb-2 block">موقعیت روی نقشه</Label>
        <LeafletMap
          apiKey="service.75fc169c334049a0a52151092774ece6"
          onAddressObject={handleAddressReady}
          initialLatitude={currentAddress.latitude ?? 35.6892}
          initialLongitude={currentAddress.longitude ?? 51.389}
        />
      </div>

      <input type="hidden" {...register('latitude')} />
      <input type="hidden" {...register('longitude')} />

      <div>
        <Label htmlFor="addressName">عنوان آدرس</Label>
        <Input
          id="addressName"
          {...register('addressName', {
            required: 'عنوان آدرس الزامی است',
          })}
          placeholder="مثلا: خانه، محل کار"
        />
        {errors.addressName && (
          <span className="text-xs text-red-500">{errors.addressName.message}</span>
        )}
      </div>

      <div>
        <Label htmlFor="owner">نام دریافت کننده</Label>
        <Input
          id="owner"
          {...register('owner', {
            required: 'نام دریافت کننده الزامی است',
          })}
          placeholder="نام و نام خانوادگی"
        />
        {errors.owner && <span className="text-xs text-red-500">{errors.owner.message}</span>}
      </div>

      <div>
        <Label htmlFor="neighberhood">محله</Label>
        <Input
          id="neighberhood"
          {...register('neighberhood', {
            required: 'محله الزامی است',
          })}
          placeholder="محله"
        />
        {errors.neighberhood && (
          <span className="text-xs text-red-500">{errors.neighberhood.message}</span>
        )}
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <Label htmlFor="province">استان *</Label>
          <Controller
            control={control}
            name="provinceId"
            rules={{
              required: 'استان الزامی است',
              validate: (value) => value > 0 || 'استان الزامی است',
            }}
            render={({ field }) => (
              <ProvinceSelect
                provinces={provinces || []}
                onProvinceChange={(province) => {
                  handleProvinceChange(province);
                  field.onChange(province ? province.id : 0);
                }}
                selectedProvince={selectedProvince}
              />
            )}
          />
          {errors.provinceId && (
            <span className="text-xs text-red-500">{errors.provinceId.message as string}</span>
          )}
        </div>

        <div>
          <Label htmlFor="city">شهر *</Label>
          {loadingCities ? (
            <Button variant="outline" className="w-full justify-start bg-transparent" disabled>
              <Loader2 className="h-4 w-4 animate-spin me-2" />
              در حال بارگذاری...
            </Button>
          ) : (
            <Controller
              control={control}
              name="cityId"
              rules={{
                required: 'شهر الزامی است',
                validate: (value) => value > 0 || 'شهر الزامی است',
              }}
              render={({ field }) => (
                <CitySelect
                  cities={cities}
                  onCityChange={(city) => {
                    handleCityChange(city);
                    field.onChange(city ? Number.parseInt(city.value) : 0);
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
      </div>

      <div>
        <Label htmlFor="addressDetail">آدرس *</Label>
        <Textarea
          id="addressDetail"
          {...register('addressDetail', {
            required: 'آدرس الزامی است',
            minLength: { value: 10, message: 'حداقل ۱۰ کاراکتر' },
          })}
          placeholder="آدرس کامل (خیابان، کوچه، طبقه، واحد)"
          rows={3}
        />
        {errors.addressDetail && (
          <span className="text-xs text-red-500">{errors.addressDetail.message}</span>
        )}
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <Label htmlFor="postalCode">کد پستی *</Label>
          <Input
            id="postalCode"
            {...register('postalCode', {
              required: 'کد پستی الزامی است',
              pattern: {
                value: /^\d{10}$/,
                message: 'کد پستی باید ۱۰ رقم باشد',
              },
            })}
            placeholder="کد پستی ۱۰ رقمی"
          />
          {errors.postalCode && (
            <span className="text-xs text-red-500">{errors.postalCode.message}</span>
          )}
        </div>

        <div>
          <Label htmlFor="unitNumber">پلاک (اختیاری)</Label>
          <Input id="unitNumber" {...register('unitNumber')} placeholder="پلاک" />
        </div>
      </div>

      <div className="flex gap-3 pt-4">
        <Button type="submit" className="flex-1" disabled={isSubmitting}>
          {isSubmitting ? <Loader2 className="h-4 w-4 animate-spin me-2" /> : null}
          ذخیره تغییرات
        </Button>
        <Button
          type="button"
          variant="outline"
          onClick={() => {
            reset();
            onOpenChange(!isOpen);
          }}
        >
          انصراف
        </Button>
      </div>
    </form>
  );
}
