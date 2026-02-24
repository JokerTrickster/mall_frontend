export function formatPrice(price: number): string {
  return price.toLocaleString('ko-KR')
}

export function formatMonthlyPrice(price: number): string {
  return `${formatPrice(Math.round(price))}원`
}
