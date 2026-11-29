import { useEffect, useState } from "react";
import { formatTime } from "../utility/format_time";

export function useSessionTimer(initialSeconds = 0) {
  const [seconds, setSeconds] = useState(initialSeconds);
  const [isRunning, setIsRunning] = useState(true);

  useEffect(() => {
    if (!isRunning) return;

    const intervalId = setInterval(() => {
      setSeconds(prev => prev + 1);
    }, 1000);

    return () => clearInterval(intervalId);
  }, [isRunning]);

  function toggleTimer() {
    setIsRunning(prev => !prev);
  }

  function resetTimer() {
    setSeconds(0);
  }

  const formattedTime = formatTime(seconds);

  return {
    seconds,
    formattedTime,
    isRunning,
    toggleTimer,
    resetTimer,
  };
}