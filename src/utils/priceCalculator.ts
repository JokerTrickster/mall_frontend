import type { PriceCalculationInput, PriceCalculationResult } from '@/types'

const ANNUAL_INTEREST_RATE = 0.059

export function calculatePrice(input: PriceCalculationInput): PriceCalculationResult {
  const {
    retailPrice,
    carrierSubsidy,
    shopDiscount,
    discountMethod,
    monthlyFee,
    installmentMonths,
  } = input

  let installmentPrincipal: number
  let commitmentDiscount = 0
  let commitmentDiscountMonthly = 0
  let additionalSubsidy = 0
  let monthlyCommunication: number

  if (discountMethod === 'subsidy') {
    additionalSubsidy = Math.round(carrierSubsidy * 0.15)
    installmentPrincipal = retailPrice - carrierSubsidy - additionalSubsidy - shopDiscount
    monthlyCommunication = monthlyFee
  } else {
    commitmentDiscountMonthly = Math.round(monthlyFee * 0.25)
    commitmentDiscount = commitmentDiscountMonthly * installmentMonths
    installmentPrincipal = retailPrice - shopDiscount
    monthlyCommunication = monthlyFee - commitmentDiscountMonthly
  }

  installmentPrincipal = Math.max(0, installmentPrincipal)

  const installmentInterest = Math.round(
    (installmentPrincipal * ANNUAL_INTEREST_RATE * (installmentMonths + 1)) / (2 * 12),
  )

  const monthlyInstallment = Math.round(
    (installmentPrincipal + installmentInterest) / installmentMonths,
  )

  const monthlyTotal = monthlyInstallment + monthlyCommunication

  return {
    retailPrice,
    carrierSubsidy: discountMethod === 'subsidy' ? carrierSubsidy : 0,
    additionalSubsidy,
    shopDiscount,
    commitmentDiscount,
    commitmentDiscountMonthly,
    installmentPrincipal,
    installmentInterest,
    monthlyInstallment,
    monthlyCommunication,
    monthlyTotal,
  }
}
