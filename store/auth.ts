import { create } from 'zustand';

type IParameters = {
  currentStep: 'login' | 'verify';
  keptMobile: string | null;
};

interface IAuthVariables {
  authStep: IParameters;
  setAuthStep: (value: IParameters) => void;
}

export const useAuthStore = create<IAuthVariables>((set) => ({
  authStep: {
    currentStep: 'login',
    keptMobile: null,
  },
  setAuthStep: (value: IParameters) =>
    set((state) => ({
      authStep: {
        ...state.authStep,
        ...value,
      },
    })),
}));
