import { AdminGetOrdersCount } from '@/actions/admin/dashboard';
import { create } from 'zustand';

interface IAdminStore {
  sidebarOrdersCount: number;
  fetchOrdersCount: () => void;
}

export const useAdminStore = create<IAdminStore>((set, get) => ({
  sidebarOrdersCount: 0,
  fetchOrdersCount: async () => {
    // set({ loading: true });
    const response = await AdminGetOrdersCount();
    set({ sidebarOrdersCount: response?.ordersCount || 0 });
  },
}));
