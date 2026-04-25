import { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { PiLightningFill } from "react-icons/pi";

function PageTransition({ children }) {
  const location = useLocation();
  const [isLoading, setIsLoading] = useState(false);
  const [displayChildren, setDisplayChildren] = useState(children);

  useEffect(() => {
    setIsLoading(true);
    const timer = setTimeout(() => {
      setDisplayChildren(children);
      const fadeTimer = setTimeout(() => {
        setIsLoading(false);
      }, 300);
      return () => clearTimeout(fadeTimer);
    }, 300);
    
    return () => clearTimeout(timer);
  }, [location, children]);

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center animate-in fade-in duration-500">
        <div className="text-center">
          <PiLightningFill className='text-amber-300 drop-shadow-[0_0_8px_#f59e0b] text-5xl mx-auto mb-2'/>
          <h2 className="text-2xl font-bold text-white">
            WattsUp</h2>
          <p className="text-sm text-white/70 mt-2">Loading...</p>
        </div>
      </div>
    );
  }

  return <div className="animate-in fade-in duration-500">{displayChildren}</div>;
}

export default PageTransition;