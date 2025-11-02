import React from 'react'
import ReviewCard from './ReviewCard'

const getPlatformHeaderLogo = (platform) => {
  switch (platform.toLowerCase()) {
    case 'google':
      return (
        <svg width="40" height="40" viewBox="0 0 24 24" aria-label="Google Logo">
          <title>Google Logo</title>
          <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
          <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
          <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
          <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
        </svg>
      )
    case 'reddit':
      return (
        <svg width="32" height="32" viewBox="0 0 20 20" fill="none" aria-label="Reddit Logo">
          <title>Reddit Logo</title>
          <rect width="20" height="20" rx="10" fill="#FF4500"/>
          <path d="M10 0C4.47715 0 0 4.47715 0 10C0 15.5228 4.47715 20 10 20C15.5228 20 20 15.5228 20 10C20 4.47715 15.5228 0 10 0ZM14.5 10.5C14.5 10.7761 14.2761 11 14 11H13.5C13.2239 11 13 10.7761 13 10.5V9.5C13 9.22386 13.2239 9 13.5 9H14C14.2761 9 14.5 9.22386 14.5 9.5V10.5ZM6.5 10.5C6.5 10.7761 6.27614 11 6 11H5.5C5.22386 11 5 10.7761 5 10.5V9.5C5 9.22386 5.22386 9 5.5 9H6C6.27614 9 6.5 9.22386 6.5 9.5V10.5ZM10 14C8.34315 14 7 12.6569 7 11H6C6 13.2091 7.79086 15 10 15C12.2091 15 14 13.2091 14 11H13C13 12.6569 11.6569 14 10 14ZM10 8C9.44772 8 9 7.55228 9 7C9 6.44772 9.44772 6 10 6C10.5523 6 11 6.44772 11 7C11 7.55228 10.5523 8 10 8Z" fill="white"/>
        </svg>
      )
    case 'trustpilot':
      return (
        <svg width="32" height="32" viewBox="0 0 24 24" fill="none" aria-label="Trustpilot Logo">
          <title>Trustpilot Logo</title>
          <path fill="#00B67A" d="M12 0L7.7 9.6L0 8.4L6 12.6L1.8 24L12 17.4L22.2 24L18 12.6L24 8.4L16.3 9.6L12 0Z"/>
        </svg>
      )
    case 'facebook':
      return (
        <svg width="32" height="32" viewBox="0 0 24 24" fill="none" aria-label="Facebook Logo">
          <title>Facebook Logo</title>
          <rect width="24" height="24" rx="12" fill="#1877F2"/>
          <path d="M15 12h-2v-2h2V9.5C15 8.12 15.62 6 18 6h2V8h-1.5c-.83 0-1 0.5-1 1V10h2.5L19 12h-2v6h-4v-6z" fill="white"/>
        </svg>
      )
    case 'greenpal':
      return (
        <svg width="32" height="32" viewBox="0 0 24 24" fill="none" aria-label="GreenPal Logo">
          <title>GreenPal Logo</title>
          <circle cx="12" cy="12" r="10" fill="#1E9CE5"/>
          <path d="M12 7v10M7 12h10" stroke="white" strokeWidth="2" strokeLinecap="round"/>
        </svg>
      )
    default:
      return null
  }
}

function Reviews() {
  const platformSections = [
    {
      platform: 'google',
      rating: 4.8,
      reviewCount: 2348,
      reviews: [
        {
          id: 1,
          name: 'Chance Philips',
          avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Chance',
          date: 'Sep 25, 2025',
          rating: 5,
          verified: true,
          text: "I'm located in another state and have had GreenPal care for my lawn while it is on the market. They are responsive and timely. Plus the price is very reasonable. I appreciate their professionalism and attention to details.",
          platform: 'google'
        },
        {
          id: 2,
          name: 'Sarah Mitchell',
          avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah2',
          date: 'Oct 10, 2025',
          rating: 5,
          verified: true,
          text: 'Excellent service from start to finish. The lawn care provider was professional, punctual, and did outstanding work. Highly recommend GreenPal!',
          platform: 'google'
        },
        {
          id: 3,
          name: 'Michael Chen',
          avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Michael2',
          date: 'Oct 28, 2025',
          rating: 4,
          verified: true,
          text: 'Great experience overall. Easy to book, professional service, and my lawn looks amazing. Will definitely use again.',
          platform: 'google'
        },
        {
          id: 4,
          name: 'Jessica Williams',
          avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Jessica2',
          date: 'Nov 5, 2025',
          rating: 5,
          verified: true,
          text: 'Fantastic service! The team was knowledgeable, friendly, and left my yard looking pristine. Very satisfied with GreenPal.',
          platform: 'google'
        }
      ]
    },
    {
      platform: 'reddit',
      rating: 4.9,
      reviewCount: 2848,
      reviews: [
        {
          id: 5,
          name: 'Jaydon Press',
          avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Jaydon',
          date: 'Sep 25, 2025',
          rating: 5,
          verified: false,
          text: "We started with them 5+ years ago and just switched our lawn fertilization, pest control to them last year as well and they have done a fantastic job! The lawn teams we have had work with me regarding when and how to trim our shrubs.",
          platform: 'reddit'
        },
        {
          id: 6,
          name: 'Alex Rivera',
          avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Alex',
          date: 'Oct 15, 2025',
          rating: 5,
          verified: false,
          text: 'Absolutely love GreenPal! Found them through a recommendation and they exceeded all expectations. Great pricing and even better results.',
          platform: 'reddit'
        },
        {
          id: 7,
          name: 'Taylor Brown',
          avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Taylor',
          date: 'Nov 1, 2025',
          rating: 5,
          verified: false,
          text: 'Been using GreenPal for over a year now. Consistent quality, always on time, and they really listen to what you want. Can not recommend enough.',
          platform: 'reddit'
        },
        {
          id: 8,
          name: 'Morgan Lee',
          avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Morgan',
          date: 'Nov 18, 2025',
          rating: 4,
          verified: false,
          text: 'Solid service provider. Good communication, professional staff, and competitive pricing. My lawn has never looked better.',
          platform: 'reddit'
        }
      ]
    },
    {
      platform: 'trustpilot',
      rating: 4.7,
      reviewCount: 1923,
      reviews: [
        {
          id: 9,
          name: 'David Thompson',
          avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=David2',
          date: 'Oct 5, 2025',
          rating: 5,
          verified: true,
          text: 'Outstanding service from GreenPal! They transformed my lawn completely. Professional, reliable, and excellent value for money.',
          platform: 'trustpilot'
        },
        {
          id: 10,
          name: 'Emma Wilson',
          avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Emma',
          date: 'Oct 22, 2025',
          rating: 5,
          verified: true,
          text: 'Highly recommend GreenPal. The booking process was smooth, the team arrived on time, and the results speak for themselves. Five stars!',
          platform: 'trustpilot'
        },
        {
          id: 11,
          name: 'Ryan Cooper',
          avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Ryan',
          date: 'Nov 10, 2025',
          rating: 4,
          verified: true,
          text: 'Very pleased with the service. GreenPal connected me with a great provider. Professional work and reasonable rates.',
          platform: 'trustpilot'
        },
        {
          id: 12,
          name: 'Olivia Martinez',
          avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Olivia',
          date: 'Nov 25, 2025',
          rating: 5,
          verified: true,
          text: 'Perfect lawn care service! GreenPal made it so easy to find and book a provider. The quality of work exceeded my expectations.',
          platform: 'trustpilot'
        }
      ]
    },
    {
      platform: 'facebook',
      rating: 4.8,
      reviewCount: 1456,
      reviews: [
        {
          id: 13,
          name: 'Chris Johnson',
          avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Chris',
          date: 'Sep 30, 2025',
          rating: 5,
          verified: true,
          text: 'GreenPal is the real deal! Excellent customer service and the lawn looks fantastic. Already booked for next month.',
          platform: 'facebook'
        },
        {
          id: 14,
          name: 'Lauren Davis',
          avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Lauren',
          date: 'Oct 18, 2025',
          rating: 5,
          verified: true,
          text: 'So happy I found GreenPal! They made lawn care easy and affordable. My neighbors keep asking who does my yard!',
          platform: 'facebook'
        },
        {
          id: 15,
          name: 'Jordan Smith',
          avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Jordan',
          date: 'Nov 8, 2025',
          rating: 4,
          verified: true,
          text: 'Great experience overall. The provider was professional, thorough, and my lawn has never looked better. Worth every penny!',
          platform: 'facebook'
        },
        {
          id: 16,
          name: 'Casey Anderson',
          avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Casey',
          date: 'Nov 20, 2025',
          rating: 5,
          verified: true,
          text: 'Best lawn care service I have used! GreenPal connected me with a top-notch provider. Highly recommend to everyone.',
          platform: 'facebook'
        }
      ]
    },
    {
      platform: 'greenpal',
      rating: 4.9,
      reviewCount: 3642,
      reviews: [
        {
          id: 17,
          name: 'Sam Taylor',
          avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Sam',
          date: 'Sep 20, 2025',
          rating: 5,
          verified: true,
          text: 'GreenPal has been a game changer! Easy platform to use, great selection of providers, and the quality is consistently excellent.',
          platform: 'greenpal'
        },
        {
          id: 18,
          name: 'Avery Brown',
          avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Avery',
          date: 'Oct 12, 2025',
          rating: 5,
          verified: true,
          text: 'Love the convenience of GreenPal! Book online, see reviews, and get quality service every time. Could not be happier!',
          platform: 'greenpal'
        },
        {
          id: 19,
          name: 'Riley White',
          avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Riley',
          date: 'Nov 3, 2025',
          rating: 5,
          verified: true,
          text: 'Outstanding platform and service! GreenPal makes lawn care simple and stress-free. My yard looks amazing!',
          platform: 'greenpal'
        },
        {
          id: 20,
          name: 'Quinn Harris',
          avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Quinn',
          date: 'Nov 22, 2025',
          rating: 5,
          verified: true,
          text: 'GreenPal is fantastic! Great providers, easy booking, and incredible results. Best lawn care decision I have made.',
          platform: 'greenpal'
        }
      ]
    }
  ]

  return (
    <div className="min-h-screen bg-[#F5F5F5]">
      <div className="bg-white p-6 pb-10 relative z-[5]">
        {platformSections.map((section) => (
          <div key={section.platform} className="mb-12 last:mb-0">
            <div className="flex items-center gap-3 mb-8 pb-6 border-b border-[#E8EAED]">
              {getPlatformHeaderLogo(section.platform)}
              <div className="flex items-baseline gap-2 flex-wrap">
                <span className="text-xl font-medium text-[#212121] capitalize">
                  {section.platform}
                </span>
                <span className="text-[28px] font-bold text-[#212121]">
                  {section.rating}
                </span>
                <span className="text-base text-[#70757A]">
                  ({section.reviewCount} reviews)
                </span>
              </div>
            </div>

            <div className="overflow-x-auto mb-6 snap-x snap-mandatory scrollbar-hide">
              <div className="flex gap-4 items-stretch">
                {section.reviews.map((review) => (
                  <div key={review.id} className="snap-center shrink-0 flex">
                    <ReviewCard review={review} />
                  </div>
                ))}
              </div>
            </div>

            <button
              type="button"
              className="w-full max-w-[400px] mx-auto py-4 px-6 bg-white border-2 border-[#FF7B2E] rounded-full text-[#FF7B2E] text-base font-semibold cursor-pointer transition-all block hover:bg-[#FFF5F0] hover:-translate-y-0.5 hover:shadow-[0_4px_8px_rgba(255,123,46,0.2)] active:translate-y-0"
            >
              Show all {section.reviewCount} reviews
            </button>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Reviews
