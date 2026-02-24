export type CarrierId = 'SKT' | 'KT' | 'LGU'
export type SubscriptionType = 'numberTransfer' | 'deviceChange'
export type DiscountMethod = 'subsidy' | 'commitment'
export type PhoneBrand = 'samsung' | 'apple'
export type PhoneCategory = 'galaxy' | 'iphone'

export interface PhoneColor {
  name: string
  hex: string
}

export interface StorageOption {
  size: string
  retailPrice: number
}

export interface Phone {
  id: string
  name: string
  brand: PhoneBrand
  category: PhoneCategory
  colors: PhoneColor[]
  storageOptions: StorageOption[]
  badges: string[]
  promotionText: string
}

export interface Plan {
  id: string
  carrierId: CarrierId
  name: string
  monthlyFee: number
  benefits: string[]
}

export interface SubsidyEntry {
  phoneId: string
  carrierId: CarrierId
  planId: string
  subscriptionType: SubscriptionType
  carrierSubsidy: number
  shopDiscount: number
}

export interface PriceCalculationInput {
  retailPrice: number
  carrierSubsidy: number
  shopDiscount: number
  discountMethod: DiscountMethod
  monthlyFee: number
  installmentMonths: number
}

export interface PriceCalculationResult {
  retailPrice: number
  carrierSubsidy: number
  additionalSubsidy: number
  shopDiscount: number
  commitmentDiscount: number
  commitmentDiscountMonthly: number
  installmentPrincipal: number
  installmentInterest: number
  monthlyInstallment: number
  monthlyCommunication: number
  monthlyTotal: number
}

export interface SelectionState {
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
}

export interface OrderFormData {
  name: string
  phone: string
  birthDate: string
  address: string
  addressDetail: string
  agreeTerms: boolean
  agreePrivacy: boolean
}
