import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-400 text-xs mt-auto">
      <div className="max-w-6xl mx-auto px-4 lg:px-8 py-8 space-y-6">
        <div className="flex items-center gap-4">
          <Link to="/" className="text-white text-base font-bold">
            폰마트
          </Link>
          <span className="text-[10px] bg-gray-800 px-2 py-0.5 rounded">온라인공식인증대리점</span>
        </div>

        <div className="space-y-1 leading-5">
          <p>상호명: 주식회사 폰마트 | 대표자: 홍길동</p>
          <p>사업자등록번호: 123-45-67890</p>
          <p>통신판매업신고번호: 2025-서울강남-0001호</p>
          <p>주소: 서울특별시 강남구 테헤란로 123, 4층</p>
          <p>고객센터: 1588-0000 | 이메일: help@phonemart.shop</p>
        </div>

        <div className="flex gap-4 text-gray-500">
          <a href="#" className="hover:text-white transition-colors">이용약관</a>
          <a href="#" className="font-semibold text-gray-300 hover:text-white transition-colors">개인정보보호정책</a>
        </div>

        <p className="text-gray-600 pt-2 border-t border-gray-800">
          Copyright &copy; 폰마트. All rights reserved.
        </p>
      </div>
    </footer>
  )
}
