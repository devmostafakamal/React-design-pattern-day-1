import React, { useEffect, useRef } from "react";

function AutoFocusInput() {
  const inputRef = useRef(null);
  // console.log(inputRef.current);
  useEffect(() => {
    inputRef.current.blur();
  }, []);
  return (
    <div>
      <input
        ref={inputRef}
        type="text"
        placeholder="type something..."
        className="border rounded-2xl p-2 my-3"
      />
    </div>
  );
}

export default AutoFocusInput;
