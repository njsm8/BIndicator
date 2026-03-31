import { create } from 'zustand';

interface AppState {
  walletBalance: number;
  baseBalance: number;
  loyaltyPoints: number;
  cardNumber: string;
  selectedDestination: string;
  activeTab: 'RECHARGE_' | 'AUTO-PAY';
  setDestination: (dest: string) => void;
  setActiveTab: (tab: 'RECHARGE_' | 'AUTO-PAY') => void;
  rechargeWallet: (amount: number) => void;
}

export const useStore = create<AppState>((set) => ({
  walletBalance: 450.0,
  baseBalance: 412.5,
  loyaltyPoints: 37.5,
  cardNumber: '8002 4410 9923',
  selectedDestination: 'INDIRANAGAR',
  activeTab: 'RECHARGE_',
  setDestination: (dest) => set({ selectedDestination: dest }),
  setActiveTab: (tab) => set({ activeTab: tab }),
  rechargeWallet: (amount) =>
    set((state) => ({
      walletBalance: state.walletBalance + amount,
      baseBalance: state.baseBalance + amount,
    })),
}));
