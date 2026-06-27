'use client';

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { User, Package, MapPin, MessageCircle, Settings, LogOut } from 'lucide-react';
import Dashboard from './Dashboard';
import OrdersList from './orders/OrdersList';
import AddressList from './address/AddressList';
import TicketsList from './ticket/TicketsList';
import AccountSettings from './AccountSettings';
import { deleteCookieByKey } from '@/actions/cookie';
import { toast } from '@/hooks/use-toast';
import { useRouter } from 'next/navigation';
import { IProvinceSchema } from '@/interfaces/IGeneral';
import { ITicket, IUserOrders } from '@/interfaces/IUser';
import { IUserAddress } from '@/interfaces/IUser';

interface IProps {
  provinces: IProvinceSchema[];
  orders: IUserOrders[];
  addresses: IUserAddress[];
  tickets: ITicket[];
  dashboardData: {
    totalOrders: number;
    totalAddresses: number;
    totalTickets: number;
  };
}

export default function MyAccountTabs({
  provinces,
  orders,
  addresses,
  tickets,
  dashboardData,
}: IProps) {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState('dashboard');

  const onLogout = async () => {
    await deleteCookieByKey('token');
    toast({
      variant: 'success',
      title: 'با موفقیت خارج شدید!',
    });
    router.push('/');
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
      {/* Sidebar Navigation */}
      <div className="lg:col-span-1">
        <Card>
          <CardHeader className="hidden sm:flex">
            <CardTitle className="text-lg">منوی حساب کاربری</CardTitle>
          </CardHeader>
          <CardContent className="p-0">
            <nav className="space-y-1">
              <button
                onClick={() => setActiveTab('dashboard')}
                className={`w-full flex items-center gap-3 px-4 py-3 text-right hover:bg-gray-50 transition-colors ${
                  activeTab === 'dashboard'
                    ? 'bg-blue-50 text-blue-600 border-r-2 border-blue-600'
                    : 'text-gray-700'
                }`}
              >
                <User className="w-5 h-5" />
                داشبورد
              </button>

              <button
                onClick={() => setActiveTab('orders')}
                className={`w-full flex items-center gap-3 px-4 py-3 text-right hover:bg-gray-50 transition-colors ${
                  activeTab === 'orders'
                    ? 'bg-blue-50 text-blue-600 border-r-2 border-blue-600'
                    : 'text-gray-700'
                }`}
              >
                <Package className="w-5 h-5" />
                سفارشات من
              </button>

              <button
                onClick={() => setActiveTab('addresses')}
                className={`w-full flex items-center gap-3 px-4 py-3 text-right hover:bg-gray-50 transition-colors ${
                  activeTab === 'addresses'
                    ? 'bg-blue-50 text-blue-600 border-r-2 border-blue-600'
                    : 'text-gray-700'
                }`}
              >
                <MapPin className="w-5 h-5" />
                آدرس‌های من
              </button>

              <button
                onClick={() => setActiveTab('tickets')}
                className={`w-full flex items-center gap-3 px-4 py-3 text-right hover:bg-gray-50 transition-colors ${
                  activeTab === 'tickets'
                    ? 'bg-blue-50 text-blue-600 border-r-2 border-blue-600'
                    : 'text-gray-700'
                }`}
              >
                <MessageCircle className="w-5 h-5" />
                تیکت و پشتیبانی
              </button>

              <button
                onClick={() => setActiveTab('settings')}
                className={`w-full flex items-center gap-3 px-4 py-3 text-right hover:bg-gray-50 transition-colors ${
                  activeTab === 'settings'
                    ? 'bg-blue-50 text-blue-600 border-r-2 border-blue-600'
                    : 'text-gray-700'
                }`}
              >
                <Settings className="w-5 h-5" />
                تنظیمات حساب
              </button>

              <button
                onClick={onLogout}
                className={`w-full flex items-center gap-3 px-4 py-3 text-right hover:bg-gray-50 transition-colors text-gray-700`}
              >
                <LogOut className="w-5 h-5" />
                خروج
              </button>
            </nav>
          </CardContent>
        </Card>
      </div>

      {/* Main Content */}
      <div className="lg:col-span-3">
        {activeTab === 'dashboard' && <Dashboard dashboardData={dashboardData} />}
        {activeTab === 'orders' && <OrdersList orders={orders} />}
        {activeTab === 'addresses' && <AddressList provinces={provinces} addresses={addresses} />}
        {activeTab === 'tickets' && <TicketsList tickets={tickets} />}
        {activeTab === 'settings' && <AccountSettings />}
      </div>
    </div>
  );
}
