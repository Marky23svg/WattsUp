import React from 'react'
import { useNavigate } from 'react-router-dom'
import { PiLightningFill } from "react-icons/pi";

function LearnMore() {
  const navigate = useNavigate();
  const currentYear = new Date().getFullYear();

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#2c3e50] to-[#2ecc71] relative overflow-hidden">
      {/* Animated Background Circles */}
      <div className="absolute top-[-50%] right-[-20%] w-[500px] h-[500px] bg-white/5 rounded-full pointer-events-none" />
      <div className="absolute bottom-[-30%] left-[-10%] w-[400px] h-[400px] bg-white/3 rounded-full pointer-events-none" />

      {/* Header */}
      <div className="relative z-10 bg-[#2c3e50]/50 backdrop-blur-sm border-b border-white/10">
        <div className="flex justify-between items-center p-4 max-w-6xl mx-auto">
          <div className="flex items-center gap-3">
            <div className="bg-white/10 p-2 rounded-full">
              <PiLightningFill className='text-amber-300 drop-shadow-[0_0_8px_#f59e0b] text-2xl' />
            </div>
            <div>
              <h1 className="text-xl font-bold text-white">WattsUp</h1>
              <p className="text-xs text-white/70">Learn More</p>
            </div>
          </div>
          <button
            onClick={() => navigate("/")}
            className="bg-white/20 hover:bg-white/10 border border-white/20 hover:border-white/70 text-white px-4 py-2 rounded-xl text-sm font-semibold transition-all duration-300 cursor-pointer"
          >
            Back
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="relative z-10 max-w-6xl mx-auto p-5 py-8">
        
        {/* Hero Section */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 border border-white/20 bg-white/15 backdrop-blur-sm px-6 py-2 rounded-full mb-4">
            
            <span className="text-white font-medium">About WattsUp</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-extrabold text-white mb-4">
            Making EV Charging 
            <span className="text-green-300"> Accessible for Everyone</span>
          </h1>
          <p className="text-lg text-white/80 max-w-2xl mx-auto">
            WattsUp was created to solve a simple problem: EV owners need to find charging stations 
            quickly without jumping through hoops. No accounts, no subscriptions, no tracking.
          </p>
        </div>

        {/* Features Grid */}
        <h2 className="text-2xl font-bold text-white mb-6">
          Features
        </h2>
        
        <div className="grid md:grid-cols-3 gap-5 mb-12">
          {/* Feature 1 */}
          <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20 hover:bg-white/15 transition-all duration-300">
            <div className="bg-white/15 p-3 rounded-xl w-12 h-12 flex items-center justify-center mb-4">
              <span className="text-green-400 text-xl font-bold">1</span>
            </div>
            <h3 className="text-lg font-semibold text-white mb-2">No Login Required</h3>
            <p className="text-sm text-white/70 leading-relaxed">
              Just open the app and start finding charging stations instantly. No signup, no passwords, no personal data collected.
            </p>
          </div>

          {/* Feature 2 */}
          <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20 hover:bg-white/15 transition-all duration-300">
            <div className="bg-white/15 p-3 rounded-xl w-12 h-12 flex items-center justify-center mb-4">
              <span className="text-green-400 text-xl font-bold">2</span>
            </div>
            <h3 className="text-lg font-semibold text-white mb-2">Find Nearby Stations</h3>
            <p className="text-sm text-white/70 leading-relaxed">
              Automatically detects your location and shows all public EV charging stations within 20km radius.
            </p>
          </div>

          {/* Feature 3 */}
          <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20 hover:bg-white/15 transition-all duration-300">
            <div className="bg-white/15 p-3 rounded-xl w-12 h-12 flex items-center justify-center mb-4">
              <span className="text-green-400 text-xl font-bold">3</span>
            </div>
            <h3 className="text-lg font-semibold text-white mb-2">Interactive Map</h3>
            <p className="text-sm text-white/70 leading-relaxed">
              Visualize all stations on a live map with real-time distance tracking and easy-to-read markers.
            </p>
          </div>

          {/* Feature 4 */}
          <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20 hover:bg-white/15 transition-all duration-300">
            <div className="bg-white/15 p-3 rounded-xl w-12 h-12 flex items-center justify-center mb-4">
              <span className="text-green-400 text-xl font-bold">4</span>
            </div>
            <h3 className="text-lg font-semibold text-white mb-2">One-Tap Directions</h3>
            <p className="text-sm text-white/70 leading-relaxed">
              Get turn-by-turn navigation to any charging station instantly with Google Maps integration.
            </p>
          </div>

          {/* Feature 5 */}
          <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20 hover:bg-white/15 transition-all duration-300">
            <div className="bg-white/15 p-3 rounded-xl w-12 h-12 flex items-center justify-center mb-4">
              <span className="text-green-400 text-xl font-bold">5</span>
            </div>
            <h3 className="text-lg font-semibold text-white mb-2">Connector Information</h3>
            <p className="text-sm text-white/70 leading-relaxed">
              Shows what type of connector each station has so you know if it fits your EV.
            </p>
          </div>

          {/* Feature 6 */}
          <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20 hover:bg-white/15 transition-all duration-300">
            <div className="bg-white/15 p-3 rounded-xl w-12 h-12 flex items-center justify-center mb-4">
              <span className="text-green-400 text-xl font-bold">6</span>
            </div>
            <h3 className="text-lg font-semibold text-white mb-2">100% Free</h3>
            <p className="text-sm text-white/70 leading-relaxed">
              No hidden costs, no premium tiers, no ads. WattsUp is completely free for everyone.
            </p>
          </div>
        </div>

        {/* About Developer Section */}
        <h2 className="text-2xl font-bold text-white mb-6">
          About the Developer
        </h2>
        
        <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20 mb-8">
          <div className="flex flex-col md:flex-row gap-6 items-start">
            {/* Developer Avatar */}
            <div className="flex-shrink-0">
              <div className="bg-white/15 p-4 h-16 w-16 justify-center flex items-center rounded-full">
                <span className="text-white text-3xl font-bold">M</span>
              </div>
            </div>
            
            {/* Developer Info */}
            <div className="flex-1">
              <h3 className="text-xl font-bold text-white mb-2">Mark Justin Canuel</h3>
              <p className="text-white/70 mb-4">
                A passionate 3rd year IT student and car enthusiast on a mission to become a software engineer, 
                building WattsUp to make EV charging accessible for everyone.
              </p>
              
              
            </div>
          </div>
        </div>

        {/* Stats Section */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
          <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-4 border border-white/20">
            <div className="text-3xl font-bold text-white">50K+</div>
            <div className="text-xs text-white/70">Charging Stations</div>
          </div>
          <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-4 border border-white/20">
            <div className="text-3xl font-bold text-white">100+</div>
            <div className="text-xs text-white/70">Countries</div>
          </div>
          <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-4 border border-white/20">
            <div className="text-3xl font-bold text-white">24/7</div>
            <div className="text-xs text-white/70">Availability</div>
          </div>
          <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-4 border border-white/20">
            <div className="text-3xl font-bold text-white">100%</div>
            <div className="text-xs text-white/70">Free</div>
          </div>
        </div>

        {/* Footer */}
        <div className="text-center py-8 mt-8 border-t border-white/10">
          <p className="text-xs sm:text-sm text-white/60">
            WattsUp - Making EV charging accessible for everyone
          </p>
          <p className="text-xs sm:text-sm text-white/60 mt-2">
            © {currentYear} WattsUp. All rights reserved.
          </p>
        </div>
      </div>
    </div>
  )
}

export default LearnMore