export const dynamic = 'force-dynamic';

import { GetProvinces } from '@/actions/general';
import MyAccountTabs from './_components/MyAccountTabs';
import BuyerLayout from '@/layouts/BuyerLayout';
import { GetUserOrders } from '@/actions/user/orders';
import { GetUserAddresses } from '@/actions/user/address';
import { GetDashboardData } from '@/actions/user/profile';

export default async function MyAccountPage() {
  const { provinces } = await GetProvinces();
  const orders = await GetUserOrders();
  const userAddresses = await GetUserAddresses();
  const dashboardData = await GetDashboardData();

  return (
    <BuyerLayout>
      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-gray-900 mb-2">حساب کاربری من</h1>
          <p className="text-gray-600">مدیریت حساب کاربری و سفارشات خود</p>
        </div>

        <MyAccountTabs
          provinces={provinces || []}
          orders={orders?.data || []}
          addresses={userAddresses?.data || []}
          tickets={[]}
          dashboardData={
            dashboardData?.data ?? { totalOrders: 0, totalAddresses: 0, totalTickets: 0 }
          }
        />
      </div>
    </BuyerLayout>
  );
}
