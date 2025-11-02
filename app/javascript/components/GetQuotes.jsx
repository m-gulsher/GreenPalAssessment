import React from 'react'

function GetQuotes() {
  return (
    <div className="relative min-h-[39px] overflow-hidden">
      {/* Lawn section */}
      {/* Use negative margin to pull this section up so grass overlaps seamlessly */}
      <div className="relative bg-gradient-to-b from-[#6ba040] to-[#4a7d28] py-20 px-6 -mt-6">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4 leading-tight">
            Get your free lawn<br/>mowing quotes
          </h2>

          <p className="text-base md:text-lg text-white/95 mb-8 leading-relaxed">
            reviewed lawn care professionals in your city who want your business
          </p>

          <button 
            type="button"
            className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-orange-500 to-yellow-500 rounded-lg text-white font-bold text-lg hover:shadow-lg transition-all transform hover:-translate-y-1"
          >
            Get Free Quotes
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-label="Arrow right">
              <title>Arrow right</title>
              <path d="M7.5 15L12.5 10L7.5 5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>
        </div>
      </div>
    </div>
  )
}

export default GetQuotes
