import React, { useRef, useState } from "react";

function Timer() {
  const [seconds, setSeconds] = useState(0);
  const intervelRef = useRef(null);
  const startTimer = () => {
    if (intervelRef.current) return;
    intervelRef.current = setInterval(() => {
      setSeconds((prev) => prev + 1);
    }, 1000);
  };
  const stopTimer = () => {
    clearInterval(intervelRef.current);
    intervelRef.current = null;
  };
  return (
    <div>
      <p>Second:{seconds}</p>
      <div className="flex items-center gap-2">
        {" "}
        <button
          className="px-4 py-2 bg-gray-300 border rounded"
          onClick={startTimer}
        >
          start
        </button>
        <button
          className="px-4 py-2 bg-gray-300 border rounded"
          onClick={stopTimer}
        >
          stop
        </button>
      </div>
    </div>
  );
}

export default Timer;
