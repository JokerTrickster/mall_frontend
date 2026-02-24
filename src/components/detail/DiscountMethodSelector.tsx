import type { DiscountMethod } from '@/types'
import { formatPrice } from '@/utils/formatters'

interface Props {
  selected: DiscountMethod
  onSelect: (method: DiscountMethod) => void
  subsidyTotal: number
  commitmentTotal: number
}

export default function DiscountMethodSelector({
  selected,
  onSelect,
  subsidyTotal,
  commitmentTotal,
}: Props) {
  return (
    <div className="space-y-2">
      <label className="text-sm font-medium text-gray-500">할인방법</label>
      <div className="space-y-2">
        <button
          onClick={() => onSelect('subsidy')}
          className={`w-full p-3 rounded-xl border text-left transition-all ${
            selected === 'subsidy'
              ? 'border-primary bg-primary/5'
              : 'border-gray-200 hover:border-gray-300'
          }`}
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div
                className={`w-4 h-4 rounded-full border-2 flex items-center justify-center ${
                  selected === 'subsidy' ? 'border-primary' : 'border-gray-300'
                }`}
              >
                {selected === 'subsidy' && <div className="w-2 h-2 rounded-full bg-primary" />}
              </div>
              <span className="text-sm font-semibold">지원금할인</span>
            </div>
            <span className="text-sm font-bold text-primary">총 {formatPrice(subsidyTotal)}원</span>
          </div>
          <p className="text-[11px] text-gray-400 mt-1 ml-6">
            출고가에서 공시지원금 + 추가지원금 15% 할인
          </p>
        </button>

        <button
          onClick={() => onSelect('commitment')}
          className={`w-full p-3 rounded-xl border text-left transition-all ${
            selected === 'commitment'
              ? 'border-primary bg-primary/5'
              : 'border-gray-200 hover:border-gray-300'
          }`}
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div
                className={`w-4 h-4 rounded-full border-2 flex items-center justify-center ${
                  selected === 'commitment' ? 'border-primary' : 'border-gray-300'
                }`}
              >
                {selected === 'commitment' && <div className="w-2 h-2 rounded-full bg-primary" />}
              </div>
              <span className="text-sm font-semibold">선택약정할인 (12개월+12개월)</span>
            </div>
            <span className="text-sm font-bold text-primary">총 {formatPrice(commitmentTotal)}원</span>
          </div>
          <p className="text-[11px] text-gray-400 mt-1 ml-6">
            요금제 월정액의 25% 할인
          </p>
        </button>
      </div>
      <p className="text-[11px] text-gray-400 bg-gray-50 px-3 py-2 rounded-lg">
        안내: 지원금할인은 6개월, 선택약정은 6개월 이후 요금제 변경 가능
      </p>
    </div>
  )
}
