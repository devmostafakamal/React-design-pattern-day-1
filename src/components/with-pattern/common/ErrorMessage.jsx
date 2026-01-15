import React from "react";

function ErrorMessage({ title, message, onRetry }) {
  return (
    <div className="max-w-md mx-auto mt-20 p-6 bg-red-50 border border-red-200 rounded-lg text-center">
      <h3 className="text-lg font-semibold text-red-600">{title}</h3>
      <p className="mt-2 text-red-500">{message}</p>
      <button
        onClick={onRetry}
        className="mt-4 px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700"
      >
        Try Again
      </button>
    </div>
  );
}

export default ErrorMessage;
