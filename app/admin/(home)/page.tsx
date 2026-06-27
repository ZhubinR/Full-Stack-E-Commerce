export const dynamic = 'force-dynamic';

import AdminLayout from '@/layouts/AdminLayout';
import AdminStatus from './_components/AdminStatus';
import AdminPageTitle from '@/components/admin/AdminPageTitle';
import { AdminGetStatus, AdminGetRevenueData } from '@/actions/admin/dashboard';
import { Metadata } from 'next';
import RevenueChartWrapper from './_components/RevenueChartWrapper';

export const metadata: Metadata = {
  title: 'داشبورد |‌ دختری',
};

const AdminPage = async () => {
  const status = await AdminGetStatus();
  const revenueData = await AdminGetRevenueData('1month');

  return (
    <AdminLayout>
      <AdminPageTitle title="داشبورد" description="سلام ادمین! به داشبورد دختری خوش آمدید" />

      <AdminStatus
        orders={status?.orders || []}
        counts={{
          articles: status?.counts?.articles || 0,
          categories: status?.counts?.categories || 0,
          comments: status?.counts?.comments || 0,
          products: status?.counts?.products || 0,
        }}
      />

      {/* چارت درآمد */}
      {revenueData.success && revenueData.data && (
        <div className="mt-6">
          <RevenueChartWrapper initialData={revenueData.data} />
        </div>
      )}
    </AdminLayout>
  );
};

export default AdminPage;
