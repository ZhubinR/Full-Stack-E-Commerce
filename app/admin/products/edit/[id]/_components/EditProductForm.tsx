'use client';

import type { IDefaultProduct, IProductEdit, IFormAttribute } from '@/interfaces/IProduct';
import { Controller, FormProvider, useForm } from 'react-hook-form';
import { useRouter } from 'next/navigation';
import { Loader2 } from 'lucide-react';
import { numberToWords } from '@persian-tools/persian-tools';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import EditorComponent from '@/components/admin/EditorComponent';
import { toast } from '@/hooks/use-toast';
import ImageUpload from '@/components/admin/ImageUpload';
import { Switch } from '@/components/ui/switch';
import { RevalidateByPath } from '@/actions/general';
import { Label } from '@/components/ui/label';
import { Alert } from '@/components/ui/alert';
import { ICategoriesWithSubNonContent } from '@/interfaces/ICategory';
import { AdminEditProduct } from '@/actions/admin/products';
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import type { IBrandNonContent } from '@/interfaces/IBrand';
import GalleryUpload from '@/components/admin/GalleryUpload';
import TechnicalInfoInput from '@/components/admin/product/TechnicalInfoInput';
import AttributesInput from '@/components/admin/product/AttributesInput';
import VariantsInput from '@/components/admin/product/VariantsInput';
import { BrandSelect } from '../../../_components/BrandSelect';

interface IProps {
  categories: ICategoriesWithSubNonContent[];
  brands: IBrandNonContent[];
  product: IProductEdit;
}

const EditProductForm = ({ categories, brands, product }: IProps) => {
  const router = useRouter();

  const methods = useForm<IDefaultProduct>({
    defaultValues: {
      title: product?.title,
      slug: product?.slug,
      googleTitle: product?.googleTitle,
      isPublished: product?.isPublished,
      description: product?.description,
      currentPrice: product?.currentPrice,
      oldPrice: product?.oldPrice,
      categoryId: product?.categoryId,
      brandId: product?.brandId,
      thumbnail: product?.thumbnail,
      isMostPopular: product?.isMostPopular,
      isDailyOffer: product?.isDailyOffer,
      isInDiscount: product?.isInDiscount,
      isAvailable: product?.isAvailable,
      content: product?.content,
      gallery: product?.gallery || [],
      technicalInfo: product?.technicalInfo || [],
      // attributes: product?.attributes || [],
      variants: product?.variants || [],
      aparatVideo: product?.aparatVideo || '',
      attributes: product?.productAttributes
        ? (Object.entries(
            product.productAttributes.reduce(
              (acc, attr) => {
                if (!acc[attr.name]) {
                  acc[attr.name] = [];
                }
                acc[attr.name].push({
                  value: attr.value,
                  image: attr.image,
                });
                return acc;
              },
              {} as Record<string, Array<{ value: string; image: string | null }>>,
            ),
          ).map(([name, values]) => ({
            name,
            values,
          })) as IFormAttribute[])
        : [],
    },
  });

  // const {
  //   register,
  //   control,
  //   handleSubmit,
  //   formState: { errors, isSubmitting },
  // } = useForm<IProduct>({
  //   defaultValues: {
  //     title: product?.title,
  //     slug: product?.slug,
  //     googleTitle: product?.googleTitle,
  //     isPublished: product?.isPublished,
  //     description: product?.description,
  //     currentPrice: product?.currentPrice,
  //     oldPrice: product?.oldPrice,
  //     categoryId: product?.categoryId,
  //     brandId: product?.brandId,
  //     thumbnail: product?.thumbnail,
  //     isMostPopular: product?.isMostPopular,
  //     isInDiscount: product?.isInDiscount,
  //     content: product?.content,
  //     gallery: product?.gallery || [],
  //     technicalInfo: product?.technicalInfo || [],
  //   },
  // });

  const onSubmit = async (data: IDefaultProduct) => {
    try {
      const dto: IDefaultProduct = {
        ...data,
        slug: decodeURI(data.slug.split(' ').join('-').toLowerCase()),
        oldPrice: Number(data.oldPrice) || null,
        currentPrice: Number(data.currentPrice),
        brandId: data.brandId || null,
      };

      console.dir(dto, { depth: Infinity });
      console.log('Attributes before submit:', dto.attributes);
      console.log('Variants before submit:', dto.variants);
      const response = await AdminEditProduct({
        id: product.id!,
        data: dto,
      });

      if (!response || !response?.success) {
        toast({
          variant: 'destructive',
          title: response?.message || 'خطایی پیش آمد! لطفا دوباره تلاش کنید',
        });
        return;
      }

      await RevalidateByPath('/admin/products');
      await RevalidateByPath('/products');
      await RevalidateByPath('/');

      toast({
        variant: 'success',
        title: response.message,
      });
      router.push('/admin/products');
    } catch (error: unknown) {
      console.log(error);
    }
  };

  return (
    <FormProvider {...methods}>
      <form onSubmit={methods.handleSubmit(onSubmit)} className="flex flex-wrap -mx-3">
        <div className="w-full sm:w-1/2 px-3 mb-8">
          <Label htmlFor="title">
            عنوان صفحه
            <span className="text-red-500">*</span>
          </Label>
          <Input
            {...methods.register('title', {
              required: 'لطفا عنوان صفحه را بنویسید.',
              minLength: {
                value: 5,
                message: 'عنوان باید حداقل ۵ کاراکتر باشد',
              },
              maxLength: {
                value: 100,
                message: 'عنوان باید حداکثر ۱۰۰ کاراکتر باشد',
              },
            })}
            id="title"
          />
          {methods.formState?.errors?.title && (
            <Alert variant="destructive" className="p-2 rounded-md mt-3 text-xs">
              {methods.formState.errors.title.message}
            </Alert>
          )}
        </div>

        <div className="w-full sm:w-1/2 px-3 mb-8">
          <Label htmlFor="slug">
            آدرس صفحه
            <span className="text-red-500">*</span>
          </Label>
          <div className="flex">
            <div className="grow">
              <Input
                {...methods.register('slug', {
                  required: 'لطفا عنوان صفحه را بنویسید.',
                  maxLength: {
                    value: 100,
                    message: 'آدرس صفحه باید حداکثر ۱۰۰ کاراکتر باشد',
                  },
                })}
                id="slug"
              />
            </div>
            <div className="rounded-s-lg bg-slate-200 flex items-center px-2" dir="ltr">
              dokhtari.com/products/
            </div>
          </div>
          {methods.formState?.errors?.slug && (
            <Alert variant="destructive" className="p-2 rounded-md mt-3 text-xs">
              {methods.formState.errors.slug.message}
            </Alert>
          )}
        </div>

        <div className="w-full sm:w-1/2 px-3 mb-8">
          <Label htmlFor="googleTitle">
            عنوان گوگل
            <span className="text-red-500">*</span>
          </Label>
          <Input
            {...methods.register('googleTitle', {
              required: 'لطفا عنوان گوگل را بنویسید.',
              minLength: {
                value: 5,
                message: 'عنوان گوگل باید حداقل ۵ کاراکتر باشد',
              },
              maxLength: {
                value: 100,
                message: 'عنوان گوگل باید حداکثر ۱۰۰ کاراکتر باشد',
              },
            })}
            id="googleTitle"
          />
          {methods.formState?.errors?.googleTitle && (
            <Alert variant="destructive" className="p-2 rounded-md mt-3 text-xs">
              {methods.formState.errors.googleTitle.message}
            </Alert>
          )}
        </div>

        <div className="w-full sm:w-1/2 px-3 mb-8">
          <div className="flex items-center justify-between">
            <div>
              <Label htmlFor="isAvailable" className="block my-3">
                وضعیت موجودی
              </Label>
              <Controller
                control={methods.control}
                name="isAvailable"
                render={({ field: { onChange, ref, value } }) => (
                  <Switch onCheckedChange={onChange} ref={ref} checked={value} />
                )}
              />
            </div>

            <div>
              <Label htmlFor="isPublished" className="block my-3">
                وضعیت انتشار
              </Label>
              <Controller
                control={methods.control}
                name="isPublished"
                render={({ field: { onChange, ref, value } }) => (
                  <Switch onCheckedChange={onChange} ref={ref} checked={value} />
                )}
              />
            </div>

            <div>
              <Label htmlFor="isMostPopular" className="block my-3">
                محصول پرفروش؟
              </Label>
              <Controller
                control={methods.control}
                name="isMostPopular"
                render={({ field: { onChange, ref, value } }) => (
                  <Switch onCheckedChange={onChange} ref={ref} checked={value} />
                )}
              />
            </div>

            <div>
              <Label htmlFor="isInDiscount" className="block my-3">
                تخفیف ویژه؟
              </Label>
              <Controller
                control={methods.control}
                name="isInDiscount"
                render={({ field: { onChange, ref, value } }) => (
                  <Switch onCheckedChange={onChange} ref={ref} checked={value} />
                )}
              />
            </div>

            <div>
              <Label htmlFor="isDailyOffer" className="block my-3">
                تخفیف روز
              </Label>
              <Controller
                control={methods.control}
                name="isDailyOffer"
                render={({ field: { onChange, ref, value } }) => (
                  <Switch onCheckedChange={onChange} ref={ref} checked={value} />
                )}
              />
            </div>
          </div>
        </div>

        <div className="w-full px-3 mb-8">
          <Label htmlFor="description">
            توضیحات مختصر
            <span className="text-red-500">*</span>
          </Label>
          <Textarea
            {...methods.register('description', {
              required: 'لطفا توضیحات مختصر را بنویسید.',
              minLength: {
                value: 120,
                message: 'توضیحات باید حداقل ۱۲۰ کاراکتر باشد',
              },
              maxLength: {
                value: 240,
                message: 'توضیحات باید حداکثر ۲۴۰ کاراکتر باشد',
              },
            })}
            id="description"
            rows={3}
          />
          {methods.formState?.errors?.description && (
            <Alert variant="destructive" className="p-2 rounded-md mt-3 text-xs">
              {methods.formState.errors.description.message}
            </Alert>
          )}
        </div>

        <div className="w-full sm:w-1/2 px-3 mb-10">
          <Label htmlFor="currentPrice">
            قیمت اصلی محصول
            <span className="text-red-500">*</span>
          </Label>
          <Controller
            control={methods.control}
            name="currentPrice"
            rules={{
              required: 'لطفا قیمت فعلی محصول را بنویسید.',
            }}
            render={({ field: { onChange, value, ref } }) => {
              const cleanedValue = value ? String(value).replace(/,/g, '') : '';
              const formattedValue = cleanedValue.replace(/\B(?=(\d{3})+(?!\d))/g, ',');
              const tomanValue = Number(cleanedValue) / 10;
              const tomanText =
                Number.isSafeInteger(tomanValue) && tomanValue > 0 ? numberToWords(tomanValue) : '';

              const handleOnChange = (e: React.ChangeEvent<HTMLInputElement>) => {
                const inputValue = e.target.value.replace(/,/g, '');
                // Only allow numbers
                if (/^\d*$/.test(inputValue)) {
                  onChange(inputValue);
                }
              };

              return (
                <>
                  <Input
                    type="text"
                    autoComplete="off"
                    id="currentPrice"
                    value={formattedValue}
                    onChange={handleOnChange}
                    ref={ref}
                  />
                  {tomanText && <small>{`${tomanText} تومان`}</small>}
                </>
              );
            }}
          />
          {methods.formState?.errors?.currentPrice && (
            <Alert variant="destructive" className="p-2 rounded-md mt-3 text-xs">
              {methods.formState.errors.currentPrice.message}
            </Alert>
          )}
        </div>

        <div className="w-full sm:w-1/2 px-3 mb-10">
          <Label htmlFor="oldPrice">قیمت قدیم محصول</Label>
          <Controller
            control={methods.control}
            name="oldPrice"
            render={({ field: { onChange, value, ref } }) => {
              const cleanedValue = value ? String(value).replace(/,/g, '') : '';
              const formattedValue = cleanedValue.replace(/\B(?=(\d{3})+(?!\d))/g, ',');
              const tomanValue = Number(cleanedValue) / 10;
              const tomanText =
                Number.isSafeInteger(tomanValue) && tomanValue > 0 ? numberToWords(tomanValue) : '';

              const handleOnChange = (e: React.ChangeEvent<HTMLInputElement>) => {
                const inputValue = e.target.value.replace(/,/g, '');
                // Only allow numbers
                if (/^\d*$/.test(inputValue)) {
                  onChange(inputValue);
                }
              };

              return (
                <>
                  <Input
                    type="text"
                    autoComplete="off"
                    id="oldPrice"
                    value={formattedValue}
                    onChange={handleOnChange}
                    ref={ref}
                  />
                  {tomanText && <small>{`${tomanText} تومان`}</small>}
                </>
              );
            }}
          />
        </div>

        <div className="w-full sm:w-1/2 px-3 mb-10">
          <Label htmlFor="categoryId">
            انتخاب دسته بندی
            <span className="text-red-500">*</span>
          </Label>
          <Controller
            control={methods.control}
            name="categoryId"
            rules={{
              required: 'لطفا یک دسته بندی انتخاب کنید.',
            }}
            render={({ field: { onChange, value } }) => (
              // <CategorySelect
              //   value={value || ""}
              //   onChange={onChange}
              //   categories={categories || []}
              // />
              <Select onValueChange={onChange} defaultValue={String(value)} dir="rtl">
                <SelectTrigger className="w-full">
                  <SelectValue placeholder="یک دسته‌بندی انتخاب کنید" />
                </SelectTrigger>
                <SelectContent>
                  {categories?.length ? (
                    categories.map((category, index) => (
                      <SelectGroup key={index}>
                        <SelectItem dir="rtl" value={category.id} className="font-bold">
                          {category.title}
                        </SelectItem>
                        {category?.childCategories &&
                          // eslint-disable-next-line @typescript-eslint/no-explicit-any
                          category?.childCategories.map((subLvl1: any) => (
                            <>
                              <SelectItem
                                key={subLvl1.id}
                                value={subLvl1.id}
                                dir="rtl"
                                className="ps-12"
                              >
                                {subLvl1.title}
                              </SelectItem>
                              {subLvl1?.childCategories &&
                                // eslint-disable-next-line @typescript-eslint/no-explicit-any
                                subLvl1?.childCategories.map((subLvl2: any) => (
                                  <SelectItem
                                    key={subLvl2.id}
                                    value={subLvl2.id}
                                    dir="rtl"
                                    className="ps-20"
                                  >
                                    {subLvl2.title}
                                  </SelectItem>
                                ))}
                            </>
                          ))}
                      </SelectGroup>
                    ))
                  ) : (
                    <SelectGroup>
                      <SelectItem value={'0'} dir="rtl">
                        دسته‌بندی یافت نشد
                      </SelectItem>
                    </SelectGroup>
                  )}
                </SelectContent>
              </Select>
            )}
          />
          {methods.formState?.errors?.categoryId && (
            <Alert variant="destructive" className="p-2 rounded-md mt-3 text-xs">
              {methods.formState.errors.categoryId.message}
            </Alert>
          )}
        </div>

        <div className="w-full sm:w-1/2 px-3 mb-10">
          <Label htmlFor="brandId">انتخاب برند</Label>
          <Controller
            control={methods.control}
            name="brandId"
            // rules={{
            //   required: 'لطفا یک برند انتخاب کنید.',
            // }}
            render={({ field: { onChange, value } }) => (
              <BrandSelect value={value || ''} onChange={onChange} brands={brands || []} />
              // <Select onValueChange={onChange} defaultValue={String(value)} dir="rtl">
              //   <SelectTrigger className="w-full">
              //     <SelectValue placeholder="یک برند انتخاب کنید" />
              //   </SelectTrigger>
              //   <SelectContent>
              //     <SelectGroup>
              //       {brands?.length ? (
              //         brands.map((brand) => (
              //           <SelectItem key={brand.id} value={brand.id} dir="rtl">
              //             {brand.title}
              //           </SelectItem>
              //         ))
              //       ) : (
              //         <SelectItem value={'0'} dir="rtl">
              //           برندی یافت نشد
              //         </SelectItem>
              //       )}
              //     </SelectGroup>
              //   </SelectContent>
              // </Select>
            )}
          />
          {methods.formState?.errors?.brandId && (
            <Alert variant="destructive" className="p-2 rounded-md mt-3 text-xs">
              {methods.formState.errors.brandId.message}
            </Alert>
          )}
        </div>

        <div className="w-full sm:w-1/2 px-3 mb-10">
          <Label htmlFor="thumbnail">
            عکس شاخص صفحه
            <span className="text-red-500">*</span>
          </Label>
          <Controller
            control={methods.control}
            name="thumbnail"
            // rules={{
            //     required: 'لطفا یک عکس آپلود کنید.',
            // }}
            render={({ field }) => <ImageUpload {...field} folderName="products" />}
          />
          {methods.formState?.errors?.thumbnail && (
            <Alert variant="destructive" className="p-2 rounded-md mt-3 text-xs">
              {methods.formState.errors.thumbnail.message}
            </Alert>
          )}
        </div>

        <div className="w-full sm:w-1/2 px-3 mb-10">
          <Label htmlFor="thumbnail">گالری تصاویر</Label>
          <Controller
            control={methods.control}
            name="gallery"
            render={({ field }) => (
              <GalleryUpload
                folderName="products/gallery"
                value={field.value || []}
                onChange={field.onChange}
              />
            )}
          />
        </div>

        <div className="w-full px-3 mb-10">
          <Label htmlFor="thumbnail">ویدیو آپارات (کد IFrame)</Label>
          <Textarea {...methods.register('aparatVideo')} />
        </div>

        <div className="w-full px-3 mb-8 space-y-4">
          <TechnicalInfoInput />
        </div>

        <div className="w-2/5 px-3 mb-8 space-y-4">
          <AttributesInput />
        </div>

        <div className="w-3/5 px-3 mb-8 space-y-4">
          <VariantsInput />
        </div>

        <div className="w-full px-3 mb-10">
          <Label htmlFor="content">محتوای صفحه</Label>
          <Controller
            control={methods.control}
            name="content"
            render={({ field }) => <EditorComponent {...field} />}
          />
        </div>

        <div className="w-full px-3 text-end">
          <Button
            variant="default"
            size="lg"
            disabled={methods.formState.isSubmitting}
            type="submit"
          >
            {methods.formState.isSubmitting ? <Loader2 className="animate-spin" /> : 'ثبت و ذخیره'}
          </Button>
        </div>
      </form>
    </FormProvider>
  );
};

export default EditProductForm;
