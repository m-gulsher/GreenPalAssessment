import React, { useState } from 'react'

function WhyChooseUs() {
  const [isExpanded, setIsExpanded] = useState(false)

  return (
    <div className="bg-[#E5F6FD] relative"> {/* page bg */}
      <div className="max-w-3xl mx-auto py-16 px-6">
        <h2 className="text-3xl font-bold text-[#212121] mb-4 text-center">
          Why Homeowners Choose GreenPal
        </h2>

        <p className="text-base text-[#424242] text-center mb-10 leading-relaxed">
          At GreenPal, we believe lawn care should be simple, trustworthy, and above all, dependable. That's why thousands of homeowners across the country use our platform to connect with reliable lawn professionals—without the hassle.
        </p>

        <div className="mb-12">
          <div className="w-full rounded-lg overflow-hidden shadow-lg">
            <img
              src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&h=600&fit=crop"
              alt="Beautiful house with green lawn"
              className="w-full h-auto"
            />
          </div>
        </div>

        <div className="space-y-10">
          <section>
            <h3 className="text-2xl font-bold text-[#212121] mb-3">
              Your Lawn, Your Way
            </h3>
            <p className="text-base text-[#424242] leading-relaxed">
              Get matched with local, vetted professionals ready to mow, edge, or clean up your yard on your schedule. Submit a request, receive multiple quotes, and select the best fit for your needs— easy, transparent, and fast.
            </p>
          </section>

          <section>
            <h3 className="text-2xl font-bold text-[#212121] mb-3">
              Real Results You Can See
            </h3>
            <p className="text-base text-[#424242] leading-relaxed">
              Nothing proves our commitment like seeing clean, manicured lawns after we're done. Check out our before-and-after gallery to see how yards across neighborhood blocks get transformed.
            </p>
          </section>

          <section>
            <h3 className="text-2xl font-bold text-[#212121] mb-3">
              Overwhelmingly Positive Feedback
            </h3>
            <p className="text-base text-[#424242] mb-4 leading-relaxed">
              GreenPal users consistently report high satisfaction:
            </p>
            <ul className="list-disc list-inside space-y-2 text-base text-[#424242]">
              <li>Loved for punctuality and reliability</li>
              <li>Praised for responsive communication</li>
              <li>Valued for fair pricing & no hidden fees</li>
            </ul>
          </section>

          <section className="relative">
            <h3 className="text-2xl font-bold text-[#212121] mb-3">
              Recognized & Respected
            </h3>
            <div
              className={`text-base text-[#424242] leading-relaxed overflow-hidden transition-all duration-300 ${
                isExpanded ? 'max-h-none opacity-100' : 'max-h-16 opacity-70'
              }`}
              aria-expanded={isExpanded}
            >
              <p>
                We're proud to have been featured in media and to hold strong verified ratings on Trustpilot, Google Reviews, and similar sites.
              </p>
            </div>

            {!isExpanded && (
              <div className="absolute bottom-0 left-0 right-0 h-10 bg-gradient-to-t from-[#f3f7fb] to-transparent pointer-events-none" />
            )}
          </section>
        </div>

        <div className="mt-8 flex justify-center">
          <button
            onClick={() => setIsExpanded(!isExpanded)}
            className="inline-block px-8 py-3 bg-white border border-gray-300 rounded-full text-base font-medium text-[#212121] hover:bg-gray-50 transition-colors shadow-sm max-w-xs w-auto text-center"
          >
            {isExpanded ? 'Read Less' : 'Read More'}
          </button>
        </div>
      </div>

      {/* BIGGER Grass - positioned to overlap the next section */}
      <div className="absolute left-0 right-0 bottom-[-37px] overflow-hidden leading-none pointer-events-none">
        <svg viewBox="0 0 1200 80" className="w-full h-24 fill-[#6ba040]">
          {/* increased height and same jagged pattern */}
          <path d="M0,80 L0,58 L30,40 L60,58 L90,28 L120,54 L150,34 L180,58 L210,22 L240,46 L270,40 L300,72 L330,28 L360,56 L390,34 L420,58 L450,18 L480,46 L510,40 L540,72 L570,28 L600,54 L630,34 L660,60 L690,18 L720,48 L750,40 L780,74 L810,26 L840,56 L870,36 L900,60 L930,16 L960,48 L990,40 L1020,72 L1050,22 L1080,54 L1110,36 L1140,62 L1170,18 L1200,50 L1200,80 Z" />
        </svg>
      </div>
    </div>
  )
}

export default WhyChooseUs
