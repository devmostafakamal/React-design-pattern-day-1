import { useState } from "react";

const initialTodos = [
  { id: 1, text: "Buy groceries" },
  { id: 2, text: "Do laundry" },
  { id: 3, text: "Read a book" },
];

export default function TodoList2() {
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

          {todos.map((todo) => (
            <div
              key={todo.id}
              className="flex items-center gap-2 bg-white border rounded-lg p-3 mb-2 shadow-sm"
            >
              <span className="text-xs bg-red-100 text-red-600 px-2 py-1 rounded font-mono">
                key={todo.id}
              </span>
              <span className="font-medium w-28 text-sm">{todo.text}</span>
              <input
                type="text"
                placeholder="type here..."
                className="border border-gray-300 rounded px-2 py-1 text-sm flex-1"
              />
            </div>
          ))}

          <div className="mt-4 bg-red-50 border border-red-200 rounded-lg p-3 text-xs text-red-700 space-y-1">
            <p className="font-bold">What goes wrong:</p>
            <p>• You type "milk" next to "Buy groceries"</p>
            <p>• You delete "Buy groceries"</p>
            <p>• Now "Do laundry" shows "milk" in its input ❌</p>
            <p>• Because key=0 still exists, React reused the old DOM</p>
          </div>
        </div>

        {/* GOOD SIDE */}
        {/* <div>
          <div className="bg-green-100 border border-green-400 rounded-lg p-3 mb-4">
            <h2 className="font-bold text-green-700 text-lg">✅ key = id</h2>
            <code className="text-xs text-green-600">key={"{todo.id}"}</code>
          </div>

          {todos.map((todo) => (
            <div
              key={todo.id}
              className="flex items-center gap-2 bg-white border rounded-lg p-3 mb-2 shadow-sm"
            >
              <span className="text-xs bg-green-100 text-green-600 px-2 py-1 rounded font-mono">
                key={todo.id}
              </span>
              <span className="font-medium w-28 text-sm">{todo.text}</span>
              <input
                type="text"
                placeholder="type here..."
                className="border border-gray-300 rounded px-2 py-1 text-sm flex-1"
              />
            </div>
          ))}

          <div className="mt-4 bg-green-50 border border-green-200 rounded-lg p-3 text-xs text-green-700 space-y-1">
            <p className="font-bold">Why this works:</p>
            <p>• You type "milk" next to "Buy groceries"</p>
            <p>• You delete "Buy groceries"</p>
            <p>• key=1 is gone, key=2 and key=3 stay intact ✅</p>
            <p>• Each input stays correctly tied to its item</p>
          </div>
        </div> */}
      </div>

      {/* Buttons */}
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

      {/* Explanation */}
      {/* <div className="max-w-3xl mx-auto mt-8 bg-yellow-50 border border-yellow-200 rounded-xl p-5">
        <h3 className="font-bold text-yellow-800 mb-3">
          🧠 How to see the bug yourself:
        </h3>
        <ol className="text-sm text-yellow-700 space-y-2 list-decimal list-inside">
          <li>
            Type <strong>"milk"</strong> in the first input (Buy groceries) on
            BOTH sides
          </li>
          <li>
            Type <strong>"blue"</strong> in the second input (Do laundry) on
            BOTH sides
          </li>
          <li>
            Click <strong>"Delete First Item"</strong>
          </li>
          <li>
            <strong>Left side (index key):</strong> "Do laundry" now shows
            "milk" — WRONG! Input state leaked to wrong item.
          </li>
          <li>
            <strong>Right side (id key):</strong> "Do laundry" still shows
            "blue" — Correct! ✅
          </li>
        </ol>

        <div className="mt-4 bg-white rounded-lg p-4 border border-yellow-200">
          <p className="font-bold text-gray-700 mb-2">Why does this happen?</p>
          <p className="text-sm text-gray-600">
            React uses <code className="bg-gray-100 px-1 rounded">key</code> to
            decide which DOM element to keep or destroy. With{" "}
            <code className="bg-gray-100 px-1 rounded">key=index</code>, after
            deleting the first item, React sees{" "}
            <code className="bg-gray-100 px-1 rounded">key=0</code> still exists
            — so it <strong>reuses the same input DOM node</strong>, just
            changing the label text. The input's internal value never gets
            cleared. With{" "}
            <code className="bg-gray-100 px-1 rounded">key=id</code>, React
            knows <code className="bg-gray-100 px-1 rounded">key=1</code> is
            gone forever and destroys its DOM completely.
          </p>
        </div>
      </div> */}
    </div>
  );
}
