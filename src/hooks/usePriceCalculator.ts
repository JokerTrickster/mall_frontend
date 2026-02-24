import { useMemo } from 'react'
import type { PriceCalculationResult, DiscountMethod } from '@/types'
import { calculatePrice } from '@/utils/priceCalculator'

interface UsePriceCalculatorParams {
  retailPrice: number
  carrierSubsidy: number
  shopDiscount: number
  discountMethod: DiscountMethod
  monthlyFee: number
  installmentMonths: number
}

export function usePriceCalculator(params: UsePriceCalculatorParams): PriceCalculationResult {
  return useMemo(() => calculatePrice(params), [
    params.retailPrice,
    params.carrierSubsidy,
    params.shopDiscount,
    params.discountMethod,
    params.monthlyFee,
    params.installmentMonths,
  ])
}
