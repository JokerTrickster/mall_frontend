import type { PhoneColor } from '@/types'

interface Props {
  colors: PhoneColor[]
  selectedIndex: number
  onSelect: (index: number) => void
}

export default function ColorSelector({ colors, selectedIndex, onSelect }: Props) {
  return (
    <div className="space-y-2">
      <label className="text-sm font-medium text-gray-500">색상</label>
      <div className="flex items-center gap-3">
        {colors.map((color, i) => (
          <button
            key={color.name}
            onClick={() => onSelect(i)}
            className={`w-8 h-8 rounded-full border-2 transition-all ${
              selectedIndex === i
                ? 'border-primary scale-110 ring-2 ring-primary/30'
                : 'border-gray-300 hover:border-gray-400'
            }`}
            style={{ backgroundColor: color.hex }}
            title={color.name}
          />
        ))}
      </div>
      <p className="text-sm text-secondary font-medium">{colors[selectedIndex]?.name}</p>
    </div>
  )
}
