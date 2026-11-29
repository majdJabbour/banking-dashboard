"use client";

import { useSessionTimer } from "../hooks/use_session_timer";

export function SessionTimer() {
  const { seconds, formattedTime, isRunning, toggleTimer, resetTimer } =
    useSessionTimer(120);
  return (
    <div>
      <p>Session Time: {seconds}</p>
      <p>formated time : {formattedTime}</p>

      <button type="button" onClick={toggleTimer}>
        {isRunning ? "Pause" : "Resume"}
      </button>

      <div>
        <button type="button" onClick={resetTimer}>
          Reset Timer
        </button>
      </div>
    </div>
  );
}
