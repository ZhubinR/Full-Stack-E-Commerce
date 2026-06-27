'use client';

import { useState } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';
import { toPersianNumbers } from '@/utils/toPersianNumbers';
import { format } from 'date-fns-jalali';

interface ChartDataPoint {
  date: string;
  revenue: number;
  orders: number;
}

interface RevenueData {
  totalRevenue: number;
  totalOrders: number;
  chartData: ChartDataPoint[];
  period: string;
}

interface IProps {
  initialData: RevenueData;
  onPeriodChange: (period: '1week' | '1month' | '3months' | '6months') => Promise<void>;
}

const RevenueChart = ({ initialData, onPeriodChange }: IProps) => {
  const [period, setPeriod] = useState<'1week' | '1month' | '3months' | '6months'>('1month');
  const [isLoading, setIsLoading] = useState(false);

  const handlePeriodChange = async (newPeriod: '1week' | '1month' | '3months' | '6months') => {
    setIsLoading(true);
    setPeriod(newPeriod);
    await onPeriodChange(newPeriod);
    setIsLoading(false);
  };

  // فرمت تاریخ برای نمایش
  const formatDate = (dateStr: string) => {
    try {
      const date = new Date(dateStr);
      return format(date, 'dd MMM');
    } catch {
      return dateStr;
    }
  };

  // فرمت عدد با جداکننده هزارگان
  const formatNumber = (num: number) => {
    return toPersianNumbers(num.toLocaleString('fa-IR'));
  };

  // Custom Tooltip
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const CustomTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white p-3 border rounded-lg shadow-lg">
          <p className="font-bold mb-2">{formatDate(payload[0].payload.date)}</p>
          <p className="text-sm text-blue-600">درآمد: {formatNumber(payload[0].value)} ریال</p>
          <p className="text-sm text-green-600">
            سفارشات: {toPersianNumbers(payload[0].payload.orders)}
          </p>
        </div>
      );
    }
    return null;
  };

  return (
    <Card>
      <CardContent className="pt-6">
        <div className="flex items-center justify-between mb-6">
          <div>
            <p className="font-bold text-lg mb-1">چارت درآمد و فروش</p>
            <p className="text-sm text-slate-600">
              کل درآمد:{' '}
              <span className="font-bold text-blue-600">
                {formatNumber(initialData.totalRevenue)}
              </span>{' '}
              ریال
              {' • '}
              سفارشات:{' '}
              <span className="font-bold text-green-600">
                {toPersianNumbers(initialData.totalOrders)}
              </span>
            </p>
          </div>

          <Select value={period} onValueChange={handlePeriodChange}>
            <SelectTrigger className="w-[180px]" dir="rtl">
              <SelectValue placeholder="انتخاب بازه زمانی" />
            </SelectTrigger>
            <SelectContent dir="rtl">
              <SelectItem value="1week">۱ هفته قبل</SelectItem>
              <SelectItem value="1month">۱ ماه قبل</SelectItem>
              <SelectItem value="3months">۳ ماه قبل</SelectItem>
              <SelectItem value="6months">۶ ماه قبل</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {isLoading ? (
          <div className="h-[300px] flex items-center justify-center">
            <p className="text-slate-500">در حال بارگذاری...</p>
          </div>
        ) : initialData.chartData.length === 0 ? (
          <div className="h-[300px] flex items-center justify-center">
            <p className="text-slate-500">داده‌ای برای نمایش وجود ندارد</p>
          </div>
        ) : (
          <ResponsiveContainer width="100%" height={300}>
            <LineChart
              data={initialData.chartData}
              margin={{ top: 5, right: 30, left: 20, bottom: 5 }}
            >
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="date" tickFormatter={formatDate} style={{ fontSize: '12px' }} />
              <YAxis tickFormatter={(value) => formatNumber(value)} style={{ fontSize: '12px' }} />
              <Tooltip content={<CustomTooltip />} />
              <Legend
                formatter={(value) => (value === 'revenue' ? 'درآمد (ریال)' : 'تعداد سفارشات')}
                wrapperStyle={{ fontSize: '14px' }}
              />
              <Line
                type="monotone"
                dataKey="revenue"
                stroke="#3b82f6"
                strokeWidth={2}
                dot={{ fill: '#3b82f6', r: 4 }}
                activeDot={{ r: 6 }}
              />
            </LineChart>
          </ResponsiveContainer>
        )}
      </CardContent>
    </Card>
  );
};

export default RevenueChart;
