import React, { useState } from 'react'

const faqs = [
  {
    id: 1,
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
        <circle cx="12" cy="12" r="10" stroke="#1E9CE5" strokeWidth="2" fill="#E3F2FD"/>
        <text x="12" y="17" textAnchor="middle" fontSize="12" fontWeight="bold" fill="#1E9CE5">$</text>
        <text x="18" y="15" fontSize="8" fill="#1E9CE5">24</text>
      </svg>
    ),
    question: "How do they know what to quote?",
    percentage: "14% Asked",
    answer: "Our providers receive your request with details about your lawn size, type of service needed, and any special requirements. They use this information, along with their expertise, to provide an accurate quote tailored to your specific needs."
  },
  {
    id: 2,
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
        <circle cx="12" cy="12" r="10" stroke="#1E9CE5" strokeWidth="2" fill="#E3F2FD"/>
        <text x="12" y="17" textAnchor="middle" fontSize="14" fontWeight="bold" fill="#1E9CE5">?</text>
      </svg>
    ),
    question: "What's Included in the Quote?",
    percentage: "13% Asked",
    answer: "Each quote includes basic mowing services with trimming and edging. Additional services like weed control, fertilization, and debris removal can be added. All prices are transparent with no hidden fees."
  },
  {
    id: 3,
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
        <path d="M8 6L4 10L8 14M16 6L20 10L16 14M14 6L10 18" stroke="#1E9CE5" strokeWidth="2" strokeLinecap="round"/>
      </svg>
    ),
    question: "I want more service like Shrub Pruning & Mulch",
    percentage: "26% Asked",
    answer: "Absolutely! You can add services like shrub pruning, mulching, leaf removal, and seasonal cleanup to any quote. Simply mention your additional needs in your request, and our providers will include them in their quote."
  },
  {
    id: 4,
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
        <rect x="2" y="6" width="20" height="14" rx="2" stroke="#1E9CE5" strokeWidth="2" fill="#E3F2FD"/>
        <rect x="6" y="10" width="2" height="2" fill="#1E9CE5"/>
        <rect x="9" y="10" width="2" height="2" fill="#1E9CE5"/>
        <rect x="13" y="10" width="2" height="2" fill="#1E9CE5"/>
      </svg>
    ),
    question: "When Do I Pay?",
    percentage: "34% Asked",
    answer: "You only pay after the service is completed and you're satisfied with the results. We hold your payment securely until the job is done, ensuring quality work and giving you peace of mind."
  },
  {
    id: 5,
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
        <path d="M5 9L12 2L19 9M5 15L12 22L19 15M12 2V22" stroke="#1E9CE5" strokeWidth="2" strokeLinecap="round"/>
      </svg>
    ),
    question: "What do homeowners love most about GreenPal?",
    percentage: "24% Asked",
    answer: "Homeowners appreciate the convenience of comparing multiple quotes, the transparency in pricing, and the quality of vetted professionals. The easy booking process and reliability are consistently mentioned as top benefits."
  },
  {
    id: 6,
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
        <circle cx="12" cy="12" r="10" stroke="#1E9CE5" strokeWidth="2" fill="#E3F2FD"/>
        <path d="M9 12L11 14L15 10" stroke="#1E9CE5" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
    question: "Is GreenPal really as easy to use as people say?",
    percentage: "26% Asked",
    answer: "Yes! Simply submit your request, review quotes from local professionals, and book the one that fits best. The entire process takes just a few minutes, and our platform handles everything else."
  },
  {
    id: 7,
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
        <rect x="2" y="6" width="20" height="14" rx="2" stroke="#1E9CE5" strokeWidth="2" fill="#E3F2FD"/>
        <rect x="6" y="10" width="2" height="2" fill="#1E9CE5"/>
        <rect x="9" y="10" width="2" height="2" fill="#1E9CE5"/>
        <rect x="13" y="10" width="2" height="2" fill="#1E9CE5"/>
      </svg>
    ),
    question: "How easy is it to book a lawn care service through GreenPal?",
    percentage: "18% Asked",
    answer: "Booking is incredibly simple: just describe your needs, receive quotes within hours, compare providers, and schedule your service. Most homeowners complete the booking process in under 5 minutes."
  }
]

function FAQ() {
  const [expandedId, setExpandedId] = useState(null)
  const [showAll, setShowAll] = useState(false)

  const toggleFAQ = (id) => {
    setExpandedId(expandedId === id ? null : id)
  }

  // Last 2 FAQs that should be hidden/blurred
  const hiddenFAQs = faqs.slice(-2)
  const visibleFAQs = faqs.slice(0, -2)

  return (
    <div className="bg-white rounded-t-[24px] -mt-6 relative overflow-hidden">
      <div className="max-w-3xl mx-auto px-6 py-12">
        {/* Title */}
        <div className="mb-8">
          <h2 className="text-2xl md:text-3xl font-bold text-[#1E9CE5]">
            How Does GreenPal Work?<br />Frequently Asked Questions
          </h2>
        </div>

        {/* FAQ Items */}
        <div className="space-y-0 relative">
          {/* Visible FAQs */}
          {visibleFAQs.map((faq, index) => (
            <div key={faq.id}>
              <button
                onClick={() => toggleFAQ(faq.id)}
                className="w-full flex items-start gap-4 py-6 hover:bg-gray-50 transition-colors text-left group"
              >
                {/* Icon */}
                <div className="flex-shrink-0 mt-1">
                  {faq.icon}
                </div>

                {/* Question and Info */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-4 mb-2">
                    <h3 className="text-base font-semibold text-[#212121] group-hover:text-[#1E9CE5] transition-colors">
                      {faq.question}
                    </h3>
                    <span className="flex-shrink-0 text-xs font-medium text-[#70757A] bg-[#E5F6FD] px-2 py-1 rounded">
                      {faq.percentage}
                    </span>
                  </div>

                  {/* Answer */}
                  {expandedId === faq.id && (
                    <div className="mt-3 pr-4">
                      <p className="text-sm text-[#424242] leading-relaxed">
                        {faq.answer}
                      </p>
                    </div>
                  )}
                </div>

                {/* Chevron */}
                <div className="flex-shrink-0 mt-1">
                  <svg
                    width="20"
                    height="20"
                    viewBox="0 0 20 20"
                    fill="none"
                    className={`transition-transform ${expandedId === faq.id ? 'rotate-180' : ''}`}
                  >
                    <path
                      d="M5 7.5L10 12.5L15 7.5"
                      stroke="#70757A"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>
              </button>

              {/* Divider */}
              {index < visibleFAQs.length - 1 && (
                <div className="border-b border-gray-200" />
              )}
            </div>
          ))}

          {/* Hidden/Blurred FAQs */}
          {!showAll && hiddenFAQs.length > 0 && (
            <div className="border-t border-gray-200">
              {hiddenFAQs.map((faq, index) => (
                <div key={faq.id} className="relative">
                  <div className="w-full flex items-start gap-4 py-6 text-left opacity-40 blur-sm pointer-events-none">
                    {/* Icon */}
                    <div className="flex-shrink-0 mt-1">
                      {faq.icon}
                    </div>

                    {/* Question and Info */}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-4 mb-2">
                        <h3 className="text-base font-semibold text-[#212121]">
                          {faq.question}
                        </h3>
                        <span className="flex-shrink-0 text-xs font-medium text-[#70757A] bg-gray-100 px-2 py-1 rounded">
                          {faq.percentage}
                        </span>
                      </div>
                    </div>

                    {/* Chevron */}
                    <div className="flex-shrink-0 mt-1">
                      <svg
                        width="20"
                        height="20"
                        viewBox="0 0 20 20"
                        fill="none"
                      >
                        <path
                          d="M5 7.5L10 12.5L15 7.5"
                          stroke="#70757A"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </div>
                  </div>

                  {/* Gradient overlay on last one */}
                  {index === hiddenFAQs.length - 1 && (
                    <div className="absolute bottom-0 left-0 right-0 h-20 bg-gradient-to-b from-transparent to-white pointer-events-none" />
                  )}
                </div>
              ))}
            </div>
          )}

          {/* Expanded FAQs */}
          {showAll && hiddenFAQs.map((faq, index) => (
            <div key={faq.id}>
              <button
                onClick={() => toggleFAQ(faq.id)}
                className="w-full flex items-start gap-4 py-6 hover:bg-gray-50 transition-colors text-left group"
              >
                {/* Icon */}
                <div className="flex-shrink-0 mt-1">
                  {faq.icon}
                </div>

                {/* Question and Info */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-4 mb-2">
                    <h3 className="text-base font-semibold text-[#212121] group-hover:text-[#1E9CE5] transition-colors">
                      {faq.question}
                    </h3>
                    <span className="flex-shrink-0 text-xs font-medium text-[#70757A] bg-gray-100 px-2 py-1 rounded">
                      {faq.percentage}
                    </span>
                  </div>

                  {/* Answer */}
                  {expandedId === faq.id && (
                    <div className="mt-3 pr-4">
                      <p className="text-sm text-[#424242] leading-relaxed">
                        {faq.answer}
                      </p>
                    </div>
                  )}
                </div>

                {/* Chevron */}
                <div className="flex-shrink-0 mt-1">
                  <svg
                    width="20"
                    height="20"
                    viewBox="0 0 20 20"
                    fill="none"
                    className={`transition-transform ${expandedId === faq.id ? 'rotate-180' : ''}`}
                  >
                    <path
                      d="M5 7.5L10 12.5L15 7.5"
                      stroke="#70757A"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>
              </button>

              {/* Divider */}
              {index < hiddenFAQs.length - 1 && (
                <div className="border-b border-gray-200" />
              )}
            </div>
          ))}

          {/* Divider before Read More button */}
          {!showAll && (
            <div className="border-b border-gray-200 mt-6" />
          )}
        </div>

        {/* Read More Button */}
        {!showAll && (
          <div className="mt-6 flex justify-center">
            <button
              onClick={() => setShowAll(true)}
              className="px-8 py-3 bg-white border-2 border-[#FF7B2E] rounded-full text-base font-medium text-[#FF7B2E] hover:bg-[#FFF5F0] transition-colors shadow-sm"
            >
              Read More
            </button>
          </div>
        )}
      </div>
    </div>
  )
}

export default FAQ
