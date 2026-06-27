'use client';

import Image from 'next/image';
import { useState, useMemo, JSX } from 'react';
import { Award, List, MessageSquare, Smile, Star, Truck } from 'lucide-react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { DateToYearJalali } from '@/utils/dateToJalali';
import ShowComments from '@/components/comment/ShowComments';
import { GallerySwiper } from './GallerySwiper';
import type { IProductSingle } from '@/interfaces/IProduct';
import { toPersianNumbers } from '@/utils/toPersianNumbers';
import ProductVariantSelector from './ProductVariantSelector';
import { formatRialToToman } from '@/utils/formatRialToToman';
import AddToCartBtn from './AddToCartBtn';
import { parseVariants, parseAttributes } from '@/utils/VarientHelper';
import type { IVariant } from '@/utils/VarientHelper';

interface TechnicalInfo {
  key: string;
  value: string;
}

export default function ProductContent({ product }: { product: IProductSingle }): JSX.Element {
  const [selectedVariant, setSelectedVariant] = useState<IVariant | null>(null);
  console.log(product);

  const variants = useMemo(() => {
    return parseVariants(product.variants);
  }, [product.variants]);

  const attributes = useMemo(() => {
    return parseAttributes(product.productAttributes || []);
  }, [product.productAttributes]);

  const technicalInfo = (product.technicalInfo as unknown as TechnicalInfo[] | null) || [];

  const mainImage = selectedVariant?.image || product.thumbnail;
  const galleryItems = useMemo(() => {
    const items = [mainImage, ...product.gallery];
    return Array.from(new Set(items.filter(Boolean)));
  }, [mainImage, product.gallery]);

  const finalPrice = selectedVariant
    ? typeof selectedVariant.price === 'string'
      ? parseFloat(selectedVariant.price)
      : selectedVariant.price
    : product.currentPrice;

  const finalOldPrice = selectedVariant
    ? selectedVariant.oldPrice
      ? typeof selectedVariant.oldPrice === 'string'
        ? parseFloat(selectedVariant.oldPrice)
        : selectedVariant.oldPrice
      : null
    : product.oldPrice;

  const formattedOldPrice = finalOldPrice
    ? toPersianNumbers(formatRialToToman(finalOldPrice))
    : null;
  const formattedCurrentPrice = toPersianNumbers(formatRialToToman(finalPrice));

  const discountPercentage =
    finalOldPrice && finalOldPrice > finalPrice
      ? ((finalOldPrice - finalPrice) / finalOldPrice) * 100
      : 0;
  const roundedDiscount = Math.round(discountPercentage);

  const isAvailable = selectedVariant ? selectedVariant.stock > 0 : product.isAvailable;

  const hasVariants = variants.length > 0 && attributes.length > 0;

  return (
    <div className="grid md:grid-cols-3 gap-10">
      <div className="md:col-span-2">
        <div className="grid md:grid-cols-2 gap-6">
          {/* Product Images */}
          {product.gallery.length ? (
            <GallerySwiper images={galleryItems as string[]} aparatVideo={product.aparatVideo} />
          ) : (
            <div>
              <Image
                className="w-full aspect-square object-cover object-center rounded-xl"
                src={mainImage || '/images/about/placeholder.svg'}
                height={400}
                width={400}
                alt={product.googleTitle || product.title}
                title={product.googleTitle || product.title}
                priority
              />
            </div>
          )}

          {/* Product Info */}
          <div>
            <h1 className="text-xl md:text-2xl font-bold mb-4">{product.title}</h1>

            {/* Rating and Date */}
            <div className="flex flex-row md:flex-col gap-3 mb-6">
              <div className="flex items-center">
                <div className="flex items-center">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <Star key={star} size={16} className="text-yellow-400" fill="currentColor" />
                  ))}
                </div>
                <span className="ms-2 text-xs sm:text-sm text-gray-600">
                  ({toPersianNumbers(product._count.comments.toString())} نظر)
                </span>
              </div>
              <p className="mb-0 text-gray-600 text-xs sm:text-xs">
                آخرین بروزرسانی: {DateToYearJalali({ date: product.updatedAt })}
              </p>
            </div>

            {/* Description */}
            <p className="text-sm text-justify leading-relaxed mb-6">{product.description}</p>

            {/* Variant Selector */}
            {hasVariants && (
              <div className="mb-6">
                <ProductVariantSelector
                  variants={variants}
                  attributes={attributes}
                  onVariantChange={setSelectedVariant}
                />
              </div>
            )}

            {/* Stock Indicator */}
            {selectedVariant && selectedVariant.stock > 0 && (
              <div className="bg-emerald-50 border border-emerald-200 rounded-lg p-3 mb-4">
                <p className="text-sm text-emerald-700">
                  موجودی:{' '}
                  <span className="font-bold">
                    {toPersianNumbers(selectedVariant.stock.toString())}
                  </span>{' '}
                  عدد
                </p>
              </div>
            )}

            {/* Features */}
            <div className="flex items-center gap-4 mt-6 text-sm">
              <p className="inline-flex flex-col justify-center items-center gap-2 bg-white w-full rounded-3xl shadow-xl min-h-24">
                <Truck size={20} className="text-green-500" />
                ارسال سریع
              </p>
              <p className="inline-flex flex-col justify-center items-center gap-2 bg-white w-full rounded-3xl shadow-xl min-h-24">
                <MessageSquare size={20} className="text-blue-500" />
                {product._count.comments} نظر
              </p>
              <p className="inline-flex flex-col justify-center items-center gap-2 bg-white w-full rounded-3xl shadow-xl min-h-24">
                <Star size={20} className="text-primary" />
                محصول اصل
              </p>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <Tabs defaultValue="description" className="mt-8 md:mt-12">
          <TabsList className="sticky top-0 grid w-full grid-cols-3">
            <TabsTrigger value="description">توضیحات</TabsTrigger>
            <TabsTrigger value="specifications">مشخصات فنی</TabsTrigger>
            <TabsTrigger value="comments">نظرات کاربران</TabsTrigger>
          </TabsList>

          <TabsContent value="description" className="mt-4">
            {product.content ? (
              <div className="pageContent" dangerouslySetInnerHTML={{ __html: product.content }} />
            ) : (
              <p className="text-gray-500">توضیحات ثبت نشده است</p>
            )}
          </TabsContent>

          <TabsContent value="specifications" className="mt-4">
            {technicalInfo.length > 0 ? (
              <table className="w-full text-sm">
                <tbody>
                  {technicalInfo.map((item, idx) => (
                    <tr key={idx} className="border-b">
                      <td className="py-2 font-semibold">{item.key}</td>
                      <td className="py-2">{item.value}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            ) : (
              <p className="text-gray-500">مشخصات فنی ثبت نشده است</p>
            )}
          </TabsContent>

          <TabsContent value="comments" className="mt-4">
            <ShowComments productId={product.id} commentsData={product.comments || []} />
          </TabsContent>
        </Tabs>
      </div>

      {/* Sidebar */}
      <div className="md:col-span-1">
        <div className="bg-[#f3f3f3] border border-[#E5E5E5] rounded-3xl p-6 sticky top-4">
          {/* Product Info */}
          <div className="space-y-4 mb-6 text-neutral-500">
            {product.brand && (
              <div className="flex items-center gap-2">
                <Award size={18} className="text-[#FF8D28]" />
                <p className="text-sm mb-0">
                  <span className="font-semibold text-neutral-700 me-2">برند:</span>
                  {product.brand.title}
                </p>
              </div>
            )}
            <div className="flex items-center gap-2">
              <List size={18} className="text-blue-500" />
              <p className="text-sm mb-0">
                <span className="font-semibold text-neutral-700 me-2">دسته بندی:</span>
                {product.category?.title}
              </p>
            </div>
            <div className="flex items-center gap-2">
              <Smile size={18} className="text-primary" />
              <p className="text-sm mb-0">رضایت 98% خریداران</p>
            </div>
          </div>

          {/* Pricing Section */}
          {isAvailable ? (
            <div className="mb-6">
              {formattedOldPrice && roundedDiscount > 0 && (
                <div className="flex items-center justify-between mb-2">
                  <span className="text-gray-500 sm:text-base line-through inline-flex items-center gap-1 me-1">
                    {formattedOldPrice}
                    <svg width={15} height={15} fill="#6b7280" className="scale-125">
                      <use href="#toman" />
                    </svg>
                  </span>
                  <span className="bg-primary border-blue border-[3px] text-white text-sm font-bold py-1 px-3 rounded-full">
                    {toPersianNumbers(roundedDiscount.toString())}%
                  </span>
                </div>
              )}
              <div className="text-xl lg:text-2xl font-bold text-primary flex items-center gap-2">
                {formattedCurrentPrice}
                <svg width={15} height={15} fill="#fe5856" className="scale-150">
                  <use href="#toman" />
                </svg>
              </div>
            </div>
          ) : (
            <p className="text-base sm:text-lg font-bold text-rose-700 mb-6">ناموجود</p>
          )}

          {/* Add to Cart Button */}
          {isAvailable && (
            <AddToCartBtn
              productId={product.id}
              currentPrice={finalPrice}
              oldPrice={finalOldPrice}
              productName={product.title}
              thumbnail={mainImage || '/placeholder.svg'}
              selectedVariant={selectedVariant}
              hasVariants={hasVariants}
            />
          )}
        </div>
      </div>
    </div>
  );
}
