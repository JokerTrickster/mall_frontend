import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'

const navItems = [
  { label: '갤럭시', path: '/products?category=galaxy' },
  { label: '아이폰', path: '/products?category=iphone' },
  { label: '사전예약', path: '#' },
]

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false)
  const location = useLocation()

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-border">
      <div className="max-w-6xl mx-auto px-4 lg:px-8 h-14 flex items-center justify-between">
        <Link to="/" className="text-xl font-bold text-primary">
          폰마트
        </Link>

        <nav className="hidden md:flex items-center gap-6">
          {navItems.map((item) => (
            <Link
              key={item.label}
              to={item.path}
              className={`text-sm font-medium transition-colors hover:text-primary ${
                location.search.includes(item.path.split('?')[1] || '__none__')
                  ? 'text-primary'
                  : 'text-secondary'
              }`}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <button
          className="md:hidden p-2 -mr-2"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="메뉴 열기"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            {menuOpen ? (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
      </div>

      {menuOpen && (
        <div className="md:hidden border-t border-border bg-white">
          <nav className="max-w-6xl mx-auto px-4 lg:px-8 py-3 flex flex-col gap-1">
            {navItems.map((item) => (
              <Link
                key={item.label}
                to={item.path}
                className="py-2 px-3 rounded-lg text-sm font-medium text-secondary hover:bg-gray-50 hover:text-primary transition-colors"
                onClick={() => setMenuOpen(false)}
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
      )}
    </header>
  )
}
