import { Link } from 'react-router-dom'
import { phones } from '@/data/phones'
import HeroBanner from '@/components/home/HeroBanner'
import ProductCard from '@/components/home/ProductCard'
import FaqAccordion from '@/components/home/FaqAccordion'

export default function HomePage() {
  const popularPhones = phones.slice(0, 4)
  const todayDeals = phones.slice(0, 5)

  return (
    <div className="max-w-lg mx-auto">
      <HeroBanner />

      {/* Popular Products */}
      <section className="px-4 py-8">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-bold text-secondary">지금 인기 많은 제품</h2>
          <Link to="/products" className="text-xs text-gray-400 hover:text-primary">
            전체보기 →
          </Link>
        </div>
        <div className="grid grid-cols-2 gap-3">
          {popularPhones.map((phone) => (
            <ProductCard key={phone.id} phone={phone} />
          ))}
        </div>
      </section>

      {/* Today's Deals */}
      <section className="px-4 pb-8">
        <h2 className="text-lg font-bold text-secondary mb-4">오늘만 특가</h2>
        <div className="overflow-x-auto snap-x snap-mandatory flex gap-3 pb-2 scrollbar-hide">
          {todayDeals.map((phone) => (
            <div key={phone.id} className="snap-start shrink-0 w-[160px]">
              <ProductCard phone={phone} carrierId="KT" />
            </div>
          ))}
        </div>
      </section>

      {/* FAQ */}
      <section className="px-4 pb-8">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-bold text-secondary">자주 묻는 질문</h2>
        </div>
        <FaqAccordion />
        <div className="mt-4 flex gap-3">
          <a
            href="#"
            className="flex-1 py-3 text-center text-sm font-medium border border-gray-200 rounded-xl hover:bg-gray-50 transition-colors"
          >
            1:1 문의
          </a>
          <a
            href="#"
            className="flex-1 py-3 text-center text-sm font-medium bg-yellow-400 text-yellow-900 rounded-xl hover:bg-yellow-500 transition-colors"
          >
            카톡상담
          </a>
        </div>
      </section>

      {/* Notice */}
      <section className="px-4 pb-8">
        <div className="grid grid-cols-2 gap-4">
          <div>
            <h3 className="text-sm font-bold mb-3">공지사항</h3>
            <ul className="space-y-2">
              <li className="text-xs text-gray-500 truncate">사전예약 긴급 공지</li>
              <li className="text-xs text-gray-500 truncate">갤럭시 S25 엣지 사전예약</li>
              <li className="text-xs text-gray-500 truncate">신청 완료 상태 안내</li>
            </ul>
          </div>
          <div>
            <h3 className="text-sm font-bold mb-3">FAQ</h3>
            <ul className="space-y-2">
              <li className="text-xs text-gray-500 truncate">새 유심이 꼭 필요한가요?</li>
              <li className="text-xs text-gray-500 truncate">단말기 불량 시 교환 환불 안내</li>
              <li className="text-xs text-gray-500 truncate">제조사별 A/S 안내</li>
            </ul>
          </div>
        </div>
      </section>
    </div>
  )
}
