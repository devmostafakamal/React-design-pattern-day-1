import React, { useState } from "react";
const budgets = [
  { id: 1, amount: 1000, year: 2024 },
  { id: 2, amount: 1000, year: 2025 },
  { id: 3, amount: 1000, year: 2024 },
  { id: 4, amount: 1000, year: 2023 },
];
const availableYear = [...new Set(budgets.map((b) => b.year))].sort(
  (a, b) => b - a,
);
console.log(availableYear);
function Budget() {
  const [selectedYear, setSelectedYear] = useState("all");

  return (
    <div className="relative inline-block">
      <select
        onChange={(e) => setSelectedYear(e.target.value)}
        className="appearance-none border rounded px-4 py-2 bg-sky-200 pr-8 cursor-pointer"
      >
        <option value="all">All Year</option>
        {availableYear.map((year) => (
          <option key={year} value={year}>
            {year}
          </option>
        ))}
      </select>

      {/* কাস্টম আইকন */}
      <span className="pointer-events-none absolute right-2 top-1/2 -translate-y-1/2 text-gray-600">
        ▼
      </span>
    </div>
  );
}

export default Budget;
