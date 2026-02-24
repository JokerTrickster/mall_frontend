interface Props {
  months: number
  onSelect: (months: number) => void
}

const options = [12, 24, 36]

export default function InstallmentSelector({ months, onSelect }: Props) {
  return (
    <div className="space-y-2">
      <label className="text-sm font-medium text-gray-500">할부개월</label>
      <div className="flex gap-2">
        {options.map((m) => (
          <button
            key={m}
            onClick={() => onSelect(m)}
            className={`flex-1 py-2.5 rounded-lg text-sm font-medium border transition-all ${
              months === m
                ? 'border-primary bg-primary/5 text-primary'
                : 'border-gray-300 text-secondary hover:border-gray-400'
            }`}
          >
            {m}개월
          </button>
        ))}
      </div>
    </div>
  )
}
