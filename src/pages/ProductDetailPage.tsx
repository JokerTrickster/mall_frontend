import { useEffect, useState } from 'react'
import { useParams, useSearchParams, useNavigate } from 'react-router-dom'
import { getPhoneById } from '@/data/phones'
import { getPlansByCarrier, getPlanById, getDefaultPlanForCarrier } from '@/data/carriers'
import { getSubsidy } from '@/data/subsidies'
import { useSelectionStore } from '@/store/useSelectionStore'
import { usePriceCalculator } from '@/hooks/usePriceCalculator'
import { formatPrice } from '@/utils/formatters'
import ColorSelector from '@/components/detail/ColorSelector'
import StorageSelector from '@/components/detail/StorageSelector'
import CarrierTabs from '@/components/detail/CarrierTabs'
import SubscriptionTypeSelector from '@/components/detail/SubscriptionTypeSelector'
import PlanSelector from '@/components/detail/PlanSelector'
import DiscountMethodSelector from '@/components/detail/DiscountMethodSelector'
import InstallmentSelector from '@/components/detail/InstallmentSelector'
import PriceSummary from '@/components/detail/PriceSummary'
import StickyBottomBar from '@/components/detail/StickyBottomBar'
import type { CarrierId } from '@/types'

export default function ProductDetailPage() {
  const { phoneId } = useParams<{ phoneId: string }>()
  const [searchParams] = useSearchParams()
  const navigate = useNavigate()

  const store = useSelectionStore()
  const phone = getPhoneById(phoneId || '')

  useEffect(() => {
    if (!phone) return
    const carrier = (searchParams.get('carrier') as CarrierId) || 'LGU'
    const defaultPlan = getDefaultPlanForCarrier(carrier)
    store.setPhoneId(phone.id)
    store.setCarrierId(carrier)
    store.setPlanId(defaultPlan.id)
    store.setColorIndex(0)
    store.setStorageIndex(0)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [phoneId])

  useEffect(() => {
    if (!phone) return
    const defaultPlan = getDefaultPlanForCarrier(store.carrierId)
    store.setPlanId(defaultPlan.id)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [store.carrierId])

  if (!phone) {
    return (
      <div className="max-w-6xl mx-auto px-4 py-20 text-center">
        <p className="text-gray-500">상품을 찾을 수 없습니다.</p>
        <button onClick={() => navigate('/')} className="mt-4 text-primary font-medium text-sm">
          홈으로 돌아가기
        </button>
      </div>
    )
  }

  const retailPrice = phone.storageOptions[store.storageIndex]?.retailPrice ?? phone.storageOptions[0].retailPrice
  const carrierPlans = getPlansByCarrier(store.carrierId)
  const selectedPlan = getPlanById(store.planId) ?? carrierPlans[0]
  const subsidy = getSubsidy(phone.id, store.carrierId, selectedPlan.id, store.subscriptionType)

  const carrierSubsidy = subsidy?.carrierSubsidy ?? 0
  const shopDiscount = subsidy?.shopDiscount ?? 0

  const additionalSubsidyAmount = Math.round(carrierSubsidy * 0.15)
  const subsidyTotal = carrierSubsidy + additionalSubsidyAmount + shopDiscount
  const commitmentTotal = Math.round(selectedPlan.monthlyFee * 0.25) * store.installmentMonths

  const priceResult = usePriceCalculator({
    retailPrice,
    carrierSubsidy,
    shopDiscount,
    discountMethod: store.discountMethod,
    monthlyFee: selectedPlan.monthlyFee,
    installmentMonths: store.installmentMonths,
  })

  return (
    <div className="max-w-6xl mx-auto pb-36 lg:pb-8">
      <div className="lg:grid lg:grid-cols-2 lg:gap-10 lg:px-8 lg:pt-8">
        {/* Left Column: Image + Basic Info */}
        <div className="lg:sticky lg:top-20 lg:self-start">
          {/* Product Header */}
          <div className="px-4 lg:px-0 pt-6 lg:pt-0 pb-4">
            <div className="flex items-center gap-2 mb-2">
              {phone.badges.map((badge) => (
                <span
                  key={badge}
                  className={`text-[10px] font-bold px-2 py-0.5 rounded ${
                    badge === 'HOT'
                      ? 'bg-red-100 text-red-600'
                      : badge === 'NEW'
                        ? 'bg-blue-100 text-blue-600'
                        : 'bg-gray-100 text-gray-600'
                  }`}
                >
                  {badge}
                </span>
              ))}
            </div>
            <h1 className="text-2xl font-bold text-secondary">{phone.name}</h1>
            <p className="text-sm text-primary font-medium mt-1">{phone.promotionText}</p>
          </div>

          {/* Phone Image Placeholder */}
          <div className="mx-4 lg:mx-0 bg-gradient-to-br from-gray-50 to-gray-100 rounded-2xl h-64 lg:h-80 flex items-center justify-center mb-6">
            <div className="text-center">
              <div className="w-24 h-40 mx-auto bg-gray-200 rounded-3xl border-4 border-gray-300 flex items-center justify-center">
                <div className="w-16 h-32 bg-gray-100 rounded-2xl" />
              </div>
              <p className="text-xs text-gray-400 mt-2">{phone.colors[store.colorIndex]?.name}</p>
            </div>
          </div>

          {/* Color & Storage on desktop */}
          <div className="hidden lg:block space-y-4 mb-6">
            <ColorSelector
              colors={phone.colors}
              selectedIndex={store.colorIndex}
              onSelect={store.setColorIndex}
            />
            <StorageSelector
              options={phone.storageOptions}
              selectedIndex={store.storageIndex}
              onSelect={store.setStorageIndex}
            />
          </div>

          {/* Price info box - desktop */}
          <div className="hidden lg:block bg-gray-50 rounded-xl p-4 text-center">
            <p className="text-xs text-gray-400">출고가 기준</p>
            <p className="text-lg font-bold">{formatPrice(retailPrice)}원</p>
            <p className="text-xs text-primary font-medium mt-1">
              최대 {formatPrice(subsidyTotal > commitmentTotal ? subsidyTotal : commitmentTotal)}원 할인
            </p>
          </div>
        </div>

        {/* Right Column: Selection Options */}
        <div className="px-4 lg:px-0 space-y-6">
          {/* Color & Storage on mobile */}
          <div className="lg:hidden space-y-6">
            <ColorSelector
              colors={phone.colors}
              selectedIndex={store.colorIndex}
              onSelect={store.setColorIndex}
            />
            <StorageSelector
              options={phone.storageOptions}
              selectedIndex={store.storageIndex}
              onSelect={store.setStorageIndex}
            />
          </div>

          <div className="border-t border-gray-100 pt-6">
            <CarrierTabs selected={store.carrierId} onSelect={store.setCarrierId} />
          </div>

          <SubscriptionTypeSelector
            subscriptionType={store.subscriptionType}
            onTypeChange={store.setSubscriptionType}
            previousCarrier={store.previousCarrier}
            onPreviousCarrierChange={store.setPreviousCarrier}
            currentCarrier={store.carrierId}
          />

          <div className="border-t border-gray-100 pt-6">
            <PlanSelector
              plans={carrierPlans}
              selectedPlanId={store.planId}
              onSelect={store.setPlanId}
            />
          </div>

          <div className="border-t border-gray-100 pt-6">
            <DiscountMethodSelector
              selected={store.discountMethod}
              onSelect={store.setDiscountMethod}
              subsidyTotal={subsidyTotal}
              commitmentTotal={commitmentTotal}
            />
          </div>

          <InstallmentSelector months={store.installmentMonths} onSelect={store.setInstallmentMonths} />

          {/* Internet+TV Bundle */}
          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-500">인터넷+TV</label>
            <div className="flex gap-2">
              <button className="flex-1 py-2.5 rounded-lg text-sm font-medium border border-primary bg-primary/5 text-primary">
                신청안함
              </button>
              <button className="flex-1 py-2.5 rounded-lg text-sm font-medium border border-gray-300 text-secondary hover:border-gray-400">
                상담신청
              </button>
            </div>
          </div>

          {/* Additional Discounts */}
          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-500">추가할인</label>
            <div className="flex gap-3">
              <label className="flex items-center gap-2 text-sm">
                <input
                  type="checkbox"
                  checked={store.cardDiscount}
                  onChange={(e) => store.setCardDiscount(e.target.checked)}
                  className="w-4 h-4 rounded border-gray-300 text-primary focus:ring-primary"
                />
                카드할인
              </label>
              <label className="flex items-center gap-2 text-sm">
                <input
                  type="checkbox"
                  checked={store.bundleDiscount}
                  onChange={(e) => store.setBundleDiscount(e.target.checked)}
                  className="w-4 h-4 rounded border-gray-300 text-primary focus:ring-primary"
                />
                결합할인
              </label>
            </div>
          </div>

          {/* Price Summary */}
          <div className="border-t border-gray-100 pt-6">
            <PriceSummary
              result={priceResult}
              discountMethod={store.discountMethod}
              planName={selectedPlan.name}
              installmentMonths={store.installmentMonths}
            />
          </div>

          {/* Desktop: Order Button */}
          <div className="hidden lg:block pt-4">
            <button
              onClick={() => navigate(`/order?phone=${phone.id}`)}
              className="w-full bg-primary hover:bg-primary-dark text-white font-bold py-4 rounded-xl transition-colors text-base"
            >
              주문 신청하기
            </button>
          </div>

          {/* Info Tabs */}
          <div className="border-t border-gray-100 pt-6">
            <InfoTabs />
          </div>

          {/* Notice & FAQ */}
          <div className="grid grid-cols-2 gap-4 pt-4">
            <div>
              <h3 className="text-sm font-bold mb-2">공지사항</h3>
              <ul className="space-y-1">
                <li className="text-xs text-gray-500 truncate">사전예약 긴급 공지</li>
                <li className="text-xs text-gray-500 truncate">신청 완료 상태 안내</li>
              </ul>
            </div>
            <div>
              <h3 className="text-sm font-bold mb-2">FAQ</h3>
              <ul className="space-y-1">
                <li className="text-xs text-gray-500 truncate">새 유심이 꼭 필요한가요?</li>
                <li className="text-xs text-gray-500 truncate">단말기 불량 시 교환 환불</li>
              </ul>
            </div>
          </div>

          {/* Retail Price Info - mobile */}
          <div className="lg:hidden bg-gray-50 rounded-xl p-4 text-center mb-4">
            <p className="text-xs text-gray-400">출고가 기준</p>
            <p className="text-lg font-bold">{formatPrice(retailPrice)}원</p>
            <p className="text-xs text-primary font-medium mt-1">
              최대 {formatPrice(subsidyTotal > commitmentTotal ? subsidyTotal : commitmentTotal)}원 할인
            </p>
          </div>
        </div>
      </div>

      {/* Sticky Bottom Bar - mobile only */}
      <div className="lg:hidden">
        <StickyBottomBar result={priceResult} phoneId={phone.id} />
      </div>
    </div>
  )
}

function InfoTabs() {
  const [activeTab, setActiveTab] = useState(0)
  const tabs = ['구매혜택', '유의사항', '구매후기', '모델정보']
  const contents: Record<string, string[]> = {
    구매혜택: [
      '폰마트 자체 추가 할인 적용',
      '무료 배송 (당일 출고)',
      '정품 액세서리 증정 이벤트',
      '개통 후 7일 이내 불만족 시 교환 가능',
    ],
    유의사항: [
      '할인 혜택은 재고 상황에 따라 변동될 수 있습니다.',
      '선택약정은 24개월 약정 기준이며, 중도 해지 시 위약금이 발생합니다.',
      '번호이동 시 기존 통신사 위약금은 별도입니다.',
      '표시된 가격은 부가세 포함 가격입니다.',
    ],
    구매후기: [
      '★★★★★ 배송도 빠르고 할인도 많아서 좋았어요!',
      '★★★★☆ 친절한 상담 감사합니다.',
      '★★★★★ 최저가 맞네요. 추천합니다.',
    ],
    모델정보: [
      '디스플레이: 6.3인치 Super Retina XDR / Dynamic AMOLED 2X',
      '프로세서: 최신 AP 탑재',
      '카메라: 트리플 카메라 시스템',
      '배터리: 종일 사용 가능',
    ],
  }

  return (
    <div>
      <div className="flex border-b border-gray-200">
        {tabs.map((tab, i) => (
          <button
            key={tab}
            onClick={() => setActiveTab(i)}
            className={`flex-1 py-3 text-xs font-medium transition-colors ${
              activeTab === i
                ? 'text-primary border-b-2 border-primary'
                : 'text-gray-400 hover:text-gray-600'
            }`}
          >
            {tab}
          </button>
        ))}
      </div>
      <div className="py-4">
        <ul className="space-y-2">
          {contents[tabs[activeTab]].map((item, i) => (
            <li key={i} className="text-sm text-gray-600 flex items-start gap-2">
              <span className="text-primary mt-0.5 shrink-0">&#8226;</span>
              {item}
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}
