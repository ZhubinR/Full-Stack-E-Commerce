import { create } from 'zustand';

interface IHeaderStore {
  showMobileMenu: boolean;
  setShowMobileMenu: (value: boolean) => void;

  showCartAside: boolean;
  setShowCartAside: (value: boolean) => void;
}

export const useHeaderStore = create<IHeaderStore>((set) => ({
  showMobileMenu: false,
  setShowMobileMenu: (value: boolean) => set(() => ({ showMobileMenu: value })),

  showCartAside: false,
  setShowCartAside: (value: boolean) => set(() => ({ showCartAside: value })),
}));
