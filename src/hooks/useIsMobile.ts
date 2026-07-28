import { useState, useEffect } from 'react';

/** True mobile = touch device. Narrow desktop windows still get the full XP desktop. */
function checkIsMobile(): boolean {
  if (typeof window === 'undefined') return false;
  const isTouchDevice = window.matchMedia('(hover: none) and (pointer: coarse)').matches;
  const isVerySmall = window.innerWidth < 480;
  return isTouchDevice || isVerySmall;
}

export function useIsMobile(): boolean {
  const [isMobile, setIsMobile] = useState(checkIsMobile);

  useEffect(() => {
    const mq = window.matchMedia('(hover: none) and (pointer: coarse)');
    const handleChange = () => setIsMobile(checkIsMobile());
    mq.addEventListener('change', handleChange);
    window.addEventListener('resize', handleChange);
    return () => {
      mq.removeEventListener('change', handleChange);
      window.removeEventListener('resize', handleChange);
    };
  }, []);

  return isMobile;
}
