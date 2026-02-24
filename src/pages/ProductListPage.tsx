import { useSearchParams } from 'react-router-dom'
import { phones } from '@/data/phones'
import ProductCard from '@/components/home/ProductCard'
import type { CarrierId, PhoneCategory } from '@/types'

const categories: { value: PhoneCategory | 'all'; label: string }[] = [
  { value: 'all', label: '전체' },
  { value: 'galaxy', label: '갤럭시' },
  { value: 'iphone', label: '아이폰' },
]

const carriers: { value: CarrierId; label: string }[] = [
  { value: 'SKT', label: 'SKT' },
  { value: 'KT', label: 'KT' },
  { value: 'LGU', label: 'LG U+' },
]

export default function ProductListPage() {
  const [searchParams, setSearchParams] = useSearchParams()
  const currentCategory = (searchParams.get('category') as PhoneCategory | 'all') || 'all'
  const currentCarrier = (searchParams.get('carrier') as CarrierId) || 'LGU'

  const filteredPhones =
    currentCategory === 'all'
      ? phones
      : phones.filter((p) => p.category === currentCategory)

  function updateFilter(key: string, value: string) {
    const params = new URLSearchParams(searchParams)
    params.set(key, value)
    setSearchParams(params)
  }

  return (
    <div className="max-w-6xl mx-auto">
      {/* Category Filter */}
      <div className="px-4 lg:px-8 pt-6 pb-2">
        <div className="flex gap-2">
          {categories.map((cat) => (
            <button
              key={cat.value}
              onClick={() => updateFilter('category', cat.value)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                currentCategory === cat.value
                  ? 'bg-primary text-white'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>
      </div>

      {/* Carrier Filter */}
      <div className="px-4 lg:px-8 pb-4">
        <div className="flex gap-2">
          {carriers.map((c) => (
            <button
              key={c.value}
              onClick={() => updateFilter('carrier', c.value)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-all ${
                currentCarrier === c.value
                  ? 'border-primary text-primary bg-primary/5'
                  : 'border-gray-200 text-gray-500 hover:border-gray-300'
              }`}
            >
              {c.label}
            </button>
          ))}
        </div>
      </div>

      {/* Product Grid */}
      <div className="px-4 lg:px-8 pb-8">
        {filteredPhones.length === 0 ? (
          <div className="py-20 text-center text-gray-400 text-sm">
            해당 조건의 상품이 없습니다.
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
            {filteredPhones.map((phone) => (
              <ProductCard key={phone.id} phone={phone} carrierId={currentCarrier} />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
