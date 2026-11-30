import { useState, useRef, useCallback, useEffect } from 'react';

export function useTimer() {
  const [seconds, setSeconds] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const [totalSeconds, setTotalSeconds] = useState(60);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const start = useCallback((duration: number = 60) => {
    setTotalSeconds(duration);
    setSeconds(duration);
    setIsRunning(true);
  }, []);

  const pause = useCallback(() => {
    setIsRunning(false);
  }, []);

  const resume = useCallback(() => {
    setIsRunning(true);
  }, []);

  const reset = useCallback(() => {
    setIsRunning(false);
    setSeconds(0);
    setTotalSeconds(60);
  }, []);

  useEffect(() => {
    if (isRunning && seconds > 0) {
      intervalRef.current = setInterval(() => {
        setSeconds(prev => {
          if (prev <= 1) {
            setIsRunning(false);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [isRunning, seconds]);

  const percentage = totalSeconds > 0 ? (seconds / totalSeconds) * 100 : 0;
  const isWarning = seconds <= 10 && seconds > 0;
  const isFinished = seconds === 0 && totalSeconds > 0;

  return {
    seconds,
    isRunning,
    totalSeconds,
    percentage,
    isWarning,
    isFinished,
    start,
    pause,
    resume,
    reset,
  };
}
