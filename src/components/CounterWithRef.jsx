import React, { useRef, useState } from "react";

function CounterWithRef() {
  const countRef = useRef(0);
  const [renderCount, setRenderCount] = useState(0);
  const increment = () => {
    // countRef.current = countRef.current + 1;
    countRef.current += 1;
    console.log("Ref count:", countRef.current);
  };
  return (
    <div>
      <div>
        <h2>Ref count:{countRef.current}</h2>
        <button
          className="bg-purple-500 text-white p-1 rounded"
          onClick={increment}
        >
          increment count Ref
        </button>
      </div>
      <div>
        <h2>render count :{renderCount}</h2>
        <button
          className="bg-purple-500 text-white p-1 rounded"
          onClick={() => setRenderCount(renderCount + 1)}
        >
          force Re-render
        </button>
      </div>
    </div>
  );
}

export default CounterWithRef;
