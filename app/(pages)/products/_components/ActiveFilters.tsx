'use client';

import { useRouter, useSearchParams } from 'next/navigation';
import { X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { toPersianNumbers } from '@/utils/toPersianNumbers';
import { formatRialToToman } from '@/utils/formatRialToToman';
import { IParentCategory } from '@/interfaces/ICategory';

interface IProps {
  categories: IParentCategory[];
}

export default function ActiveFilters({ categories }: IProps) {
  const router = useRouter();
  const searchParams = useSearchParams();

  const activeFilters: { key: string; label: string; value: string }[] = [];

  // Category filter
  const categoryId = searchParams.get('category');
  if (categoryId) {
    const category = categories.find((c) => c.id === categoryId);
    if (category) {
      activeFilters.push({
        key: 'category',
        label: 'دسته‌بندی',
        value: category.title,
      });
    }
  }

  // Price filters
  const minPrice = searchParams.get('minPrice');
  const maxPrice = searchParams.get('maxPrice');
  if (minPrice || maxPrice) {
    const priceLabel = `قیمت: ${minPrice ? toPersianNumbers(formatRialToToman(Number(minPrice))) : '۰'} - ${maxPrice ? toPersianNumbers(formatRialToToman(Number(maxPrice))) : '∞'} تومان`;
    activeFilters.push({
      key: 'price',
      label: 'محدوده قیمت',
      value: priceLabel,
    });
  }

  // Available filter
  if (searchParams.get('available') === 'true') {
    activeFilters.push({
      key: 'available',
      label: 'موجودی',
      value: 'فقط کالاهای موجود',
    });
  }

  // Discount filter
  if (searchParams.get('discount') === 'true') {
    activeFilters.push({
      key: 'discount',
      label: 'تخفیف',
      value: 'فقط کالاهای تخفیف‌دار',
    });
  }

  const removeFilter = (key: string) => {
    const params = new URLSearchParams(searchParams.toString());

    if (key === 'price') {
      params.delete('minPrice');
      params.delete('maxPrice');
    } else {
      params.delete(key);
    }

    params.delete('page');
    router.push(`/products?${params.toString()}`);
  };

  const clearAllFilters = () => {
    router.push('/products');
  };

  if (activeFilters.length === 0) return null;

  return (
    <div className="bg-white shadow-md rounded-2xl px-2 py-3 mb-6">
      <div className="flex items-center justify-between mb-3">
        <h3 className="font-base tex text-xs">فیلترهای اعمال شده:</h3>
        <Button
          variant="ghost"
          size="sm"
          onClick={clearAllFilters}
          className="text-xs text-red-500 hover:text-red-700 hover:bg-red-50"
        >
          <X size={10} className="inline-block" />
        </Button>
      </div>
      <div className="flex flex-wrap gap-2">
        {activeFilters.map((filter) => (
          <div
            key={filter.key}
            className="inline-flex w-full justify-between text-xs text-primary items-center gap-2 bg-primary/20 rounded-full px-3 py-1.5 text-sm"
          >
            <div>
              <span>{filter.label} : </span>
              <span> {filter.value} </span>
            </div>
            <button
              onClick={() => removeFilter(filter.key)}
              className="hover:bg-primary/30 rounded-full p-0.5 transition-colors"
            >
              <X size={11} className="text-gray-900" />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
