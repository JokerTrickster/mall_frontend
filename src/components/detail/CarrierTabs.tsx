import type { CarrierId } from '@/types'
import { carrierNames } from '@/data/carriers'

interface Props {
  selected: CarrierId
  onSelect: (carrier: CarrierId) => void
}

const carriers: CarrierId[] = ['SKT', 'KT', 'LGU']

export default function CarrierTabs({ selected, onSelect }: Props) {
  return (
    <div className="space-y-2">
      <label className="text-sm font-medium text-gray-500">가입할 통신사</label>
      <div className="grid grid-cols-3 gap-2">
        {carriers.map((c) => (
          <button
            key={c}
            onClick={() => onSelect(c)}
            className={`py-2.5 rounded-lg text-sm font-semibold border transition-all ${
              selected === c
                ? 'border-primary bg-primary text-white'
                : 'border-gray-300 text-secondary hover:border-gray-400'
            }`}
          >
            {carrierNames[c]}
          </button>
        ))}
      </div>
    </div>
  )
}
