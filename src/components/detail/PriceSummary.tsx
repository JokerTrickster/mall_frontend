import { useState } from 'react'
import type { PriceCalculationResult, DiscountMethod } from '@/types'
import { formatPrice } from '@/utils/formatters'

interface Props {
  result: PriceCalculationResult
  discountMethod: DiscountMethod
  planName: string
  installmentMonths: number
}

export default function PriceSummary({ result, discountMethod, planName, installmentMonths }: Props) {
  const [showDetail, setShowDetail] = useState(false)

  return (
    <div className="space-y-3">
      <div className="bg-gray-50 rounded-xl p-4 space-y-2">
        <div className="flex justify-between text-sm">
          <span className="text-gray-500">출고가</span>
          <span className="font-medium">{formatPrice(result.retailPrice)}원</span>
        </div>
        {discountMethod === 'subsidy' && (
          <>
            <div className="flex justify-between text-sm">
              <span className="text-gray-500">이통사지원금</span>
              <span className="font-medium text-primary">-{formatPrice(result.carrierSubsidy)}원</span>
            </div>
            {result.additionalSubsidy > 0 && (
              <div className="flex justify-between text-sm">
                <span className="text-gray-500">추가지원금(15%)</span>
                <span className="font-medium text-primary">-{formatPrice(result.additionalSubsidy)}원</span>
              </div>
            )}
          </>
        )}
        <div className="flex justify-between text-sm">
          <span className="text-gray-500">폰마트 추가할인</span>
          <span className="font-medium text-primary">-{formatPrice(result.shopDiscount)}원</span>
        </div>
        {discountMethod === 'commitment' && (
          <div className="flex justify-between text-sm">
            <span className="text-gray-500">선택약정할인 ({formatPrice(result.commitmentDiscountMonthly)}원x{installmentMonths}개월)</span>
            <span className="font-medium text-primary">-{formatPrice(result.commitmentDiscount)}원</span>
          </div>
        )}
        <div className="border-t border-gray-200 pt-2 flex justify-between text-sm">
          <span className="text-gray-500">할부원금</span>
          <span className="font-bold">{formatPrice(result.installmentPrincipal)}원</span>
        </div>
        <div className="flex justify-between text-sm">
          <span className="text-gray-500">할부이자</span>
          <span className="font-medium">{formatPrice(result.installmentInterest)}원</span>
        </div>
      </div>

      <div className="bg-white border border-gray-200 rounded-xl overflow-hidden">
        <div className="p-4 space-y-2">
          <div className="flex justify-between items-center">
            <span className="text-sm text-gray-500">월할부금 {installmentMonths}개월</span>
            <span className="text-lg font-bold">{formatPrice(result.monthlyInstallment)}원</span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-sm text-gray-500">월통신요금 ({planName})</span>
            <span className="text-lg font-bold">{formatPrice(result.monthlyCommunication)}원</span>
          </div>
          <div className="border-t border-gray-200 pt-2 flex justify-between items-center">
            <span className="text-sm font-semibold">월납부금 (VAT포함)</span>
            <span className="text-xl font-bold text-primary">{formatPrice(result.monthlyTotal)}원</span>
          </div>
        </div>

        <button
          onClick={() => setShowDetail(!showDetail)}
          className="w-full py-2 text-xs text-gray-400 border-t border-gray-100 flex items-center justify-center gap-1 hover:bg-gray-50"
        >
          상세보기
          <svg
            className={`w-3 h-3 transition-transform ${showDetail ? 'rotate-180' : ''}`}
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        </button>

        {showDetail && (
          <div className="px-4 pb-4 border-t border-gray-100 space-y-4 pt-3">
            <div>
              <h4 className="text-xs font-semibold text-gray-400 mb-2">A. 월 통신요금</h4>
              <div className="space-y-1">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-500">{planName}</span>
                  <span>{formatPrice(result.monthlyCommunication + result.commitmentDiscountMonthly)}원</span>
                </div>
                {discountMethod === 'commitment' && (
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-500">선택약정할인</span>
                    <span className="text-primary">-{formatPrice(result.commitmentDiscountMonthly)}원</span>
                  </div>
                )}
                <div className="flex justify-between text-sm font-semibold border-t border-gray-100 pt-1">
                  <span>합계</span>
                  <span>{formatPrice(result.monthlyCommunication)}원</span>
                </div>
              </div>
            </div>

            <div>
              <h4 className="text-xs font-semibold text-gray-400 mb-2">B. 월 할부금({installmentMonths}개월)</h4>
              <div className="space-y-1">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-500">출고가</span>
                  <span>{formatPrice(result.retailPrice)}원</span>
                </div>
                {discountMethod === 'subsidy' && (
                  <>
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-500">이통사지원금</span>
                      <span className="text-primary">-{formatPrice(result.carrierSubsidy)}원</span>
                    </div>
                    {result.additionalSubsidy > 0 && (
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-500">추가지원금(15%)</span>
                        <span className="text-primary">-{formatPrice(result.additionalSubsidy)}원</span>
                      </div>
                    )}
                  </>
                )}
                <div className="flex justify-between text-sm">
                  <span className="text-gray-500">폰마트 추가할인</span>
                  <span className="text-primary">-{formatPrice(result.shopDiscount)}원</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-500">할부원금</span>
                  <span>{formatPrice(result.installmentPrincipal)}원</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-500">할부이자</span>
                  <span>{formatPrice(result.installmentInterest)}원</span>
                </div>
                <div className="flex justify-between text-sm font-semibold border-t border-gray-100 pt-1">
                  <span>합계</span>
                  <span>{formatPrice(result.monthlyInstallment)}원</span>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
