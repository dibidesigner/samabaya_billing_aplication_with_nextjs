import { useState, useEffect } from 'react';

// Hook for real-time clock with seconds
export const useLiveClock = (updateInterval: number = 1000) => {
  const [currentTime, setCurrentTime] = useState<Date>(new Date());

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTime(new Date());
    }, updateInterval);

    return () => clearInterval(interval);
  }, [updateInterval]);

  return currentTime;
};

// Hook with formatted time including seconds
export const useLiveTimeString = (format: '12h' | '24h' = '12h') => {
  const currentTime = useLiveClock();
  
  return currentTime.toLocaleTimeString('en-US', {
    hour12: format === '12h',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit'
  });
};

// Hook that returns all time formats
export const useLiveDateTime = () => {
  const currentTime = useLiveClock();
  
  return {
    time12h: currentTime.toLocaleTimeString('en-US', {
      hour12: true,
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit'
    }),
    time24h: currentTime.toLocaleTimeString('en-US', {
      hour12: false,
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit'
    }),
    date: currentTime.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    }),
    fullDateTime: currentTime.toLocaleString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: true
    }),
    timestamp: currentTime.getTime()
  };
};