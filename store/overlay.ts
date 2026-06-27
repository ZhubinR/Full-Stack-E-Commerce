import { create } from 'zustand';

interface IOverlayStore {
  showOverlay: boolean;
  setShowOverlay: (value: boolean) => void;
}

export const useOverlayStore = create<IOverlayStore>((set) => ({
  showOverlay: false,
  setShowOverlay: (value: boolean) => set(() => ({ showOverlay: value })),
}));
