import { Link } from 'react-router-dom'
import type { Phone, CarrierId } from '@/types'
import { getBestSubsidyForPhone } from '@/data/subsidies'
import { getDefaultPlanForCarrier } from '@/data/carriers'
import { formatPrice } from '@/utils/formatters'

interface Props {
  phone: Phone
  carrierId?: CarrierId
}

export default function ProductCard({ phone, carrierId = 'LGU' }: Props) {
  const retailPrice = phone.storageOptions[0].retailPrice
  const bestSubsidy = getBestSubsidyForPhone(phone.id, carrierId)
  const defaultPlan = getDefaultPlanForCarrier(carrierId)

  const totalDiscount = bestSubsidy
    ? bestSubsidy.carrierSubsidy + Math.round(bestSubsidy.carrierSubsidy * 0.15) + bestSubsidy.shopDiscount
    : 0
  const salePrice = Math.max(0, retailPrice - totalDiscount)

  return (
    <Link
      to={`/product/${phone.id}?carrier=${carrierId}`}
      className="block bg-white rounded-2xl border border-gray-100 overflow-hidden hover:shadow-lg transition-shadow"
    >
      <div className="bg-gradient-to-br from-gray-50 to-gray-100 h-40 flex items-center justify-center relative">
        <div className="w-16 h-28 bg-gray-200 rounded-2xl border-2 border-gray-300 flex items-center justify-center">
          <div className="w-12 h-[88px] bg-gray-100 rounded-xl" />
        </div>
        <div className="absolute top-2 left-2 flex gap-1">
          {phone.badges.map((badge) => (
            <span
              key={badge}
              className={`text-[9px] font-bold px-1.5 py-0.5 rounded ${
                badge === 'HOT'
                  ? 'bg-red-500 text-white'
                  : badge === 'NEW'
                    ? 'bg-blue-500 text-white'
                    : 'bg-gray-500 text-white'
              }`}
            >
              {badge}
            </span>
          ))}
        </div>
      </div>
      <div className="p-3">
        <h3 className="text-sm font-bold text-secondary truncate">{phone.name}</h3>
        <p className="text-[10px] text-gray-400 mt-0.5">{defaultPlan.name} 기준</p>
        <div className="mt-2">
          <p className="text-[11px] text-gray-400">
            출고가 <span className="line-through">{formatPrice(retailPrice)}원</span>
          </p>
          <p className="text-[11px] text-primary font-medium">{formatPrice(totalDiscount)}원 할인</p>
          <p className="text-base font-bold text-secondary mt-0.5">
            판매가 <span className="text-primary">{formatPrice(salePrice)}원</span>
          </p>
        </div>
      </div>
    </Link>
  )
}
