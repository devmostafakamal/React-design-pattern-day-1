import React, { useRef, useState } from "react";

function Counter() {
  const [count, setCount] = useState(0);
  const prevCountRef = useRef();
  const handleIncrement = () => {
    prevCountRef.current = count;
    setCount((prev) => prev + 1);
  };

  const prevCount = prevCountRef.current;
  return (
    <div>
      <p>Now:{count}</p>
      <p>Previous:{prevCount}</p>
      <button
        onClick={handleIncrement}
        className="px-4 py-2 border rounded bg-blue-400"
      >
        Increment
      </button>
    </div>
  );
}

export default Counter;
