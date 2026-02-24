import type { Phone } from '@/types'

export const phones: Phone[] = [
  {
    id: 'iphone17-pro',
    name: '아이폰17 프로',
    brand: 'apple',
    category: 'iphone',
    colors: [
      { name: '실버', hex: '#C0C0C0' },
      { name: '코스믹 오렌지', hex: '#D4722A' },
      { name: '딥 블루', hex: '#1B3A5C' },
    ],
    storageOptions: [
      { size: '256GB', retailPrice: 1782000 },
      { size: '512GB', retailPrice: 2092000 },
    ],
    badges: ['5G', 'HOT', 'NEW'],
    promotionText: '최대할인,빠른출고',
  },
  {
    id: 'iphone17',
    name: '아이폰17',
    brand: 'apple',
    category: 'iphone',
    colors: [
      { name: '화이트', hex: '#F5F5F0' },
      { name: '블랙', hex: '#1C1C1E' },
      { name: '그린', hex: '#4A6741' },
    ],
    storageOptions: [
      { size: '256GB', retailPrice: 1287000 },
      { size: '512GB', retailPrice: 1597000 },
    ],
    badges: ['5G', 'HOT', 'NEW'],
    promotionText: '최대할인,빠른출고',
  },
  {
    id: 'galaxy-s25',
    name: '갤럭시 S25',
    brand: 'samsung',
    category: 'galaxy',
    colors: [
      { name: '실버 쉐도우', hex: '#B0B0B0' },
      { name: '네이비', hex: '#1B2838' },
      { name: '아이스블루', hex: '#B3D4E8' },
      { name: '민트', hex: '#A8D8C8' },
    ],
    storageOptions: [
      { size: '256GB', retailPrice: 1155000 },
    ],
    badges: ['5G', 'HOT', 'NEW'],
    promotionText: '최대할인! 빠른출고!',
  },
  {
    id: 'galaxy-s25-ultra',
    name: '갤럭시 S25 울트라',
    brand: 'samsung',
    category: 'galaxy',
    colors: [
      { name: '티타늄 실버블루', hex: '#8B9DAF' },
      { name: '티타늄 그레이', hex: '#6B6B6B' },
      { name: '티타늄 블랙', hex: '#2C2C2C' },
      { name: '티타늄 화이트실버', hex: '#E8E8E8' },
    ],
    storageOptions: [
      { size: '256GB', retailPrice: 1698400 },
      { size: '512GB', retailPrice: 1874500 },
    ],
    badges: ['5G', 'HOT', 'NEW'],
    promotionText: '최대할인,빠른출고',
  },
  {
    id: 'galaxy-s25-edge',
    name: '갤럭시 S25 엣지',
    brand: 'samsung',
    category: 'galaxy',
    colors: [
      { name: '실버', hex: '#C0C0C0' },
      { name: '블랙', hex: '#1C1C1E' },
    ],
    storageOptions: [
      { size: '256GB', retailPrice: 1496000 },
      { size: '512GB', retailPrice: 1672000 },
    ],
    badges: ['5G', 'HOT', 'NEW'],
    promotionText: '최대할인 #빠른출고 #초슬림폰',
  },
]

export function getPhoneById(id: string): Phone | undefined {
  return phones.find((p) => p.id === id)
}
