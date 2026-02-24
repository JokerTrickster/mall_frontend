import { Link } from 'react-router-dom'
import { phones } from '@/data/phones'
import HeroBanner from '@/components/home/HeroBanner'
import ProductCard from '@/components/home/ProductCard'
import FaqAccordion from '@/components/home/FaqAccordion'

export default function HomePage() {
  const popularPhones = phones
  const todayDeals = [...phones].reverse()

  return (
    <div className="max-w-lg mx-auto bg-white">
      <HeroBanner />

      {/* Popular Products - horizontal scroll */}
      <section className="py-6">
        <div className="px-4 flex items-center justify-between mb-3">
          <h2 className="text-base font-bold text-secondary">지금 인기 많은 제품</h2>
          <Link to="/products" className="text-xs text-gray-400 hover:text-primary flex items-center gap-0.5">
            이벤트 더보기
            <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </Link>
        </div>
        <div className="overflow-x-auto scrollbar-hide">
          <div className="flex gap-2.5 px-4" style={{ width: 'max-content' }}>
            {popularPhones.map((phone) => (
              <div key={phone.id} className="w-[160px] shrink-0">
                <ProductCard phone={phone} compact />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Promotion Banner */}
      <section className="px-4 pb-6">
        <Link
          to="/products?category=galaxy"
          className="block bg-gradient-to-r from-indigo-600 to-purple-600 rounded-2xl p-5 text-white"
        >
          <p className="text-[10px] text-white/60 uppercase tracking-wider">Special Event</p>
          <p className="text-lg font-bold mt-1">갤럭시 S25 시리즈</p>
          <p className="text-sm text-white/80 mt-0.5">번호이동 시 최대 75만원 혜택</p>
          <span className="inline-block mt-3 text-xs bg-white/20 px-3 py-1.5 rounded-full backdrop-blur-sm">
            바로가기 →
          </span>
        </Link>
      </section>

      {/* Today's Deals - horizontal scroll */}
      <section className="py-6 bg-gray-50">
        <div className="px-4 flex items-center justify-between mb-3">
          <h2 className="text-base font-bold text-secondary">오늘만 특가</h2>
          <Link to="/products" className="text-xs text-gray-400 hover:text-primary flex items-center gap-0.5">
            전체보기
            <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </Link>
        </div>
        <div className="overflow-x-auto scrollbar-hide">
          <div className="flex gap-2.5 px-4" style={{ width: 'max-content' }}>
            {todayDeals.map((phone) => (
              <div key={`deal-${phone.id}`} className="w-[160px] shrink-0">
                <ProductCard phone={phone} carrierId="KT" compact />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="px-4 py-8">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-base font-bold text-secondary">자주 묻는 질문</h2>
          <span className="text-xs text-gray-400">전체보기</span>
        </div>
        <FaqAccordion />
        <div className="mt-5 flex gap-3">
          <a
            href="#"
            className="flex-1 py-3 text-center text-sm font-medium border border-gray-200 rounded-xl hover:bg-gray-50 transition-colors"
          >
            1:1 문의
          </a>
          <a
            href="#"
            className="flex-1 py-3 text-center text-sm font-medium bg-yellow-400 text-yellow-900 rounded-xl hover:bg-yellow-500 transition-colors font-semibold"
          >
            카톡상담
          </a>
        </div>
      </section>

      {/* Notice & FAQ */}
      <section className="px-4 pb-8">
        <div className="grid grid-cols-2 gap-6">
          <div>
            <h3 className="text-sm font-bold text-secondary mb-3 flex items-center gap-1">
              공지사항
            </h3>
            <ul className="space-y-2.5">
              <li>
                <a href="#" className="text-xs text-gray-500 hover:text-primary truncate block">
                  폴더블7 사전예약 긴급 공지
                </a>
              </li>
              <li>
                <a href="#" className="text-xs text-gray-500 hover:text-primary truncate block">
                  갤럭시 S25 엣지 사전예약
                </a>
              </li>
              <li>
                <a href="#" className="text-xs text-gray-500 hover:text-primary truncate block">
                  신청 완료 상태 안내
                </a>
              </li>
            </ul>
          </div>
          <div>
            <h3 className="text-sm font-bold text-secondary mb-3 flex items-center gap-1">
              FAQ
            </h3>
            <ul className="space-y-2.5">
              <li>
                <a href="#" className="text-xs text-gray-500 hover:text-primary truncate block">
                  새 유심이 꼭 필요한가요?
                </a>
              </li>
              <li>
                <a href="#" className="text-xs text-gray-500 hover:text-primary truncate block">
                  단말기 불량 시 교환 환불 안내
                </a>
              </li>
              <li>
                <a href="#" className="text-xs text-gray-500 hover:text-primary truncate block">
                  제조사별 A/S 안내
                </a>
              </li>
            </ul>
          </div>
        </div>
      </section>
    </div>
  )
}
