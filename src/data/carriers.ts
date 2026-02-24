import type { CarrierId, Plan } from '@/types'

export const carrierNames: Record<CarrierId, string> = {
  SKT: 'SKT',
  KT: 'KT',
  LGU: 'LG U+',
}

export const carrierColors: Record<CarrierId, string> = {
  SKT: '#e4002b',
  KT: '#000000',
  LGU: '#e6007e',
}

export const plans: Plan[] = [
  // === SKT ===
  {
    id: 'skt-platinum',
    carrierId: 'SKT',
    name: '5GX 플래티넘',
    monthlyFee: 110000,
    benefits: [
      '데이터 무제한',
      '테더링 100GB',
      '집/이동전화 무제한',
      '문자메시지 기본제공',
      '멤버십 VIP',
      'T우주 패스 기본 제공',
    ],
  },
  {
    id: 'skt-premium',
    carrierId: 'SKT',
    name: '5GX 프리미엄',
    monthlyFee: 85000,
    benefits: [
      '데이터 무제한',
      '테더링 50GB',
      '집/이동전화 무제한',
      '문자메시지 기본제공',
      '멤버십 골드',
    ],
  },
  {
    id: 'skt-standard',
    carrierId: 'SKT',
    name: '5GX 스탠다드',
    monthlyFee: 69000,
    benefits: [
      '데이터 무제한 (일 2GB 후 1Mbps)',
      '테더링 5GB',
      '집/이동전화 무제한',
      '문자메시지 기본제공',
    ],
  },
  // === KT ===
  {
    id: 'kt-premium',
    carrierId: 'KT',
    name: '초이스 프리미엄',
    monthlyFee: 130000,
    benefits: [
      '데이터 무제한',
      '공유데이터 100GB 별도 제공',
      '집/이동전화 무제한',
      '문자메시지 기본제공',
      '멤버십 VVIP 제공',
      '스마트기기 1회선 무료',
    ],
  },
  {
    id: 'kt-special',
    carrierId: 'KT',
    name: '초이스 스페셜',
    monthlyFee: 85000,
    benefits: [
      '데이터 무제한',
      '테더링+쉐어링 50GB',
      '집/이동전화 무제한',
      '문자메시지 기본제공',
      '멤버십 VIP',
    ],
  },
  {
    id: 'kt-basic',
    carrierId: 'KT',
    name: '초이스 베이직',
    monthlyFee: 69000,
    benefits: [
      '데이터 무제한 (일 2GB 후 3Mbps)',
      '집/이동전화 무제한',
      '문자메시지 기본제공',
    ],
  },
  // === LG U+ ===
  {
    id: 'lgu-signature',
    carrierId: 'LGU',
    name: '5G 시그니처',
    monthlyFee: 110000,
    benefits: [
      '데이터 무제한',
      '테더링+쉐어링 100GB',
      '집/이동전화 무제한',
      '문자메시지 기본제공',
      'U+ 모바일tv 프리미어 무료',
      '멤버십 VIP',
    ],
  },
  {
    id: 'lgu-essential',
    carrierId: 'LGU',
    name: '5G 프리미어 에센셜',
    monthlyFee: 85000,
    benefits: [
      '데이터 무제한',
      '테더링+쉐어링 70GB',
      '[쉐어링 이용시 11,000원 부과]',
      '집/이동전화 무제한+부가통화 300분',
      '문자메시지 기본제공',
      'U⁺ 모바일tv 기본 월정액 무료',
    ],
  },
  {
    id: 'lgu-standard',
    carrierId: 'LGU',
    name: '5G 스탠다드',
    monthlyFee: 69000,
    benefits: [
      '데이터 무제한 (일 2GB 후 1Mbps)',
      '테더링 5GB',
      '집/이동전화 무제한',
      '문자메시지 기본제공',
    ],
  },
]

export function getPlansByCarrier(carrierId: CarrierId): Plan[] {
  return plans.filter((p) => p.carrierId === carrierId)
}

export function getPlanById(planId: string): Plan | undefined {
  return plans.find((p) => p.id === planId)
}

export function getDefaultPlanForCarrier(carrierId: CarrierId): Plan {
  const carrierPlans = getPlansByCarrier(carrierId)
  return carrierPlans[0]
}
