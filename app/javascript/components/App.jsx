// app/javascript/components/App.jsx
import React from "react"
import Navbar from "./Navbar"
import HeroSection from "./HeroSection"
import Reviews from "./Reviews"
import WhyChooseUs from "./WhyChooseUs"
import GetQuotes from "./GetQuotes"
import FAQ from "./FAQ"
import Footer from "./Footer"

export default function App() {
  return (
    <div className="min-h-screen bg-gray-100 text-gray-800">
      <Navbar />
      <div className="">
        <HeroSection />
      </div>
      <Reviews />
      <WhyChooseUs />
      <GetQuotes />
      <FAQ />
      <Footer />
    </div>
  )
}

