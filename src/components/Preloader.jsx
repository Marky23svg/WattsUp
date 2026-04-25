import { useEffect, useState } from "react";

function Preloader({ children }) {
  const [loading, setLoading] = useState(true);
  const [progress, setProgress] = useState(0);
  const [fadeOut, setFadeOut] = useState(false);

  useEffect(() => {
    // Simple setTimeout for progress updates
    const duration = 900;
    const interval = 30; // Update every 30ms
    const steps = duration / interval;
    let currentProgress = 0;
    const increment = 100 / steps;
    
    const timer = setInterval(() => {
      currentProgress += increment;
      if (currentProgress >= 100) {
        setProgress(100);
        clearInterval(timer);
        setTimeout(() => {
          setFadeOut(true);
          setTimeout(() => setLoading(false), 300);
        }, 500);
      } else {
        setProgress(Math.floor(currentProgress));
      }
    }, interval);
    
    return () => clearInterval(timer);
  }, []);

  if (loading) {
    return (
      <div className={`fixed inset-0 bg-gradient-to-br from-[#2c3e50] to-[#2ecc71] z-50 flex flex-col justify-center items-center transition-opacity duration-300 ${fadeOut ? 'opacity-0' : 'opacity-100'}`}>
        <div className="text-center w-72 max-w-[85%]">
          {/* Logo Animation */}
         

          {/* Progress Percentage */}
          <div className="mb-3">
            <span className="text-4xl font-light text-white">
              {progress}
            </span>
            <span className="text-xl text-white/60">%</span>
          </div>

          {/* Progress Bar */}
          <div className="h-[3px] bg-white/20 rounded-full overflow-hidden">
            <div 
              className="h-full bg-white rounded-full transition-[width] duration-200 ease-out"
              style={{ width: `${progress}%` }}
            />
          </div>

          <p className="mt-4 text-sm text-white/60 font-light">
            Finding the best charging stations for you
          </p>
        </div>
      </div>
    );
  }

  return children;
}

export default Preloader;