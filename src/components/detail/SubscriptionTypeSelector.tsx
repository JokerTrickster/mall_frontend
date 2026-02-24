import type { CarrierId, SubscriptionType } from '@/types'
import { carrierNames } from '@/data/carriers'

interface Props {
  subscriptionType: SubscriptionType
  onTypeChange: (t: SubscriptionType) => void
  previousCarrier: CarrierId | 'mvno'
  onPreviousCarrierChange: (c: CarrierId | 'mvno') => void
  currentCarrier: CarrierId
}

const options: { value: SubscriptionType; label: string }[] = [
  { value: 'numberTransfer', label: '번호이동' },
  { value: 'deviceChange', label: '기기변경' },
]

export default function SubscriptionTypeSelector({
  subscriptionType,
  onTypeChange,
  previousCarrier,
  onPreviousCarrierChange,
  currentCarrier,
}: Props) {
  const previousCarrierOptions: { value: CarrierId | 'mvno'; label: string }[] = [
    { value: 'mvno', label: '알뜰폰' },
    ...(['SKT', 'KT', 'LGU'] as CarrierId[])
      .filter((c) => c !== currentCarrier)
      .map((c) => ({ value: c, label: carrierNames[c] })),
  ]

  return (
    <div className="space-y-3">
      <div className="space-y-2">
        <label className="text-sm font-medium text-gray-500">가입유형</label>
        <div className="flex gap-2">
          {options.map((opt) => (
            <button
              key={opt.value}
              onClick={() => onTypeChange(opt.value)}
              className={`flex-1 py-2.5 rounded-lg text-sm font-semibold border transition-all ${
                subscriptionType === opt.value
                  ? 'border-primary bg-primary text-white'
                  : 'border-gray-300 text-secondary hover:border-gray-400'
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>
        <p className="text-xs text-gray-400">
          {subscriptionType === 'numberTransfer'
            ? `현재 사용하는 번호 그대로 ${carrierNames[currentCarrier]} 통신사로 이동`
            : '현재 통신사와 번호를 유지하면서 기기만 변경'}
        </p>
      </div>

      {subscriptionType === 'numberTransfer' && (
        <div className="space-y-2">
          <label className="text-sm font-medium text-gray-500">현재 통신사</label>
          <select
            value={previousCarrier}
            onChange={(e) => onPreviousCarrierChange(e.target.value as CarrierId | 'mvno')}
            className="w-full px-3 py-2.5 border border-gray-300 rounded-lg text-sm bg-white focus:outline-none focus:border-primary"
          >
            {previousCarrierOptions.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
        </div>
      )}
    </div>
  )
}
