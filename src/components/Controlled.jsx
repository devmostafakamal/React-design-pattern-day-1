import React, { useRef, useState } from "react";

function Controlled() {
  const [name, setName] = useState("");
  const nameRef = useRef();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name) {
      nameRef.current.focus();
    }
    console.log(name);
    setName("");
  };
  return (
    <div>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="write your name"
          value={name}
          ref={nameRef}
          className="px-4 py-2 bg-gray-300  outline-none"
          onChange={(e) => setName(e.target.value)}
        />
        <button
          type="submit"
          className="px-4 py-2 border rounded outline-none "
        >
          submit
        </button>
      </form>
    </div>
  );
}

export default Controlled;
