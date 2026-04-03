import React, { useRef, useState } from "react";
// search with debounce
function PostList() {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const timerRef = useRef(null);
  // const handleSearch = (e) => {
  //   const value = e.target.value;
  //   setQuery(value);
  //   clearTimeout(timerRef.current);
  //   timerRef.current = setTimeout(async () => {
  //     if (!value) return;
  //     setLoading(true);
  //     const data = await fetch(
  //       `https://jsonplaceholder.typicode.com/posts?q=${value}`,
  //     );
  //     const result = await data.json();
  //     setResults(result);
  //     setLoading(false);
  //   }, 500);
  // };

  const handleSearch = (e) => {
    const value = e.target.value;
    setQuery(value);
    setLoading(true);
    timerRef.current = setTimeout(async () => {
      if (!value) return;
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
        onChange={handleSearch}
      />
      {loading && <p> searching...</p>}
      {results.map((r) => (
        <p key={r.id}>{r.title}</p>
      ))}
    </div>
  );
}

export default PostList;
