'use client';

import { useRouter, useSearchParams } from 'next/navigation';
import { useTransition, useState } from 'react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Search, X, Filter, Calendar } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import DatePicker from 'react-multi-date-picker';
import persian from 'react-date-object/calendars/persian';
import persian_fa from 'react-date-object/locales/persian_fa';
import gregorian from 'react-date-object/calendars/gregorian';
import DateObject from 'react-date-object';
import 'react-multi-date-picker/styles/colors/green.css';
import { format as formatJalali } from 'date-fns-jalali';

const OrdersFilters = () => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [isPending, startTransition] = useTransition();

  // State برای فیلترها
  const [search, setSearch] = useState(searchParams.get('search') || '');
  const [orderStatuses, setOrderStatuses] = useState<string[]>(
    searchParams.get('orderStatus') ? searchParams.get('orderStatus')!.split(',') : [],
  );
  const [startDate, setStartDate] = useState(searchParams.get('startDate') || '');
  const [endDate, setEndDate] = useState(searchParams.get('endDate') || '');

  // دکمه اعمال فیلتر
  const handleApplyFilters = () => {
    startTransition(() => {
      const params = new URLSearchParams();

      if (search) params.set('search', search);
      if (orderStatuses.length > 0) params.set('orderStatus', orderStatuses.join(','));
      if (startDate) params.set('startDate', startDate);
      if (endDate) params.set('endDate', endDate);

      router.push(`/admin/orders?${params.toString()}`);
    });
  };

  // دکمه پاک کردن فیلترها
  const handleClearFilters = () => {
    setSearch('');
    setOrderStatuses([]);
    setStartDate('');
    setEndDate('');

    startTransition(() => {
      router.push('/admin/orders');
    });
  };

  // Toggle وضعیت سفارش
  const toggleStatus = (status: string) => {
    setOrderStatuses((prev) =>
      prev.includes(status) ? prev.filter((s) => s !== status) : [...prev, status],
    );
  };

  // اعمال فیلتر با Enter
  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleApplyFilters();
    }
  };

  return (
    <Card className="mb-6">
      <CardContent className="pt-6">
        <div className="flex items-center gap-2 mb-4">
          <Filter className="h-5 w-5 text-slate-600" />
          <h3 className="font-bold text-lg">فیلترها و جستجو</h3>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
          {/* جستجو */}
          <div className="lg:col-span-3">
            <div className="relative">
              <Search className="absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
              <Input
                placeholder="جستجو: نام، موبایل، کد پیگیری..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                onKeyDown={handleKeyDown}
                className="pr-10 h-10"
              />
            </div>
          </div>

          {/* وضعیت سفارش - Multi Select */}
          <div className="lg:col-span-3">
            <div className="relative group">
              <p className="border rounded-md py-2 px-3 text-neutral-600 text-sm font-medium bg-white cursor-default">
                وضعیت سفارش
              </p>
              <div className="absolute top-full start-0 w-full border rounded-md rounded-t-none border-t-0 shadow-sm max-h-[200px] hidden group-hover:block overflow-y-auto bg-white">
                {[
                  { value: 'PENDING', label: 'در انتظار پرداخت' },
                  { value: 'CONFIRMED', label: 'تایید شده' },
                  { value: 'PROCESSING', label: 'در حال پردازش' },
                  { value: 'SHIPPED', label: 'ارسال شده' },
                  { value: 'DELIVERED', label: 'تحویل داده شده' },
                  { value: 'CANCELLED', label: 'لغو شده' },
                  { value: 'RETURNED', label: 'مرجوع شده' },
                ].map((status) => (
                  <label
                    key={status.value}
                    className="flex items-center gap-2 cursor-pointer hover:bg-gray-50 p-2 rounded transition-colors"
                  >
                    <input
                      type="checkbox"
                      checked={orderStatuses.includes(status.value)}
                      onChange={() => toggleStatus(status.value)}
                      className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                    />
                    <span className="text-sm">{status.label}</span>
                  </label>
                ))}
              </div>
            </div>
          </div>

          {/* تاریخ شروع */}
          <div className="lg:col-span-3">
            <div className="relative" style={{ direction: 'rtl' }}>
              <DatePicker
                value={
                  startDate
                    ? new DateObject(new Date(startDate))
                        .convert(persian, persian_fa)
                        .format('YYYY/MM/DD')
                    : ''
                }
                // eslint-disable-next-line @typescript-eslint/no-explicit-any
                onChange={(date: any) => {
                  if (date) {
                    // تبدیل DateObject شمسی به میلادی
                    const gregorianDate = new DateObject(date).convert(gregorian).toDate();
                    const isoDate = gregorianDate.toISOString().split('T')[0];
                    setStartDate(isoDate);
                  } else {
                    setStartDate('');
                  }
                }}
                calendar={persian}
                locale={persian_fa}
                calendarPosition="bottom-right"
                placeholder="از تاریخ"
                format="YYYY/MM/DD"
                inputClass="w-full h-10 px-3 pr-10 border rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                containerClassName="w-full"
              />
              <Calendar className="absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400 pointer-events-none z-10" />
            </div>
          </div>

          {/* تاریخ پایان */}
          <div className="lg:col-span-3">
            <div className="relative" style={{ direction: 'rtl' }}>
              <DatePicker
                value={
                  endDate
                    ? new DateObject(new Date(endDate))
                        .convert(persian, persian_fa)
                        .format('YYYY/MM/DD')
                    : ''
                }
                // eslint-disable-next-line @typescript-eslint/no-explicit-any
                onChange={(date: any) => {
                  if (date) {
                    // تبدیل DateObject شمسی به میلادی
                    const gregorianDate = new DateObject(date).convert(gregorian).toDate();
                    const isoDate = gregorianDate.toISOString().split('T')[0];
                    setEndDate(isoDate);
                  } else {
                    setEndDate('');
                  }
                }}
                calendar={persian}
                locale={persian_fa}
                calendarPosition="bottom-right"
                placeholder="تا تاریخ"
                format="YYYY/MM/DD"
                inputClass="w-full h-10 px-3 pr-10 border rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                containerClassName="w-full"
              />
              <Calendar className="absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400 pointer-events-none z-10" />
            </div>
          </div>
        </div>

        {/* دکمه‌های اعمال و پاک کردن */}
        <div className="flex items-center gap-2 mt-4">
          <Button
            onClick={handleApplyFilters}
            disabled={isPending}
            className="bg-blue-600 hover:bg-blue-700"
          >
            <Search className="h-4 w-4 me-2" />
            اعمال فیلتر
          </Button>

          <Button onClick={handleClearFilters} variant="outline" disabled={isPending}>
            <X className="h-4 w-4 me-2" />
            پاک کردن فیلترها
          </Button>

          {isPending && <span className="text-sm text-gray-500">در حال بارگذاری...</span>}
        </div>

        {/* نمایش فیلترهای فعال */}
        {(search || orderStatuses.length > 0 || startDate || endDate) && (
          <div className="mt-4 pt-4 border-t">
            <p className="text-sm text-gray-600 mb-2">فیلترهای فعال:</p>
            <div className="flex flex-wrap gap-2">
              {search && (
                <span className="inline-flex items-center px-3 py-1 rounded-full text-sm bg-blue-100 text-blue-800">
                  جستجو: {search}
                </span>
              )}
              {orderStatuses.map((status) => (
                <span
                  key={status}
                  className="inline-flex items-center px-3 py-1 rounded-full text-sm bg-green-100 text-green-800"
                >
                  {getStatusLabel(status)}
                </span>
              ))}
              {startDate && (
                <span className="inline-flex items-center px-3 py-1 rounded-full text-sm bg-purple-100 text-purple-800">
                  از: {formatJalali(new Date(startDate), 'yyyy/MM/dd')}
                </span>
              )}
              {endDate && (
                <span className="inline-flex items-center px-3 py-1 rounded-full text-sm bg-purple-100 text-purple-800">
                  تا: {formatJalali(new Date(endDate), 'yyyy/MM/dd')}
                </span>
              )}
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
};

// تابع کمکی برای برچسب وضعیت
const getStatusLabel = (status: string): string => {
  const labels: { [key: string]: string } = {
    PENDING: 'در انتظار پرداخت',
    CONFIRMED: 'تایید شده',
    PROCESSING: 'در حال پردازش',
    SHIPPED: 'ارسال شده',
    DELIVERED: 'تحویل داده شده',
    CANCELLED: 'لغو شده',
    RETURNED: 'مرجوع شده',
  };
  return labels[status] || status;
};

export default OrdersFilters;
