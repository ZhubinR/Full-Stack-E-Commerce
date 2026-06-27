import { toPersianNumbers } from '@/utils/toPersianNumbers';

interface ProductsHeaderProps {
  totalCount: number;
  currentPage: number;
  itemsPerPage: number;
}

export default function ProductsHeader({
  totalCount,
  currentPage,
  itemsPerPage,
}: ProductsHeaderProps) {
  const startItem = (currentPage - 1) * itemsPerPage + 1;
  const endItem = Math.min(currentPage * itemsPerPage, totalCount);

  return (
    <div className="flex items-center justify-between mb-6 p-4 bg-gray-50 rounded-lg">
      <div className="text-sm text-gray-600">
        نمایش {toPersianNumbers(startItem.toString())} تا {toPersianNumbers(endItem.toString())} از{' '}
        {toPersianNumbers(totalCount.toString())} محصول
      </div>
      <div className="text-sm text-gray-500">صفحه {toPersianNumbers(currentPage.toString())}</div>
    </div>
  );
}
