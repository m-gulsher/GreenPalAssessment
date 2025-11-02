import React from "react"

export default function HeroSection() {
  return (
    <div
      className="relative w-full h-[80vh] md:h-[70vh] bg-cover bg-center flex flex-col justify-between items-center py-10 px-6 sm:px-10"
      style={{
        backgroundImage: `url('https://i.postimg.cc/RFQ8PfP6/grass.png')`,
        fontFamily: "Inter, sans-serif",
      }}
    >
      <div className="absolute inset-0 bg-black/60" />
      <div className="relative z-10 flex flex-col items-center max-w-4xl mx-auto text-white mt-8 mb-12">
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-center mb-6">
          Lawn Care Service Reviews
        </h1>
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-normal text-center leading-snug mb-8">
          Why <span className="text-amber-400">3,476,819</span> homeowners trust GreenPal
        </h2>
        <p className="text-lg sm:text-xl md:text-2xl font-light text-center max-w-2xl mb-12 opacity-90">
          We make lawn care simple: get multiple free quotes, compare lawn care companies, and book with confidence.
        </p>
      </div>
      <div className="relative z-10 w-full mb-4 max-w-xl">
        <div className="flex flex-row justify-around items-center bg-white/10 p-4 rounded-xl shadow-2xl border border-white/20 mx-auto">
          <div className="text-center px-2">
            <p className="text-xl sm:text-3xl font-extrabold text-white">25,000+</p>
            <p className="text-xs sm:text-sm font-medium text-gray-300 whitespace-nowrap">Verified Reviews</p>
          </div>
          <div className="w-px h-8 bg-gray-400 opacity-50 shrink-0" />
          <div className="text-center px-2">
            <p className="text-xl sm:text-3xl font-extrabold text-white">5,000+</p>
            <p className="text-xs sm:text-sm font-medium text-gray-300 whitespace-nowrap">Service Providers</p>
          </div>
          <div className="w-px h-8 bg-gray-400 opacity-50 shrink-0" />
          <div className="text-center px-2">
            <p className="text-xl sm:text-3xl font-extrabold text-white">4.8</p>
            <p className="text-xs sm:text-sm font-medium text-gray-300 whitespace-nowrap">Average Rating</p>
          </div>
        </div>
      </div>
    </div>
  )
}
