import React, { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { FaLocationDot, FaMap, FaCarSide } from "react-icons/fa6";
import { PiLightningFill } from "react-icons/pi";
import { MdKeyboardDoubleArrowRight } from "react-icons/md";

function Welcome() {
    const navigate = useNavigate();
    const [isTransitioning, setIsTransitioning] = useState(false);
    const [fadeOut, setFadeOut] = useState(false);

    // Handle navigation with animation
    const handleGetStarted = () => {
        setFadeOut(true);

        setTimeout(() => {
            setIsTransitioning(true);
            setTimeout(() => {
                navigate("/home");
            }, 500);
        }, 300);
    };

    // Handle browser back button - show loading
    useEffect(() => {
        const handlePopState = () => {
            setIsTransitioning(true);
            setTimeout(() => {
                setIsTransitioning(false);
            }, 500);
        };

        window.addEventListener('popstate', handlePopState);
        return () => window.removeEventListener('popstate', handlePopState);
    }, []);



    return (
        <div className={`min-h-screen relative overflow-hidden transition-opacity duration-300 ${fadeOut ? 'opacity-0' : 'opacity-100'}`}>
            {/* Animated Background Circles */}
            <div className="absolute top-[-50%] right-[-20%] w-[500px] h-[500px] bg-white/5 rounded-full pointer-events-none" />
            <div className="absolute bottom-[-30%] left-[-10%] w-[400px] h-[400px] bg-white/3 rounded-full pointer-events-none" />

            {/* Main Content */}
            <div className="relative z-10 min-h-screen flex items-center justify-center p-5">
                <div className="max-w-[1200px] w-full mx-auto grid md:grid-cols-2 gap-[60px] items-center">

                    {/* Left Column - Hero Text */}
                    <div className="text-center md:text-left">
                        {/* Logo Badge */}
                        <div className="inline-flex items-center gap-2 bg-white/15 backdrop-blur-sm px-4 py-2 rounded-full mb-6">
                            <span className="text-xl"><PiLightningFill className='text-amber-300 drop-shadow-[0_0_8px_#f59e0b]' /></span>
                            <span className="text-white font-medium text-sm">WattsUp</span>
                        </div>

                        {/* Hero Title */}
                        <h1 className="text-3xl md:text-5xl sm:text-5xl font-extrabold text-white mb-5 leading-tight tracking-tight">
                            Find EV Charging
                            <br />
                            Stations{' '}
                            <span className="bg-white/20 px-2 mt-2 pb-1 rounded-2xl inline-block">
                                Anywhere
                            </span>
                        </h1>

                        {/* Description */}
                        <p className="text-lg text-white/90 leading-relaxed mb-8 max-w-[500px] mx-auto md:mx-0">
                            Never worry about running out of charge again.
                            Find public EV charging stations near you or along your route.
                        </p>

                        {/* CTA Buttons */}
                        <div className="flex gap-4 flex-wrap justify-center md:justify-start">
                            <button
                                onClick={handleGetStarted}
                                className="bg-white text-[#2c3e50] px-8 py-3.5 text-base font-semibold rounded-xl cursor-pointer transition-all duration-300 flex items-center gap-2 shadow-md hover:-translate-y-0.5 hover:shadow-lg"
                            >
                                Get Started
                                <span className="text-lg"><MdKeyboardDoubleArrowRight /></span>
                            </button>

                            <button
                                onClick={() => navigate("/learn-more")}
                                className="bg-transparent text-white border-2 border-white/30 px-8 py-3.5 text-base font-semibold rounded-xl cursor-pointer transition-all duration-300 hover:border-white hover:bg-white/10"
                            >
                                Learn More
                            </button>
                        </div>

                        {/* Trust Badges */}
                        <div className="flex gap-6 mt-12 flex-wrap justify-center md:justify-start">
                            <div className="flex items-center gap-2">
                                <span className="text-sm text-white/80">No need to Login</span>
                            </div>
                           
                        </div>
                    </div>

                    {/* Right Column - Feature Cards */}
                    <div>
                        <div className="bg-white/10 backdrop-blur-md rounded-2xl p-8 border border-white/20">

                            {/* Feature 1 */}
                            <div className="flex items-start gap-4 mb-7 p-4 bg-white/5 rounded-xl transition-all duration-300 hover:bg-white/10">
                                <div className="text-3xl bg-white/15 p-3 rounded-xl min-w-[56px] text-center">
                                    <FaLocationDot className='text-white' />
                                </div>
                                <div>
                                    <h3 className="text-lg font-semibold text-white mb-1.5">
                                        Nearest Stations
                                    </h3>
                                    <p className="text-sm text-white/70 leading-relaxed">
                                        Find all public EV charging stations closest to your current location
                                    </p>
                                </div>
                            </div>

                            {/* Feature 2 */}
                            <div className="flex items-start gap-4 mb-7 p-4 bg-white/5 rounded-xl transition-all duration-300 hover:bg-white/10">
                                <div className="text-3xl bg-white/15 p-3 rounded-xl min-w-[56px] text-center">
                                    <FaMap className='text-white' />
                                </div>
                                <div>
                                    <h3 className="text-lg font-semibold text-white mb-1.5">
                                        Interactive Map
                                    </h3>
                                    <p className="text-sm text-white/70 leading-relaxed">
                                        Visualize all stations on a live map with real-time distance tracking
                                    </p>
                                </div>
                            </div>

                            {/* Feature 3 */}
                            <div className="flex items-start gap-4 p-4 bg-white/5 rounded-xl transition-all duration-300 hover:bg-white/10">
                                <div className="text-3xl bg-white/15 p-3 rounded-xl min-w-[56px] text-center">
                                    <FaCarSide className='text-white' />
                                </div>
                                <div>
                                    <h3 className="text-lg font-semibold text-white mb-1.5">
                                        One-Tap Directions
                                    </h3>
                                    <p className="text-sm text-white/70 leading-relaxed">
                                        Get turn-by-turn navigation to any charging station instantly
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* Stats */}
                        <div className="flex justify-between mt-6 text-center">
                            <div>
                                <div className="text-3xl font-bold text-white">100%</div>
                                <div className="text-xs text-white/70">Free</div>
                            </div>
                            <div>
                                <div className="text-3xl font-bold text-white">Offline</div>
                                <div className="text-xs text-white/70">Mode</div>
                            </div>
                            <div>
                                <div className="text-3xl font-bold text-white">24/7</div>
                                <div className="text-xs text-white/70">Available</div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Footer */}
            <div className="sm:absolute bottom-0 left-0 right-0 text-center py-5 border-t border-white/10 backdrop-blur-md">
                <p className="m-0 text-xs sm:text-sm text-white/70">
                    WattsUp - Making EV charging accessible for everyone. Made by Mark Justin Canuel
                </p>
            </div>
        </div>
    )
}

export default Welcome