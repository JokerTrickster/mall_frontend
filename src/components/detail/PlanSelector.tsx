import { useState } from 'react'
import type { Plan } from '@/types'
import { formatPrice } from '@/utils/formatters'

interface Props {
  plans: Plan[]
  selectedPlanId: string
  onSelect: (planId: string) => void
}

export default function PlanSelector({ plans, selectedPlanId, onSelect }: Props) {
  const [expandedId, setExpandedId] = useState<string | null>(null)

  return (
    <div className="space-y-2">
      <label className="text-sm font-medium text-gray-500">요금제</label>
      <div className="space-y-2">
        {plans.map((plan) => {
          const isSelected = plan.id === selectedPlanId
          const isExpanded = expandedId === plan.id

          return (
            <div
              key={plan.id}
              className={`border rounded-xl overflow-hidden transition-all ${
                isSelected ? 'border-primary bg-primary/5' : 'border-gray-200'
              }`}
            >
              <button
                onClick={() => onSelect(plan.id)}
                className="w-full px-4 py-3 flex items-center justify-between text-left"
              >
                <div>
                  <p className={`text-sm font-semibold ${isSelected ? 'text-primary' : 'text-secondary'}`}>
                    {plan.name}
                  </p>
                  <p className="text-xs text-gray-400 mt-0.5">
                    월 <span className="text-sm font-bold text-secondary">{formatPrice(plan.monthlyFee)}</span> 원
                  </p>
                </div>
                {isSelected && (
                  <span className="w-5 h-5 bg-primary rounded-full flex items-center justify-center shrink-0">
                    <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                    </svg>
                  </span>
                )}
              </button>

              <button
                onClick={() => setExpandedId(isExpanded ? null : plan.id)}
                className="w-full px-4 py-1.5 text-xs text-gray-400 hover:text-gray-600 border-t border-gray-100 flex items-center justify-center gap-1"
              >
                {isExpanded ? '접기' : '상세보기'}
                <svg
                  className={`w-3 h-3 transition-transform ${isExpanded ? 'rotate-180' : ''}`}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>

              {isExpanded && (
                <div className="px-4 pb-3 border-t border-gray-100">
                  <ul className="space-y-1 mt-2">
                    {plan.benefits.map((b, i) => (
                      <li key={i} className="text-xs text-gray-500 flex items-start gap-1.5">
                        <span className="text-primary mt-0.5">&#8226;</span>
                        {b}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          )
        })}
      </div>
    </div>
  )
}
