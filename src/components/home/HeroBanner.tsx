import { Link } from 'react-router-dom'

const slides = [
  {
    title: '아이폰17 프로',
    subtitle: '최대 99만원 할인',
    description: '번호이동 시 최대 혜택',
    bg: 'from-slate-900 to-slate-700',
    link: '/product/iphone17-pro?carrier=LGU',
  },
  {
    title: '갤럭시 S25',
    subtitle: '최대 75만원 할인',
    description: '온라인 최저가 도전',
    bg: 'from-blue-900 to-blue-700',
    link: '/product/galaxy-s25?carrier=KT',
  },
  {
    title: '갤럭시 S25 엣지',
    subtitle: '최대 85만원 할인',
    description: '초슬림 디자인',
    bg: 'from-purple-900 to-purple-700',
    link: '/product/galaxy-s25-edge?carrier=SKT',
  },
]

export default function HeroBanner() {
  return (
    <div className="overflow-x-auto snap-x snap-mandatory flex scrollbar-hide">
      {slides.map((slide) => (
        <Link
          key={slide.title}
          to={slide.link}
          className={`snap-center shrink-0 w-full bg-gradient-to-r ${slide.bg} text-white p-6 flex flex-col justify-center min-h-[180px]`}
        >
          <p className="text-xs font-medium text-white/70">{slide.description}</p>
          <h2 className="text-2xl font-bold mt-1">{slide.title}</h2>
          <p className="text-lg font-semibold text-yellow-300 mt-1">{slide.subtitle}</p>
          <span className="mt-3 text-xs text-white/60 underline">자세히 보기 →</span>
        </Link>
      ))}
    </div>
  )
}
