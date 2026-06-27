'use client';

import { useState, useTransition } from 'react';
import RevenueChart from './RevenueChart';
import { AdminGetRevenueData } from '@/actions/admin/dashboard';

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
}

const RevenueChartWrapper = ({ initialData }: IProps) => {
  const [data, setData] = useState<RevenueData>(initialData);
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const [isPending, startTransition] = useTransition();

  const handlePeriodChange = async (period: '1week' | '1month' | '3months' | '6months') => {
    startTransition(async () => {
      const result = await AdminGetRevenueData(period);
      if (result.success && result.data) {
        setData(result.data);
      }
    });
  };

  return <RevenueChart initialData={data} onPeriodChange={handlePeriodChange} />;
};

export default RevenueChartWrapper;
