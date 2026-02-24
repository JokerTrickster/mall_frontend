import { Link } from 'react-router-dom'
import type { Phone, CarrierId } from '@/types'
import { getBestSubsidyForPhone } from '@/data/subsidies'
import { getDefaultPlanForCarrier } from '@/data/carriers'
import { formatPrice } from '@/utils/formatters'

interface Props {
  phone: Phone
  carrierId?: CarrierId
  compact?: boolean
}

export default function ProductCard({ phone, carrierId = 'LGU', compact = false }: Props) {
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
      className="block bg-white rounded-2xl border border-gray-100 overflow-hidden hover:shadow-lg transition-all group"
    >
      {/* Image area */}
      <div className={`bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center relative ${compact ? 'h-32' : 'h-40'}`}>
        <div className={`bg-gray-200 rounded-2xl border-2 border-gray-300 flex items-center justify-center ${compact ? 'w-12 h-20' : 'w-14 h-24'}`}>
          <div className={`bg-gray-100 rounded-xl ${compact ? 'w-9 h-16' : 'w-10 h-[76px]'}`} />
        </div>

        {/* Badges */}
        <div className="absolute top-2 left-2 flex flex-wrap gap-1">
          {phone.badges.map((badge) => (
            <span
              key={badge}
              className={`text-[9px] font-bold px-1.5 py-0.5 rounded ${
                badge === 'HOT'
                  ? 'bg-red-500 text-white'
                  : badge === 'NEW'
                    ? 'bg-blue-500 text-white'
                    : 'bg-gray-600 text-white'
              }`}
            >
              {badge}
            </span>
          ))}
        </div>

        {/* Promo text */}
        <div className="absolute bottom-2 left-2 right-2">
          <p className="text-[10px] text-gray-400 truncate">{phone.promotionText}</p>
        </div>
      </div>

      {/* Info area */}
      <div className="p-3">
        <h3 className={`font-bold text-secondary truncate group-hover:text-primary transition-colors ${compact ? 'text-xs' : 'text-sm'}`}>
          {phone.name}
        </h3>
        <p className="text-[10px] text-gray-400 mt-0.5">{defaultPlan.name} 기준</p>

        <div className="mt-2 space-y-0.5">
          <div className="flex items-baseline gap-1">
            <span className="text-[10px] text-gray-400">출고가</span>
            <span className="text-[11px] text-gray-400 line-through">{formatPrice(retailPrice)}원</span>
          </div>
          <div className="flex items-baseline gap-1">
            <span className="text-[11px] text-primary font-semibold">{formatPrice(totalDiscount)}원</span>
            <span className="text-[10px] text-primary">할인</span>
          </div>
          <p className="text-sm font-bold text-secondary pt-0.5">
            판매가 <span className="text-primary">{formatPrice(salePrice)}원</span>
          </p>
        </div>
      </div>
    </Link>
  )
}
