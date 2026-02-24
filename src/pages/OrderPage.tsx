import { useState } from 'react'
import { useSearchParams, useNavigate } from 'react-router-dom'
import { getPhoneById } from '@/data/phones'
import { useSelectionStore } from '@/store/useSelectionStore'
import { getPlanById } from '@/data/carriers'
import { getSubsidy } from '@/data/subsidies'
import { usePriceCalculator } from '@/hooks/usePriceCalculator'
import { formatPrice } from '@/utils/formatters'
import { carrierNames } from '@/data/carriers'
import type { OrderFormData } from '@/types'

export default function OrderPage() {
  const [searchParams] = useSearchParams()
  const navigate = useNavigate()
  const store = useSelectionStore()
  const phoneId = searchParams.get('phone') || store.phoneId

  const phone = getPhoneById(phoneId)
  const plan = getPlanById(store.planId)

  const [form, setForm] = useState<OrderFormData>({
    name: '',
    phone: '',
    birthDate: '',
    address: '',
    addressDetail: '',
    agreeTerms: false,
    agreePrivacy: false,
  })

  const [submitted, setSubmitted] = useState(false)

  if (!phone || !plan) {
    return (
      <div className="max-w-2xl mx-auto px-4 lg:px-8 py-20 text-center">
        <p className="text-gray-500">선택된 상품이 없습니다.</p>
        <button onClick={() => navigate('/')} className="mt-4 text-primary font-medium text-sm">
          홈으로 돌아가기
        </button>
      </div>
    )
  }

  const retailPrice = phone.storageOptions[store.storageIndex]?.retailPrice ?? phone.storageOptions[0].retailPrice
  const subsidy = getSubsidy(phone.id, store.carrierId, store.planId, store.subscriptionType)

  const priceResult = usePriceCalculator({
    retailPrice,
    carrierSubsidy: subsidy?.carrierSubsidy ?? 0,
    shopDiscount: subsidy?.shopDiscount ?? 0,
    discountMethod: store.discountMethod,
    monthlyFee: plan.monthlyFee,
    installmentMonths: store.installmentMonths,
  })

  function updateField(field: keyof OrderFormData, value: string | boolean) {
    setForm((prev) => ({ ...prev, [field]: value }))
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!form.agreeTerms || !form.agreePrivacy) {
      alert('필수 약관에 동의해주세요.')
      return
    }
    if (!form.name || !form.phone) {
      alert('이름과 연락처를 입력해주세요.')
      return
    }
    setSubmitted(true)
  }

  if (submitted) {
    return (
      <div className="max-w-2xl mx-auto px-4 lg:px-8 py-20 text-center">
        <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
          <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <h2 className="text-xl font-bold text-secondary mb-2">주문 신청이 완료되었습니다!</h2>
        <p className="text-sm text-gray-500 mb-1">{form.name}님, 신청해 주셔서 감사합니다.</p>
        <p className="text-sm text-gray-500 mb-6">담당자가 빠른 시간 내에 연락드리겠습니다.</p>
        <div className="bg-gray-50 rounded-xl p-4 text-left space-y-1 mb-6">
          <p className="text-sm"><span className="text-gray-400">상품:</span> {phone.name}</p>
          <p className="text-sm"><span className="text-gray-400">색상:</span> {phone.colors[store.colorIndex]?.name}</p>
          <p className="text-sm"><span className="text-gray-400">통신사:</span> {carrierNames[store.carrierId]}</p>
          <p className="text-sm"><span className="text-gray-400">요금제:</span> {plan.name}</p>
          <p className="text-sm font-bold"><span className="text-gray-400">월납부금:</span> <span className="text-primary">{formatPrice(priceResult.monthlyTotal)}원</span></p>
        </div>
        <button
          onClick={() => navigate('/')}
          className="bg-primary text-white font-bold py-3 px-8 rounded-xl hover:bg-primary-dark transition-colors"
        >
          홈으로 돌아가기
        </button>
      </div>
    )
  }

  return (
    <div className="max-w-2xl mx-auto px-4 lg:px-8 py-6 pb-8">
      <h1 className="text-xl font-bold text-secondary mb-6">주문 신청</h1>

      {/* Order Summary */}
      <div className="bg-gray-50 rounded-xl p-4 mb-6 space-y-2">
        <h2 className="text-sm font-bold mb-2">선택 상품 요약</h2>
        <div className="flex justify-between text-sm">
          <span className="text-gray-500">상품</span>
          <span className="font-medium">{phone.name}</span>
        </div>
        <div className="flex justify-between text-sm">
          <span className="text-gray-500">색상 / 용량</span>
          <span className="font-medium">
            {phone.colors[store.colorIndex]?.name} / {phone.storageOptions[store.storageIndex]?.size}
          </span>
        </div>
        <div className="flex justify-between text-sm">
          <span className="text-gray-500">통신사</span>
          <span className="font-medium">{carrierNames[store.carrierId]}</span>
        </div>
        <div className="flex justify-between text-sm">
          <span className="text-gray-500">가입유형</span>
          <span className="font-medium">
            {store.subscriptionType === 'numberTransfer' ? '번호이동' : '기기변경'}
          </span>
        </div>
        <div className="flex justify-between text-sm">
          <span className="text-gray-500">요금제</span>
          <span className="font-medium">{plan.name} (월 {formatPrice(plan.monthlyFee)}원)</span>
        </div>
        <div className="flex justify-between text-sm">
          <span className="text-gray-500">할인방법</span>
          <span className="font-medium">
            {store.discountMethod === 'subsidy' ? '지원금할인' : '선택약정할인'}
          </span>
        </div>
        <div className="border-t border-gray-200 pt-2 flex justify-between text-sm">
          <span className="font-semibold">월납부금</span>
          <span className="font-bold text-primary text-base">{formatPrice(priceResult.monthlyTotal)}원</span>
        </div>
      </div>

      {/* Order Form */}
      <form onSubmit={handleSubmit} className="space-y-4">
        <h2 className="text-sm font-bold">주문자 정보</h2>
        <div className="space-y-3">
          <div>
            <label className="block text-xs text-gray-500 mb-1">이름 *</label>
            <input
              type="text"
              value={form.name}
              onChange={(e) => updateField('name', e.target.value)}
              placeholder="홍길동"
              className="w-full px-3 py-2.5 border border-gray-300 rounded-lg text-sm focus:outline-none focus:border-primary"
              required
            />
          </div>
          <div>
            <label className="block text-xs text-gray-500 mb-1">연락처 *</label>
            <input
              type="tel"
              value={form.phone}
              onChange={(e) => updateField('phone', e.target.value)}
              placeholder="010-1234-5678"
              className="w-full px-3 py-2.5 border border-gray-300 rounded-lg text-sm focus:outline-none focus:border-primary"
              required
            />
          </div>
          <div>
            <label className="block text-xs text-gray-500 mb-1">생년월일</label>
            <input
              type="text"
              value={form.birthDate}
              onChange={(e) => updateField('birthDate', e.target.value)}
              placeholder="YYYY-MM-DD"
              className="w-full px-3 py-2.5 border border-gray-300 rounded-lg text-sm focus:outline-none focus:border-primary"
            />
          </div>
          <div>
            <label className="block text-xs text-gray-500 mb-1">주소</label>
            <input
              type="text"
              value={form.address}
              onChange={(e) => updateField('address', e.target.value)}
              placeholder="시/도 시/군/구 동/읍/면"
              className="w-full px-3 py-2.5 border border-gray-300 rounded-lg text-sm focus:outline-none focus:border-primary"
            />
          </div>
          <div>
            <input
              type="text"
              value={form.addressDetail}
              onChange={(e) => updateField('addressDetail', e.target.value)}
              placeholder="상세주소"
              className="w-full px-3 py-2.5 border border-gray-300 rounded-lg text-sm focus:outline-none focus:border-primary"
            />
          </div>
        </div>

        {/* Terms */}
        <div className="space-y-2 pt-2">
          <label className="flex items-start gap-2">
            <input
              type="checkbox"
              checked={form.agreeTerms}
              onChange={(e) => updateField('agreeTerms', e.target.checked)}
              className="w-4 h-4 mt-0.5 rounded border-gray-300 text-primary focus:ring-primary"
            />
            <span className="text-sm text-gray-600">[필수] 이용약관에 동의합니다</span>
          </label>
          <label className="flex items-start gap-2">
            <input
              type="checkbox"
              checked={form.agreePrivacy}
              onChange={(e) => updateField('agreePrivacy', e.target.checked)}
              className="w-4 h-4 mt-0.5 rounded border-gray-300 text-primary focus:ring-primary"
            />
            <span className="text-sm text-gray-600">[필수] 개인정보 수집 및 이용에 동의합니다</span>
          </label>
        </div>

        <button
          type="submit"
          className="w-full bg-primary hover:bg-primary-dark text-white font-bold py-3.5 rounded-xl transition-colors mt-4"
        >
          주문 신청하기
        </button>
      </form>
    </div>
  )
}
