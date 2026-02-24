import { create } from 'zustand'
import type { CarrierId, DiscountMethod, SubscriptionType } from '@/types'

interface SelectionState {
  phoneId: string
  colorIndex: number
  storageIndex: number
  carrierId: CarrierId
  subscriptionType: SubscriptionType
  previousCarrier: CarrierId | 'mvno'
  planId: string
  discountMethod: DiscountMethod
  installmentMonths: number
  cardDiscount: boolean
  bundleDiscount: boolean
  setPhoneId: (id: string) => void
  setColorIndex: (i: number) => void
  setStorageIndex: (i: number) => void
  setCarrierId: (id: CarrierId) => void
  setSubscriptionType: (t: SubscriptionType) => void
  setPreviousCarrier: (c: CarrierId | 'mvno') => void
  setPlanId: (id: string) => void
  setDiscountMethod: (m: DiscountMethod) => void
  setInstallmentMonths: (m: number) => void
  setCardDiscount: (v: boolean) => void
  setBundleDiscount: (v: boolean) => void
  reset: () => void
}

const defaultState = {
  phoneId: '',
  colorIndex: 0,
  storageIndex: 0,
  carrierId: 'LGU' as CarrierId,
  subscriptionType: 'numberTransfer' as SubscriptionType,
  previousCarrier: 'mvno' as CarrierId | 'mvno',
  planId: '',
  discountMethod: 'commitment' as DiscountMethod,
  installmentMonths: 24,
  cardDiscount: false,
  bundleDiscount: false,
}

export const useSelectionStore = create<SelectionState>((set) => ({
  ...defaultState,
  setPhoneId: (phoneId) => set({ phoneId }),
  setColorIndex: (colorIndex) => set({ colorIndex }),
  setStorageIndex: (storageIndex) => set({ storageIndex }),
  setCarrierId: (carrierId) => set({ carrierId }),
  setSubscriptionType: (subscriptionType) => set({ subscriptionType }),
  setPreviousCarrier: (previousCarrier) => set({ previousCarrier }),
  setPlanId: (planId) => set({ planId }),
  setDiscountMethod: (discountMethod) => set({ discountMethod }),
  setInstallmentMonths: (installmentMonths) => set({ installmentMonths }),
  setCardDiscount: (cardDiscount) => set({ cardDiscount }),
  setBundleDiscount: (bundleDiscount) => set({ bundleDiscount }),
  reset: () => set(defaultState),
}))
