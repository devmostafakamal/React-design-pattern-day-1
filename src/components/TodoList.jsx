import React, { useState } from "react";
const initialTodos = [
  { id: 1, text: "Buy groceries" },
  { id: 2, text: "Do laundry" },
  { id: 3, text: "Read a Book" },
];
function TodoList() {
  const [todos, setTodos] = useState(initialTodos);
  const deleteFirst = () => setTodos((prev) => prev.slice(1));
  const reset = () => setTodos(initialTodos);

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <h1 className="text-2xl font-bold text-center mb-2">
        Index as Key — The Problem
      </h1>
      <p className="text-center text-gray-500 mb-8 text-sm">
        Type something in each input box, then click "Delete First Item"
      </p>
      <div className="grid grid-cols-2 gap-8 max-w-3xl mx-auto">
        {/* BAD SIDE */}
        <div>
          <div className="bg-red-100 border border-red-400 rounded-lg p-3 mb-4">
            <h2 className="font-bold text-red-700 text-lg">❌ key = index</h2>
            <code className="text-xs text-red-600">key={"{index}"}</code>
          </div>

          {todos.map((todo, index) => (
            <div
              key={index}
              className="flex items-center gap-2 bg-white border rounded-lg p-3 mb-2 shadow-sm"
            >
              <span className="text-xs bg-red-100 text-red-600 px-2 py-1 rounded font-mono">
                key={index}
              </span>
              <span className="font-medium w-28 text-sm">{todo.text}</span>
              <input
                type="text"
                placeholder="type here..."
                className="border border-gray-300 rounded px-2 py-1 text-sm flex-1"
              />
            </div>
          ))}
        </div>
        {/* Buttons */}
      </div>
      <div className="flex justify-center gap-4 mt-8">
        <button
          onClick={deleteFirst}
          className="bg-red-500 text-white px-6 py-2 rounded-lg hover:bg-red-600 font-medium"
        >
          🗑 Delete First Item
        </button>
        <button
          onClick={reset}
          className="bg-gray-500 text-white px-6 py-2 rounded-lg hover:bg-gray-600 font-medium"
        >
          🔄 Reset
        </button>
      </div>
    </div>
  );
}

export default TodoList;
