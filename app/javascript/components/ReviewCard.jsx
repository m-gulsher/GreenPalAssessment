import React from 'react'

const getPlatformLogo = (platform) => {
  switch (platform.toLowerCase()) {
    case 'google':
      return (
        // biome-ignore lint/a11y/noSvgWithoutTitle: <explanation>
<svg width="62" height="20" viewBox="0 0 62 20">
          <text x="0" y="15" fontSize="14" fontWeight="700" fill="#4285F4">Google</text>
        </svg>
      )
    case 'reddit':
      return (
        // biome-ignore lint/a11y/noSvgWithoutTitle: <explanation>
<svg width="20" height="20" viewBox="0 0 20 20" fill="none">
          <rect width="20" height="20" rx="10" fill="#FF4500"/>
          <path d="M10 0C4.47715 0 0 4.47715 0 10C0 15.5228 4.47715 20 10 20C15.5228 20 20 15.5228 20 10C20 4.47715 15.5228 0 10 0ZM14.5 10.5C14.5 10.7761 14.2761 11 14 11H13.5C13.2239 11 13 10.7761 13 10.5V9.5C13 9.22386 13.2239 9 13.5 9H14C14.2761 9 14.5 9.22386 14.5 9.5V10.5ZM6.5 10.5C6.5 10.7761 6.27614 11 6 11H5.5C5.22386 11 5 10.7761 5 10.5V9.5C5 9.22386 5.22386 9 5.5 9H6C6.27614 9 6.5 9.22386 6.5 9.5V10.5ZM10 14C8.34315 14 7 12.6569 7 11H6C6 13.2091 7.79086 15 10 15C12.2091 15 14 13.2091 14 11H13C13 12.6569 11.6569 14 10 14ZM10 8C9.44772 8 9 7.55228 9 7C9 6.44772 9.44772 6 10 6C10.5523 6 11 6.44772 11 7C11 7.55228 10.5523 8 10 8Z" fill="white"/>
        </svg>
      )
    case 'trustpilot':
      return (
        // biome-ignore lint/a11y/noSvgWithoutTitle: <explanation>
<svg width="80" height="20" viewBox="0 0 80 20">
          <text x="0" y="15" fontSize="12" fontWeight="700" fill="#00B67A">Trustpilot</text>
        </svg>
      )
    case 'facebook':
      return (
        // biome-ignore lint/a11y/noSvgWithoutTitle: <explanation>
<svg width="20" height="20" viewBox="0 0 20 20" fill="none">
          <rect width="20" height="20" rx="10" fill="#1877F2"/>
          <path d="M12.5 10H11V15H9V10H7V8H9V6.5C9 5.67 9.67 5 10.5 5H12.5V7H11.5C11.22 7 11 7.22 11 7.5V8H12.5V10Z" fill="white"/>
        </svg>
      )
    case 'greenpal':
      return (
        // biome-ignore lint/a11y/noSvgWithoutTitle: <explanation>
<svg width="80" height="20" viewBox="0 0 80 20">
          <text x="0" y="15" fontSize="12" fontWeight="700" fill="#1E9CE5">GreenPal</text>
        </svg>
      )
    default:
      return null
  }
}

function ReviewCard({ review }) {
  const renderStars = (rating) => {
    return Array.from({ length: 5 }, (_, i) => (
      // biome-ignore lint/a11y/noSvgWithoutTitle: <explanation>
<svg
        key={`star-${review.id}-${rating}-${i}`}
        className="inline-block"
        width="16"
        height="16"
        viewBox="0 0 16 16"
        fill="none"
      >
        <path
          d="M8 12L3.5 15L4.5 9.5L0.5 6L6 5.5L8 0.5L10 5.5L15.5 6L11.5 9.5L12.5 15L8 12Z"
          fill={i < rating ? "#FFB800" : "#E0E0E0"}
        />
      </svg>
    ))
  }

  return (
    <div className="bg-white rounded-xl p-5 shadow-[0_2px_8px_rgba(0,0,0,0.1)] min-w-[320px] max-w-[400px] mx-3 relative h-full flex flex-col">
      <div className="mb-4">
        <div className="flex items-start gap-3">
          <img
            src={review.avatar}
            alt={review.name}
            className="w-12 h-12 rounded-full object-cover shrink-0"
          />
          <div className="flex-1">
            <div className="flex items-center gap-1.5 text-base font-bold text-[#212121] mb-1">
              {review.name}
              {review.verified && (
                // biome-ignore lint/a11y/noSvgWithoutTitle: <explanation>
<svg className="shrink-0" width="16" height="16" viewBox="0 0 16 16">
                  <circle cx="8" cy="8" r="8" fill="#4285F4"/>
                  <path d="M11 5L7 9L5 7" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              )}
            </div>
            <div className="text-sm text-[#70757A]">{review.date}</div>
          </div>
        </div>
        <div className="flex items-center gap-2 mt-3">
          {renderStars(review.rating)}
          <span className="text-sm text-[#70757A]">({review.rating}/5)</span>
        </div>
      </div>

      <p className="text-[15px] leading-6 text-[#212121] mb-4 flex-grow">
        {review.text}
      </p>

      {review.platform && (
        <div className="flex items-center pt-4 border-t border-[#F0F0F0] mt-auto">
          <div className="flex items-center">
            {getPlatformLogo(review.platform)}
          </div>
        </div>
      )}
    </div>
  )
}

export default ReviewCard
