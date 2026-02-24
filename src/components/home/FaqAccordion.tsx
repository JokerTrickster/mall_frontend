import { useState } from 'react'

interface FaqItem {
  question: string
  answer: string
}

const faqs: FaqItem[] = [
  {
    question: '공식신청서 작성하다 보니 단말기 가격이 달라요',
    answer:
      '자체 할인은 통신사에서 제공되는 것이 아닌 폰마트에서 제공되는 할인 혜택이므로 공식신청서에는 자체 할인이 적용 안 되어있습니다. 공식신청서의 금액과는 별개로 폰마트 사이트에서 확인하신 금액으로 개통됩니다.',
  },
  {
    question: '통신사 기기변경과 번호이동이 정확히 무엇인가요?',
    answer:
      '기기변경은 현재 통신사와 휴대폰 번호를 그대로 유지하면서 단말기만 변경하는 방식이고, 번호이동은 휴대폰 번호를 그대로 유지하면서 통신사와 단말기를 변경하는 방식입니다.',
  },
  {
    question: '기존 휴대폰 반납하는 조건인가요?',
    answer: '전혀 아닙니다. 기존 쓰던 폰은 공기기로 사용하시거나 개인적으로 판매를 하셔도 됩니다.',
  },
  {
    question: '사용 중인 통신사 위약금은 어떻게 되나요?',
    answer: '위약금은 개통 전에 미리 안내해 드리며 후청구 진행되십니다.',
  },
  {
    question: '공식신청서 작성 시 본인인증 방법은?',
    answer: '신용카드, 범용 공인인증서 인증 가능합니다. 은행 인증서는 안됩니다.',
  },
]

export default function FaqAccordion() {
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  return (
    <div className="space-y-2">
      {faqs.map((faq, i) => (
        <div key={i} className="border border-gray-200 rounded-xl overflow-hidden">
          <button
            onClick={() => setOpenIndex(openIndex === i ? null : i)}
            className="w-full px-4 py-3 flex items-center justify-between text-left"
          >
            <div className="flex items-start gap-2">
              <span className="text-primary font-bold text-sm shrink-0">Q.</span>
              <span className="text-sm font-medium text-secondary">{faq.question}</span>
            </div>
            <svg
              className={`w-4 h-4 text-gray-400 shrink-0 ml-2 transition-transform ${
                openIndex === i ? 'rotate-180' : ''
              }`}
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
          </button>
          {openIndex === i && (
            <div className="px-4 pb-3 border-t border-gray-100">
              <p className="text-sm text-gray-500 leading-relaxed pt-3">{faq.answer}</p>
            </div>
          )}
        </div>
      ))}
    </div>
  )
}
