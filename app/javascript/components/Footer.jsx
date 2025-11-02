import React from 'react'

function Footer() {
  const cities = [
    "Tucson, AZ", "San Diego, CA", "Albuquerque, NM", "El Paso, TX", "Los Angeles, CA", "Bakersfield, CA",
    "Salt Lake City, UT", "Lake Tahoe, NV", "Denver, CO", "Lubbock, TX", "Midland, TX", "Amarillo, TX",
    "Reno, NV", "San Jose, CA", "Sacramento, CA", "Abilene, TX", "Boise, ID", "Spring, TX",
    "Yukon, OK", "Oklahoma City, OK", "Moore, OK", "Norman, OK", "Edmond, OK", "Alamo Heights, TX",
    "White Settlement, TX", "San Antonio, TX", "Midwest City, OK", "Benbrook, TX", "Saginaw, TX", "Laredo, TX",
    "Killeen, TX", "Fort Worth, TX", "Converse, TX", "Schertz, TX", "Haltom City, TX", "Cibolo, TX",
    "Roanoke, TX", "Keller, TX", "North Richland Hills, TX", "New Braunfels, TX", "Denton, TX", "Hurst, TX",
    "Bedford, TX", "Flower Mound, TX", "Waco, TX", "Mansfield, TX", "Grapevine, TX", "Arlington, TX",
    "Euless, TX", "Austin, TX", "Lewisville, TX", "Grand Prairie, TX", "Seguin, TX", "Windemere, TX",
    "Irving, TX", "The Colony, TX", "Frisco, TX", "De Soto, TX", "Dallas, TX", "Richardson, TX",
    "Lancaster, TX", "Plano, TX", "Mc Kinney, TX", "Garland, TX", "Mesquite, TX", "Wylie, TX",
    "Burleson, TX", "Tulsa, OK", "Corpus Christi, TX", "Mc Allen, TX", "Katy, TX", "Cypress, TX",
    "Cinco Ranch, TX", "Tomball, TX", "Rosenberg, TX", "Conroe, TX", "The Woodlands, TX", "Mission Bend, TX",
    "Portland, OR", "Sugar Land, TX", "Stafford, TX", "Missouri City, TX", "Brownsville, TX", "Aldine, TX",
    "Bellaire, TX", "Houston, TX", "Porter, TX", "Humble, TX", "Belleville, MO", "Atascocita, TX",
    "Spokane, WA", "Pearland, TX", "Pasadena, TX", "Omaha, NE", "Friendswood, TX", "League City, TX",
    "Baytown, TX", "Kansas City, MO"
  ]

  return (
    <footer className="bg-[#1e3a5f] text-white">
      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12 mb-12">
          {/* Left Column */}
          <div className="space-y-8">
            {/* GreenPal Section */}
            <div>
              <div className="flex items-center mb-6">
                <span className="text-3xl font-bold uppercase tracking-wide">Green</span>
                <span className="text-3xl font-bold uppercase tracking-wide ml-1 relative">
                  Pal
                  <svg width="24" height="24" viewBox="0 0 24 24" className="absolute -top-1 -right-6" fill="#228B22">
                    <path d="M12 2C15.31 2 18 4.69 18 8C18 11.31 15.31 14 12 14C8.69 14 6 11.31 6 8C6 4.69 8.69 2 12 2Z"/>
                    <path d="M12 16C14.67 16 22 17.56 22 20V22H2V20C2 17.56 9.33 16 12 16Z"/>
                  </svg>
                </span>
              </div>
              <p className="text-sm text-gray-300 leading-relaxed mb-3">
                GreenPal is hands-down the easiest way to book a local lawn care company for yard maintenance services at an affordable price. If you're looking for same day lawn mowing or next day lawn cutting services you're at the right place.
              </p>
              <p className="text-sm text-gray-300 leading-relaxed">
                GreenPal is the easiest way to book a lawn mowing services near me at the touch of a button without even having to make a phone call.
              </p>
            </div>

            {/* Providers Section */}
            <div>
              <h3 className="text-lg font-semibold mb-4">Providers</h3>
              <ul className="space-y-2">
                <li><a href="#" className="text-sm text-gray-300 hover:text-white transition-colors">Apply to be a GreenPal</a></li>
                <li><a href="#" className="text-sm text-gray-300 hover:text-white transition-colors">Business Guides</a></li>
                <li><a href="#" className="text-sm text-gray-300 hover:text-white transition-colors">Vendor Free Lawn</a></li>
              </ul>
            </div>
          </div>

          {/* Middle Column */}
          <div className="space-y-8">
            {/* GreenPal Links Section */}
            <div>
              <h3 className="text-lg font-semibold mb-4">GreenPal</h3>
              <ul className="space-y-2">
                <li><a href="#" className="text-sm text-gray-300 hover:text-white transition-colors">Lawn Care Blog</a></li>
                <li><a href="#" className="text-sm text-gray-300 hover:text-white transition-colors">Snow Removal Services</a></li>
                <li><a href="#" className="text-sm text-gray-300 hover:text-white transition-colors">Frequently Asked Questions</a></li>
                <li><a href="#" className="text-sm text-gray-300 hover:text-white transition-colors">Affordable Lawn Care</a></li>
                <li><a href="#" className="text-sm text-gray-300 hover:text-white transition-colors">Lawn Care Near Me</a></li>
                <li><a href="#" className="text-sm text-gray-300 hover:text-white transition-colors">Lawn Mowing Tips</a></li>
              </ul>
            </div>

            {/* Services Section */}
            <div>
              <ul className="space-y-2">
                <li><a href="#" className="text-sm text-gray-300 hover:text-white transition-colors">Landscaping</a></li>
                <li><a href="#" className="text-sm text-gray-300 hover:text-white transition-colors">Yard Clean Up Tips</a></li>
                <li><a href="#" className="text-sm text-gray-300 hover:text-white transition-colors">Order Lawn Care</a></li>
                <li><a href="#" className="text-sm text-gray-300 hover:text-white transition-colors">GreenPal Reviews</a></li>
                <li><a href="#" className="text-sm text-gray-300 hover:text-white transition-colors">Contact Us</a></li>
                <li><a href="#" className="text-sm text-gray-300 hover:text-white transition-colors">About Us</a></li>
              </ul>
            </div>
          </div>

          {/* Right Column - Social Media and Apps */}
          <div className="space-y-8">
            {/* Connect with us */}
            <div>
              <h3 className="text-lg font-semibold mb-4">Connect with us</h3>
              <div className="flex gap-4">
                <a href="#" className="w-10 h-10 rounded-full bg-white flex items-center justify-center hover:bg-blue-100 transition-colors">
                  <span className="text-[#1877F2] font-bold text-lg">f</span>
                </a>
                <a href="#" className="w-10 h-10 rounded-full bg-white flex items-center justify-center hover:bg-gray-100 transition-colors">
                  <span className="text-black font-bold text-lg">X</span>
                </a>
                <a href="#" className="w-10 h-10 rounded-full bg-white flex items-center justify-center hover:bg-red-100 transition-colors">
                  <span className="text-[#E60023] font-bold text-lg">P</span>
                </a>
                <a href="#" className="w-10 h-10 rounded-full bg-white flex items-center justify-center hover:bg-pink-100 transition-colors">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" className="text-pink-600">
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                  </svg>
                </a>
              </div>
            </div>

            {/* App Download Section */}
            <div>
              <h3 className="text-lg font-semibold mb-4">Get the remote control for your lawn</h3>
              <div className="flex flex-col gap-3">
                <button className="flex items-center gap-3 px-4 py-3 bg-[#2a4a6f] border-2 border-white rounded-lg hover:bg-[#3a5a7f] transition-colors">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="white">
                    <path d="M8 5v14l11-7z"/>
                  </svg>
                  <span className="text-white font-semibold">Play Store</span>
                </button>
                <button className="flex items-center gap-3 px-4 py-3 bg-[#2a4a6f] border-2 border-white rounded-lg hover:bg-[#3a5a7f] transition-colors">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="white">
                    <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z"/>
                  </svg>
                  <span className="text-white font-semibold">App Store</span>
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Cities List */}
        <div className="mb-12">
          <div className="text-sm text-gray-400 leading-relaxed">
            {cities.join(' ')}
          </div>
        </div>

        {/* Footer Bottom */}
        <div className="border-t border-gray-600 pt-8">
          <div className="flex flex-col md:flex-row justify-center items-center gap-4 md:gap-8">
            <a href="#" className="text-sm text-gray-300 hover:text-white transition-colors underline">
              Privacy Policy
            </a>
            <a href="#" className="text-sm text-gray-300 hover:text-white transition-colors underline">
              Terms & Conditions
            </a>
          </div>
          <div className="text-center mt-6">
            <p className="text-sm text-gray-400">
              Copyright © 2025 GreenPal Co. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer

