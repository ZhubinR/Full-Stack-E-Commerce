'use client';

import { useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { Switch } from '@/components/ui/switch';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Slider } from '@/components/ui/slider';
import { Button } from '@/components/ui/button';
import { IParentCategory } from '@/interfaces/ICategory';
import { toPersianNumbers } from '@/utils/toPersianNumbers';
import { formatRialToToman } from '@/utils/formatRialToToman';

interface IProps {
  categories: IParentCategory[];
  minPrice?: number;
  maxPrice?: number;
}

export default function ProductSidebar({ categories, minPrice = 0, maxPrice = 10000000 }: IProps) {
  const router = useRouter();
  const searchParams = useSearchParams();

  // States
  const [selectedCategory, setSelectedCategory] = useState<string | null>(
    searchParams.get('category'),
  );
  const [isAvailable, setIsAvailable] = useState(searchParams.get('available') === 'true');
  const [isDiscount, setIsDiscount] = useState(searchParams.get('discount') === 'true');
  const [priceRange, setPriceRange] = useState<[number, number]>([
    Number(searchParams.get('minPrice')) || minPrice,
    Number(searchParams.get('maxPrice')) || maxPrice,
  ]);

  // Update URL when filters change
  const updateFilters = () => {
    const params = new URLSearchParams(searchParams.toString());

    if (selectedCategory) {
      params.set('category', selectedCategory);
    } else {
      params.delete('category');
    }

    if (isAvailable) {
      params.set('available', 'true');
    } else {
      params.delete('available');
    }

    if (isDiscount) {
      params.set('discount', 'true');
    } else {
      params.delete('discount');
    }

    if (priceRange[0] > minPrice) {
      params.set('minPrice', priceRange[0].toString());
    } else {
      params.delete('minPrice');
    }

    if (priceRange[1] < maxPrice) {
      params.set('maxPrice', priceRange[1].toString());
    } else {
      params.delete('maxPrice');
    }

    params.delete('page');
    router.push(`/products?${params.toString()}`);
  };

  const handleCategoryClick = (categoryId: string) => {
    setSelectedCategory(selectedCategory === categoryId ? null : categoryId);
  };

  // const handleSliderChange = (value: number[]) => {
  //   if (value.length === 2) {
  //     setPriceRange([value[0], value[1]]);
  //   }
  // };

  const handlePriceInputChange = (type: 'min' | 'max', value: string) => {
    const numValue = Number(value.replace(/,/g, ''));
    if (isNaN(numValue)) return;

    if (type === 'min') {
      if (numValue <= priceRange[1]) {
        setPriceRange([numValue, priceRange[1]]);
      }
    } else {
      if (numValue >= priceRange[0]) {
        setPriceRange([priceRange[0], numValue]);
      }
    }
  };

  return (
    <div className="flex flex-col gap-5">
      {/* Categories */}
      <div className="shadow-xl rounded-2xl px-4 py-6 bg-white">
        <div className="flex items-center gap-2 mb-4">
          <span className="w-2 h-2 bg-primary inline-block rounded-full mr-2"></span>
          <h2 className="text-lg font-semibold mb-0">دسته‌بندی‌ها</h2>
        </div>
        <ul className="space-y-1">
          {categories.map((category) => (
            <li
              key={category.id}
              onClick={() => handleCategoryClick(category.id)}
              className={`py-2 px-4 rounded-lg cursor-pointer transition-all text-neutral-400 ${
                selectedCategory === category.id ? 'bg-[#F4F4F4] ' : 'hover:bg-gray-100'
              }`}
            >
              {category.title}
            </li>
          ))}
        </ul>
      </div>

      {/* Price Filter */}
      <div className="shadow-xl rounded-2xl px-4 py-6  bg-white">
        <div className="flex items-center gap-2 mb-4">
          <span className="w-2 h-2 bg-primary inline-block rounded-full mr-2"></span>
          <h2 className="text-lg font-semibold ">محدوده قیمت</h2>
        </div>

        <div className="space-y-6">
          {/* Range Slider */}
          <div className="px-2">
            <Slider
              value={priceRange}
              onValueChange={(value) => setPriceRange([value[0], value[1]])}
              max={maxPrice}
              min={minPrice}
              step={100000}
              minStepsBetweenThumbs={1} // این خط کلید اصلی داشتن دو دایره جداگانه است
              className="w-full"
            />
          </div>

          {/* Price Inputs */}
          <div className="flex flex-col gap-4">
            <div>
              <Label className="text-sm text-neutral-400 mb-1">محدودیت قیمت از</Label>
              <Input
                type="text"
                value={toPersianNumbers(formatRialToToman(priceRange[0]))}
                onChange={(e) => {
                  const value = e.target.value.replace(/[^\d]/g, '');
                  handlePriceInputChange('min', value);
                }}
                placeholder="حداقل"
                className="text-sm text-right"
              />
            </div>
            <div>
              <Label className="text-sm text-neutral-400 mb-1">محدودیت قیمت تا</Label>
              <Input
                type="text"
                value={toPersianNumbers(formatRialToToman(priceRange[1]))}
                onChange={(e) => {
                  const value = e.target.value.replace(/[^\d]/g, '');
                  handlePriceInputChange('max', value);
                }}
                placeholder="حداکثر"
                className="text-sm text-right"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Other Filters */}
      <div className="py-6">
        <div className="space-y-3 text-neutral-500">
          <div className="flex items-center  justify-between">
            <Label htmlFor="available" className="cursor-pointer">
              فقط کالاهای موجود
            </Label>
            <Switch id="available" checked={isAvailable} onCheckedChange={setIsAvailable} />
          </div>
          <div className="flex items-center justify-between">
            <Label htmlFor="discount" className="cursor-pointer">
              فقط کالاهای تخفیف‌دار
            </Label>
            <Switch id="discount" checked={isDiscount} onCheckedChange={setIsDiscount} />
          </div>
        </div>
      </div>

      {/* Apply Filters Button */}
      <Button onClick={updateFilters} className="w-full rounded-full bg-primary" size="lg">
        اعمال فیلترها
      </Button>
    </div>
  );
}
