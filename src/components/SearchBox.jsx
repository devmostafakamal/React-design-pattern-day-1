import React, { useRef, useState } from "react";

function SearchBox() {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const timerRef = useRef(null);

  //   const handleChange = (e) => {
  //     const value = e.target.value;
  //     setQuery(value);
  //     // console.log(query);

  //     // আগের timer বাতিল করো
  //     clearTimeout(timerRef.current);
  //     timerRef.current = setTimeout(async () => {
  //       if (!value) {
  //         setResults([]);
  //         return;
  //       }

  //       setLoading(true);
  //       // const data = await fetch(`/api/search?q=${value}`);
  //       // setResults(data);
  //       const data = await fetch(
  //         `https://jsonplaceholder.typicode.com/posts?q=${value}`,
  //       );
  //       const result = await data.json();
  //       console.log(result);
  //       setResults(result);
  //       setLoading(false);
  //     }, 500);
  //   };

  const handleChange = (e) => {
    const value = e.target.value;
    setQuery(value);
    clearTimeout(timerRef.current);
    timerRef.current = setTimeout(async () => {
      if (!value) {
        setResults([]);
        return;
      }
      setLoading(true);
      const data = await fetch(
        `https://jsonplaceholder.typicode.com/posts?q=${value}`,
      );
      const result = await data.json();
      setResults(result);
      setLoading(false);
    }, 500);
  };
  return (
    <div>
      <input
        type="text"
        placeholder="search"
        value={query}
        onChange={handleChange}
        className="px-4 py-2 bg-gray-300 "
      />
      {loading && <p>searching...</p>}
      {results.map((r) => (
        <p key={r.id}>{r.title}</p>
      ))}
    </div>
  );
}

export default SearchBox;
