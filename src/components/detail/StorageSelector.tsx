import type { StorageOption } from '@/types'

interface Props {
  options: StorageOption[]
  selectedIndex: number
  onSelect: (index: number) => void
}

export default function StorageSelector({ options, selectedIndex, onSelect }: Props) {
  if (options.length <= 1) return null

  return (
    <div className="space-y-2">
      <label className="text-sm font-medium text-gray-500">용량</label>
      <div className="flex gap-2">
        {options.map((opt, i) => (
          <button
            key={opt.size}
            onClick={() => onSelect(i)}
            className={`px-4 py-2 rounded-lg text-sm font-medium border transition-all ${
              selectedIndex === i
                ? 'border-primary bg-primary/5 text-primary'
                : 'border-gray-300 text-secondary hover:border-gray-400'
            }`}
          >
            {opt.size}
          </button>
        ))}
      </div>
    </div>
  )
}
