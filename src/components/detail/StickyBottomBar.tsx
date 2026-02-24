import type { PriceCalculationResult } from '@/types'
import { formatPrice } from '@/utils/formatters'
import { useNavigate } from 'react-router-dom'

interface Props {
  result: PriceCalculationResult
  phoneId: string
}

export default function StickyBottomBar({ result, phoneId }: Props) {
  const navigate = useNavigate()

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 shadow-[0_-4px_12px_rgba(0,0,0,0.08)] z-40">
      <div className="max-w-6xl mx-auto px-4 lg:px-8 py-3">
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center gap-2 text-sm">
            <span className="text-gray-500">A 월할부금</span>
            <span className="font-bold">{formatPrice(result.monthlyInstallment)}</span>
            <span className="text-gray-400">+</span>
            <span className="text-gray-500">B 월통신요금</span>
            <span className="font-bold">{formatPrice(result.monthlyCommunication)}</span>
          </div>
        </div>
        <div className="flex items-center justify-between gap-3">
          <div>
            <p className="text-xs text-gray-400">월납부금</p>
            <p className="text-xl font-bold text-primary">{formatPrice(result.monthlyTotal)}원</p>
          </div>
          <button
            onClick={() => navigate(`/order?phone=${phoneId}`)}
            className="flex-1 max-w-[200px] bg-primary hover:bg-primary-dark text-white font-bold py-3.5 rounded-xl transition-colors text-sm"
          >
            주문 신청하기
          </button>
        </div>
      </div>
    </div>
  )
}
