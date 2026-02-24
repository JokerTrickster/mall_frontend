import { useState, useEffect, useCallback } from 'react'
import { Link } from 'react-router-dom'

const slides = [
  {
    title: '아이폰17 프로',
    subtitle: '최대 99만원 할인',
    description: '번호이동 시 최대 혜택',
    tag: '최대할인,빠른출고',
    bg: 'from-[#1a1a2e] to-[#16213e]',
    link: '/product/iphone17-pro?carrier=LGU',
  },
  {
    title: '갤럭시 S25 울트라',
    subtitle: '최대 75만원 할인',
    description: '온라인 최저가 도전',
    tag: '최대할인,빠른출고',
    bg: 'from-[#0f3460] to-[#533483]',
    link: '/product/galaxy-s25-ultra?carrier=KT',
  },
  {
    title: '갤럭시 S25 엣지',
    subtitle: '최대 85만원 할인',
    description: '초슬림 디자인의 완성',
    tag: '#초슬림폰 #빠른출고',
    bg: 'from-[#2d132c] to-[#801336]',
    link: '/product/galaxy-s25-edge?carrier=SKT',
  },
  {
    title: '아이폰17',
    subtitle: '최대 99만원 할인',
    description: '새로운 디자인, 새로운 경험',
    tag: '최대할인,빠른출고',
    bg: 'from-[#1b1b2f] to-[#162447]',
    link: '/product/iphone17?carrier=LGU',
  },
]

export default function HeroBanner() {
  const [current, setCurrent] = useState(0)

  const next = useCallback(() => {
    setCurrent((prev) => (prev + 1) % slides.length)
  }, [])

  useEffect(() => {
    const timer = setInterval(next, 4000)
    return () => clearInterval(timer)
  }, [next])

  return (
    <div className="relative overflow-hidden">
      <div
        className="flex transition-transform duration-500 ease-in-out"
        style={{ transform: `translateX(-${current * 100}%)` }}
      >
        {slides.map((slide) => (
          <Link
            key={slide.title}
            to={slide.link}
            className={`shrink-0 w-full bg-gradient-to-br ${slide.bg} text-white px-6 py-8 flex min-h-[200px]`}
          >
            <div className="flex flex-col justify-center flex-1">
              <span className="text-[10px] font-medium text-white/50 tracking-wider uppercase mb-1">
                {slide.tag}
              </span>
              <p className="text-xs text-white/70 mb-1">{slide.description}</p>
              <h2 className="text-2xl font-bold leading-tight">{slide.title}</h2>
              <p className="text-xl font-bold text-yellow-300 mt-1">{slide.subtitle}</p>
              <span className="mt-4 text-xs text-white/50 inline-flex items-center gap-1">
                자세히 보기
                <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </span>
            </div>
            <div className="flex items-center justify-center w-28 shrink-0">
              <div className="w-16 h-28 bg-white/10 rounded-2xl border border-white/20 flex items-center justify-center backdrop-blur-sm">
                <div className="w-12 h-22 bg-white/5 rounded-xl" />
              </div>
            </div>
          </Link>
        ))}
      </div>

      {/* Indicators */}
      <div className="absolute bottom-3 left-0 right-0 flex justify-center gap-1.5">
        {slides.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrent(i)}
            className={`h-1.5 rounded-full transition-all ${
              current === i ? 'w-5 bg-white' : 'w-1.5 bg-white/40'
            }`}
          />
        ))}
      </div>

      {/* Slide counter */}
      <div className="absolute top-3 right-4 bg-black/30 text-white text-[10px] px-2 py-0.5 rounded-full backdrop-blur-sm">
        {current + 1}/{slides.length}
      </div>
    </div>
  )
}
