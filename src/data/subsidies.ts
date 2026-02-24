import type { CarrierId, SubsidyEntry, SubscriptionType } from '@/types'

const subsidies: SubsidyEntry[] = [
  // === 아이폰17 프로 ===
  // LGU
  { phoneId: 'iphone17-pro', carrierId: 'LGU', planId: 'lgu-signature', subscriptionType: 'numberTransfer', carrierSubsidy: 600000, shopDiscount: 445000 },
  { phoneId: 'iphone17-pro', carrierId: 'LGU', planId: 'lgu-essential', subscriptionType: 'numberTransfer', carrierSubsidy: 550000, shopDiscount: 445000 },
  { phoneId: 'iphone17-pro', carrierId: 'LGU', planId: 'lgu-standard', subscriptionType: 'numberTransfer', carrierSubsidy: 300000, shopDiscount: 350000 },
  { phoneId: 'iphone17-pro', carrierId: 'LGU', planId: 'lgu-signature', subscriptionType: 'deviceChange', carrierSubsidy: 550000, shopDiscount: 400000 },
  { phoneId: 'iphone17-pro', carrierId: 'LGU', planId: 'lgu-essential', subscriptionType: 'deviceChange', carrierSubsidy: 500000, shopDiscount: 400000 },
  { phoneId: 'iphone17-pro', carrierId: 'LGU', planId: 'lgu-standard', subscriptionType: 'deviceChange', carrierSubsidy: 250000, shopDiscount: 300000 },
  // KT
  { phoneId: 'iphone17-pro', carrierId: 'KT', planId: 'kt-premium', subscriptionType: 'numberTransfer', carrierSubsidy: 580000, shopDiscount: 430000 },
  { phoneId: 'iphone17-pro', carrierId: 'KT', planId: 'kt-special', subscriptionType: 'numberTransfer', carrierSubsidy: 530000, shopDiscount: 430000 },
  { phoneId: 'iphone17-pro', carrierId: 'KT', planId: 'kt-basic', subscriptionType: 'numberTransfer', carrierSubsidy: 280000, shopDiscount: 330000 },
  { phoneId: 'iphone17-pro', carrierId: 'KT', planId: 'kt-premium', subscriptionType: 'deviceChange', carrierSubsidy: 530000, shopDiscount: 380000 },
  { phoneId: 'iphone17-pro', carrierId: 'KT', planId: 'kt-special', subscriptionType: 'deviceChange', carrierSubsidy: 480000, shopDiscount: 380000 },
  { phoneId: 'iphone17-pro', carrierId: 'KT', planId: 'kt-basic', subscriptionType: 'deviceChange', carrierSubsidy: 230000, shopDiscount: 280000 },
  // SKT
  { phoneId: 'iphone17-pro', carrierId: 'SKT', planId: 'skt-platinum', subscriptionType: 'numberTransfer', carrierSubsidy: 570000, shopDiscount: 420000 },
  { phoneId: 'iphone17-pro', carrierId: 'SKT', planId: 'skt-premium', subscriptionType: 'numberTransfer', carrierSubsidy: 520000, shopDiscount: 420000 },
  { phoneId: 'iphone17-pro', carrierId: 'SKT', planId: 'skt-standard', subscriptionType: 'numberTransfer', carrierSubsidy: 270000, shopDiscount: 320000 },
  { phoneId: 'iphone17-pro', carrierId: 'SKT', planId: 'skt-platinum', subscriptionType: 'deviceChange', carrierSubsidy: 520000, shopDiscount: 370000 },
  { phoneId: 'iphone17-pro', carrierId: 'SKT', planId: 'skt-premium', subscriptionType: 'deviceChange', carrierSubsidy: 470000, shopDiscount: 370000 },
  { phoneId: 'iphone17-pro', carrierId: 'SKT', planId: 'skt-standard', subscriptionType: 'deviceChange', carrierSubsidy: 220000, shopDiscount: 270000 },

  // === 아이폰17 ===
  { phoneId: 'iphone17', carrierId: 'LGU', planId: 'lgu-signature', subscriptionType: 'numberTransfer', carrierSubsidy: 500000, shopDiscount: 395000 },
  { phoneId: 'iphone17', carrierId: 'LGU', planId: 'lgu-essential', subscriptionType: 'numberTransfer', carrierSubsidy: 450000, shopDiscount: 395000 },
  { phoneId: 'iphone17', carrierId: 'LGU', planId: 'lgu-standard', subscriptionType: 'numberTransfer', carrierSubsidy: 250000, shopDiscount: 300000 },
  { phoneId: 'iphone17', carrierId: 'LGU', planId: 'lgu-signature', subscriptionType: 'deviceChange', carrierSubsidy: 450000, shopDiscount: 350000 },
  { phoneId: 'iphone17', carrierId: 'LGU', planId: 'lgu-essential', subscriptionType: 'deviceChange', carrierSubsidy: 400000, shopDiscount: 350000 },
  { phoneId: 'iphone17', carrierId: 'LGU', planId: 'lgu-standard', subscriptionType: 'deviceChange', carrierSubsidy: 200000, shopDiscount: 250000 },
  { phoneId: 'iphone17', carrierId: 'KT', planId: 'kt-premium', subscriptionType: 'numberTransfer', carrierSubsidy: 480000, shopDiscount: 380000 },
  { phoneId: 'iphone17', carrierId: 'KT', planId: 'kt-special', subscriptionType: 'numberTransfer', carrierSubsidy: 430000, shopDiscount: 380000 },
  { phoneId: 'iphone17', carrierId: 'KT', planId: 'kt-basic', subscriptionType: 'numberTransfer', carrierSubsidy: 230000, shopDiscount: 280000 },
  { phoneId: 'iphone17', carrierId: 'KT', planId: 'kt-premium', subscriptionType: 'deviceChange', carrierSubsidy: 430000, shopDiscount: 330000 },
  { phoneId: 'iphone17', carrierId: 'KT', planId: 'kt-special', subscriptionType: 'deviceChange', carrierSubsidy: 380000, shopDiscount: 330000 },
  { phoneId: 'iphone17', carrierId: 'KT', planId: 'kt-basic', subscriptionType: 'deviceChange', carrierSubsidy: 180000, shopDiscount: 230000 },
  { phoneId: 'iphone17', carrierId: 'SKT', planId: 'skt-platinum', subscriptionType: 'numberTransfer', carrierSubsidy: 470000, shopDiscount: 370000 },
  { phoneId: 'iphone17', carrierId: 'SKT', planId: 'skt-premium', subscriptionType: 'numberTransfer', carrierSubsidy: 420000, shopDiscount: 370000 },
  { phoneId: 'iphone17', carrierId: 'SKT', planId: 'skt-standard', subscriptionType: 'numberTransfer', carrierSubsidy: 220000, shopDiscount: 270000 },
  { phoneId: 'iphone17', carrierId: 'SKT', planId: 'skt-platinum', subscriptionType: 'deviceChange', carrierSubsidy: 420000, shopDiscount: 320000 },
  { phoneId: 'iphone17', carrierId: 'SKT', planId: 'skt-premium', subscriptionType: 'deviceChange', carrierSubsidy: 370000, shopDiscount: 320000 },
  { phoneId: 'iphone17', carrierId: 'SKT', planId: 'skt-standard', subscriptionType: 'deviceChange', carrierSubsidy: 170000, shopDiscount: 220000 },

  // === 갤럭시 S25 ===
  { phoneId: 'galaxy-s25', carrierId: 'KT', planId: 'kt-premium', subscriptionType: 'numberTransfer', carrierSubsidy: 250000, shopDiscount: 500000 },
  { phoneId: 'galaxy-s25', carrierId: 'KT', planId: 'kt-special', subscriptionType: 'numberTransfer', carrierSubsidy: 230000, shopDiscount: 450000 },
  { phoneId: 'galaxy-s25', carrierId: 'KT', planId: 'kt-basic', subscriptionType: 'numberTransfer', carrierSubsidy: 150000, shopDiscount: 350000 },
  { phoneId: 'galaxy-s25', carrierId: 'KT', planId: 'kt-premium', subscriptionType: 'deviceChange', carrierSubsidy: 200000, shopDiscount: 450000 },
  { phoneId: 'galaxy-s25', carrierId: 'KT', planId: 'kt-special', subscriptionType: 'deviceChange', carrierSubsidy: 180000, shopDiscount: 400000 },
  { phoneId: 'galaxy-s25', carrierId: 'KT', planId: 'kt-basic', subscriptionType: 'deviceChange', carrierSubsidy: 100000, shopDiscount: 300000 },
  { phoneId: 'galaxy-s25', carrierId: 'LGU', planId: 'lgu-signature', subscriptionType: 'numberTransfer', carrierSubsidy: 260000, shopDiscount: 490000 },
  { phoneId: 'galaxy-s25', carrierId: 'LGU', planId: 'lgu-essential', subscriptionType: 'numberTransfer', carrierSubsidy: 240000, shopDiscount: 440000 },
  { phoneId: 'galaxy-s25', carrierId: 'LGU', planId: 'lgu-standard', subscriptionType: 'numberTransfer', carrierSubsidy: 160000, shopDiscount: 340000 },
  { phoneId: 'galaxy-s25', carrierId: 'LGU', planId: 'lgu-signature', subscriptionType: 'deviceChange', carrierSubsidy: 210000, shopDiscount: 440000 },
  { phoneId: 'galaxy-s25', carrierId: 'LGU', planId: 'lgu-essential', subscriptionType: 'deviceChange', carrierSubsidy: 190000, shopDiscount: 390000 },
  { phoneId: 'galaxy-s25', carrierId: 'LGU', planId: 'lgu-standard', subscriptionType: 'deviceChange', carrierSubsidy: 110000, shopDiscount: 290000 },
  { phoneId: 'galaxy-s25', carrierId: 'SKT', planId: 'skt-platinum', subscriptionType: 'numberTransfer', carrierSubsidy: 240000, shopDiscount: 480000 },
  { phoneId: 'galaxy-s25', carrierId: 'SKT', planId: 'skt-premium', subscriptionType: 'numberTransfer', carrierSubsidy: 220000, shopDiscount: 430000 },
  { phoneId: 'galaxy-s25', carrierId: 'SKT', planId: 'skt-standard', subscriptionType: 'numberTransfer', carrierSubsidy: 140000, shopDiscount: 330000 },
  { phoneId: 'galaxy-s25', carrierId: 'SKT', planId: 'skt-platinum', subscriptionType: 'deviceChange', carrierSubsidy: 190000, shopDiscount: 430000 },
  { phoneId: 'galaxy-s25', carrierId: 'SKT', planId: 'skt-premium', subscriptionType: 'deviceChange', carrierSubsidy: 170000, shopDiscount: 380000 },
  { phoneId: 'galaxy-s25', carrierId: 'SKT', planId: 'skt-standard', subscriptionType: 'deviceChange', carrierSubsidy: 90000, shopDiscount: 280000 },

  // === 갤럭시 S25 울트라 ===
  { phoneId: 'galaxy-s25-ultra', carrierId: 'KT', planId: 'kt-premium', subscriptionType: 'numberTransfer', carrierSubsidy: 300000, shopDiscount: 450000 },
  { phoneId: 'galaxy-s25-ultra', carrierId: 'KT', planId: 'kt-special', subscriptionType: 'numberTransfer', carrierSubsidy: 280000, shopDiscount: 400000 },
  { phoneId: 'galaxy-s25-ultra', carrierId: 'KT', planId: 'kt-basic', subscriptionType: 'numberTransfer', carrierSubsidy: 180000, shopDiscount: 300000 },
  { phoneId: 'galaxy-s25-ultra', carrierId: 'KT', planId: 'kt-premium', subscriptionType: 'deviceChange', carrierSubsidy: 250000, shopDiscount: 400000 },
  { phoneId: 'galaxy-s25-ultra', carrierId: 'KT', planId: 'kt-special', subscriptionType: 'deviceChange', carrierSubsidy: 230000, shopDiscount: 350000 },
  { phoneId: 'galaxy-s25-ultra', carrierId: 'KT', planId: 'kt-basic', subscriptionType: 'deviceChange', carrierSubsidy: 130000, shopDiscount: 250000 },
  { phoneId: 'galaxy-s25-ultra', carrierId: 'LGU', planId: 'lgu-signature', subscriptionType: 'numberTransfer', carrierSubsidy: 310000, shopDiscount: 440000 },
  { phoneId: 'galaxy-s25-ultra', carrierId: 'LGU', planId: 'lgu-essential', subscriptionType: 'numberTransfer', carrierSubsidy: 290000, shopDiscount: 390000 },
  { phoneId: 'galaxy-s25-ultra', carrierId: 'LGU', planId: 'lgu-standard', subscriptionType: 'numberTransfer', carrierSubsidy: 190000, shopDiscount: 290000 },
  { phoneId: 'galaxy-s25-ultra', carrierId: 'LGU', planId: 'lgu-signature', subscriptionType: 'deviceChange', carrierSubsidy: 260000, shopDiscount: 390000 },
  { phoneId: 'galaxy-s25-ultra', carrierId: 'LGU', planId: 'lgu-essential', subscriptionType: 'deviceChange', carrierSubsidy: 240000, shopDiscount: 340000 },
  { phoneId: 'galaxy-s25-ultra', carrierId: 'LGU', planId: 'lgu-standard', subscriptionType: 'deviceChange', carrierSubsidy: 140000, shopDiscount: 240000 },
  { phoneId: 'galaxy-s25-ultra', carrierId: 'SKT', planId: 'skt-platinum', subscriptionType: 'numberTransfer', carrierSubsidy: 290000, shopDiscount: 430000 },
  { phoneId: 'galaxy-s25-ultra', carrierId: 'SKT', planId: 'skt-premium', subscriptionType: 'numberTransfer', carrierSubsidy: 270000, shopDiscount: 380000 },
  { phoneId: 'galaxy-s25-ultra', carrierId: 'SKT', planId: 'skt-standard', subscriptionType: 'numberTransfer', carrierSubsidy: 170000, shopDiscount: 280000 },
  { phoneId: 'galaxy-s25-ultra', carrierId: 'SKT', planId: 'skt-platinum', subscriptionType: 'deviceChange', carrierSubsidy: 240000, shopDiscount: 380000 },
  { phoneId: 'galaxy-s25-ultra', carrierId: 'SKT', planId: 'skt-premium', subscriptionType: 'deviceChange', carrierSubsidy: 220000, shopDiscount: 330000 },
  { phoneId: 'galaxy-s25-ultra', carrierId: 'SKT', planId: 'skt-standard', subscriptionType: 'deviceChange', carrierSubsidy: 120000, shopDiscount: 230000 },

  // === 갤럭시 S25 엣지 ===
  { phoneId: 'galaxy-s25-edge', carrierId: 'SKT', planId: 'skt-platinum', subscriptionType: 'numberTransfer', carrierSubsidy: 350000, shopDiscount: 500000 },
  { phoneId: 'galaxy-s25-edge', carrierId: 'SKT', planId: 'skt-premium', subscriptionType: 'numberTransfer', carrierSubsidy: 320000, shopDiscount: 450000 },
  { phoneId: 'galaxy-s25-edge', carrierId: 'SKT', planId: 'skt-standard', subscriptionType: 'numberTransfer', carrierSubsidy: 200000, shopDiscount: 350000 },
  { phoneId: 'galaxy-s25-edge', carrierId: 'SKT', planId: 'skt-platinum', subscriptionType: 'deviceChange', carrierSubsidy: 300000, shopDiscount: 450000 },
  { phoneId: 'galaxy-s25-edge', carrierId: 'SKT', planId: 'skt-premium', subscriptionType: 'deviceChange', carrierSubsidy: 270000, shopDiscount: 400000 },
  { phoneId: 'galaxy-s25-edge', carrierId: 'SKT', planId: 'skt-standard', subscriptionType: 'deviceChange', carrierSubsidy: 150000, shopDiscount: 300000 },
  { phoneId: 'galaxy-s25-edge', carrierId: 'KT', planId: 'kt-premium', subscriptionType: 'numberTransfer', carrierSubsidy: 340000, shopDiscount: 490000 },
  { phoneId: 'galaxy-s25-edge', carrierId: 'KT', planId: 'kt-special', subscriptionType: 'numberTransfer', carrierSubsidy: 310000, shopDiscount: 440000 },
  { phoneId: 'galaxy-s25-edge', carrierId: 'KT', planId: 'kt-basic', subscriptionType: 'numberTransfer', carrierSubsidy: 190000, shopDiscount: 340000 },
  { phoneId: 'galaxy-s25-edge', carrierId: 'KT', planId: 'kt-premium', subscriptionType: 'deviceChange', carrierSubsidy: 290000, shopDiscount: 440000 },
  { phoneId: 'galaxy-s25-edge', carrierId: 'KT', planId: 'kt-special', subscriptionType: 'deviceChange', carrierSubsidy: 260000, shopDiscount: 390000 },
  { phoneId: 'galaxy-s25-edge', carrierId: 'KT', planId: 'kt-basic', subscriptionType: 'deviceChange', carrierSubsidy: 140000, shopDiscount: 290000 },
  { phoneId: 'galaxy-s25-edge', carrierId: 'LGU', planId: 'lgu-signature', subscriptionType: 'numberTransfer', carrierSubsidy: 330000, shopDiscount: 480000 },
  { phoneId: 'galaxy-s25-edge', carrierId: 'LGU', planId: 'lgu-essential', subscriptionType: 'numberTransfer', carrierSubsidy: 300000, shopDiscount: 430000 },
  { phoneId: 'galaxy-s25-edge', carrierId: 'LGU', planId: 'lgu-standard', subscriptionType: 'numberTransfer', carrierSubsidy: 180000, shopDiscount: 330000 },
  { phoneId: 'galaxy-s25-edge', carrierId: 'LGU', planId: 'lgu-signature', subscriptionType: 'deviceChange', carrierSubsidy: 280000, shopDiscount: 430000 },
  { phoneId: 'galaxy-s25-edge', carrierId: 'LGU', planId: 'lgu-essential', subscriptionType: 'deviceChange', carrierSubsidy: 250000, shopDiscount: 380000 },
  { phoneId: 'galaxy-s25-edge', carrierId: 'LGU', planId: 'lgu-standard', subscriptionType: 'deviceChange', carrierSubsidy: 130000, shopDiscount: 280000 },
]

export function getSubsidy(
  phoneId: string,
  carrierId: CarrierId,
  planId: string,
  subscriptionType: SubscriptionType,
): SubsidyEntry | undefined {
  return subsidies.find(
    (s) =>
      s.phoneId === phoneId &&
      s.carrierId === carrierId &&
      s.planId === planId &&
      s.subscriptionType === subscriptionType,
  )
}

export function getBestSubsidyForPhone(
  phoneId: string,
  carrierId: CarrierId,
): SubsidyEntry | undefined {
  const matching = subsidies.filter(
    (s) => s.phoneId === phoneId && s.carrierId === carrierId && s.subscriptionType === 'numberTransfer',
  )
  if (matching.length === 0) return undefined
  return matching.reduce((best, cur) =>
    cur.carrierSubsidy + cur.shopDiscount > best.carrierSubsidy + best.shopDiscount ? cur : best,
  )
}
