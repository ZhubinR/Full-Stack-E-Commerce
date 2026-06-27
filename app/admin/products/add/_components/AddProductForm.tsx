'use client';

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
import type { IDefaultProduct } from '@/interfaces/IProduct';
import { RevalidateByPath } from '@/actions/general';
import { Label } from '@/components/ui/label';
import { Alert } from '@/components/ui/alert';
import { ICategoriesWithSubNonContent } from '@/interfaces/ICategory';
import { AdminAddProduct } from '@/actions/admin/products';
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { IProduct } from '@/interfaces/IProduct';
import { IBrandNonContent } from '@/interfaces/IBrand';
import GalleryUpload from '@/components/admin/GalleryUpload';
import TechnicalInfoInput from '@/components/admin/product/TechnicalInfoInput';
import AttributesInput from '@/components/admin/product/AttributesInput';
import VariantsInput from '@/components/admin/product/VariantsInput';
import { BrandSelect } from '../../_components/BrandSelect';

interface IProps {
  categories: ICategoriesWithSubNonContent[];
  brands: IBrandNonContent[];
}

const AddProductForm = ({ categories, brands }: IProps) => {
  const router = useRouter();
  const methods = useForm<IProduct>();

  // const [attributes, setAttributes] = useState<IAttribute[]>([]);
  // const [attributeName, setAttributeName] = useState("");
  // const [variants, setVariants] = useState<IVariant[]>([]);

  // const handleAddAttribute = () => {
  //   if (!attributeName.trim()) return;
  //   setAttributes([...attributes, { name: attributeName.trim(), values: [] }]);
  //   setAttributeName("");
  // };

  // const handleAddValue = (index: number, value: string) => {
  //   if (!value.trim()) return;
  //   const newAttributes = [...attributes];
  //   if (!newAttributes[index].values.includes(value.trim())) {
  //     newAttributes[index].values.push(value.trim());
  //     setAttributes(newAttributes);
  //   }
  // };

  // const generateVariants = () => {
  //   const allCombinations = getCombinations(attributes.map((a) => a.values));
  //   const newVariants: IVariant[] = allCombinations.map((combo) => ({
  //     combination: combo.join(" - "),
  //     price: 0,
  //     stock: 0,
  //   }));
  //   setVariants(newVariants);
  // };

  // const getCombinations = (arrays: string[][]): string[][] => {
  //   if (arrays.length === 0) return [];
  //   return arrays.reduce(
  //     (acc, curr) =>
  //       acc.flatMap((a) => curr.map((b) => [...a, b])),
  //     [[]] as string[][]
  //   );
  // };

  // const handleVariantChange = (
  //   index: number,
  //   field: "price" | "stock",
  //   value: string
  // ) => {
  //   const newVariants = [...variants];
  //   newVariants[index][field] = Number(value);
  //   setVariants(newVariants);
  // };

  const onSubmit = async (data: IDefaultProduct) => {
    try {
      const dto: IDefaultProduct = {
        ...data,
        slug: decodeURI(data.slug.split(' ').join('-').toLowerCase()),
        oldPrice: Number(data.oldPrice) || null,
        currentPrice: Number(data.currentPrice),
        brandId: data.brandId || null,
      };

      const response = await AdminAddProduct(dto);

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
          {methods.formState.errors?.title && (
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
          {methods.formState.errors?.slug && (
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
          {methods.formState.errors?.googleTitle && (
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
          {methods.formState.errors?.description && (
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
          {methods.formState.errors?.currentPrice && (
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
                        <SelectItem value={category.id} dir="rtl" className="font-bold">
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
          {methods.formState.errors?.categoryId && (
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
          {methods.formState.errors?.brandId && (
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
          {methods.formState.errors?.thumbnail && (
            <Alert variant="destructive" className="p-2 rounded-md mt-3 text-xs">
              {methods.formState.errors.thumbnail.message}
            </Alert>
          )}
        </div>

        <div className="w-full sm:w-1/2 px-3 mb-8">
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

        {/* <div className="w-full px-3 my-14">
          <div className="space-y-4">
            {attributes.map((attr, attrIndex) => (
              <div key={attrIndex} className="border p-3 rounded space-y-2">
                <h3 className="font-semibold">ویژگی: {attr.name}</h3>
                <div className="flex gap-2">
                  <input
                    type="text"
                    placeholder="مقدار جدید"
                    className="border px-2 py-1"
                    onKeyDown={(e) => {
                      if (e.key === "Enter") {
                        e.preventDefault();
                        handleAddValue(attrIndex, e.currentTarget.value);
                        e.currentTarget.value = "";
                      }
                    }}
                  />
                </div>
                <div className="flex gap-2 flex-wrap">
                  {attr.values.map((val, i) => (
                    <span key={i} className="px-2 py-1 bg-gray-200 rounded">
                      {val}
                    </span>
                  ))}
                </div>
              </div>
            ))}

            <div className="flex gap-2 items-center">
              <input
                type="text"
                placeholder="نام ویژگی (مثلاً رنگ)"
                className="border px-2 py-1"
                value={attributeName}
                onChange={(e) => setAttributeName(e.target.value)}
              />
              <button
                className="bg-blue-500 text-white px-3 py-1 rounded"
                type='button'
                onClick={handleAddAttribute}
              >
                افزودن ویژگی
              </button>
            </div>

            <button
              className="bg-green-600 text-white px-4 py-2 rounded"
              type='button'
              onClick={generateVariants}
            >
              ساخت ترکیب‌ها
            </button>
          </div>

          {variants.length > 0 && (
            <div className="space-y-4">
              <h3 className="text-lg font-semibold">ترکیب‌ها</h3>
              {variants.map((variant, index) => (
                <div
                  key={index}
                  className="grid grid-cols-3 items-center gap-4 border p-2 rounded"
                >
                  <span>{variant.combination}</span>
                  <input
                    type="number"
                    placeholder="قیمت"
                    className="border px-2 py-1"
                    value={variant.price}
                    onChange={(e) =>
                      handleVariantChange(index, "price", e.target.value)
                    }
                  />
                  <input
                    type="number"
                    placeholder="موجودی"
                    className="border px-2 py-1"
                    value={variant.stock}
                    onChange={(e) =>
                      handleVariantChange(index, "stock", e.target.value)
                    }
                  />
                </div>
              ))}
            </div>
          )}
        </div> */}

        <div className="w-full px-3 mb-10">
          <Label>محتوای صفحه</Label>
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

export default AddProductForm;
