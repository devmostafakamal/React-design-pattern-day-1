import { useState, useRef } from "react";

const initialQuestions = [
  { id: 1, text: "বাংলাদেশের রাজধানী কোথায়?" },
  { id: 2, text: "পৃথিবীর সবচেয়ে বড় মহাসাগর কোনটি?" },
  { id: 3, text: "সূর্য থেকে পৃথিবীর দূরত্ব কত?" },
  { id: 4, text: "মানবদেহে কতটি হাড় আছে?" },
];

export default function DragSwapQuestions() {
  const [questions, setQuestions] = useState(initialQuestions);
  const [draggingIndex, setDraggingIndex] = useState(null);
  const [overIndex, setOverIndex] = useState(null);
  const [swapped, setSwapped] = useState(null); // {a, b} indices that just swapped

  const dragIndex = useRef(null);

  const handleDragStart = (index) => {
    dragIndex.current = index;
    setDraggingIndex(index);
  };

  const handleDragEnter = (index) => {
    if (dragIndex.current === index) return;
    setOverIndex(index);
  };

  const handleDrop = (index) => {
    const from = dragIndex.current;
    const to = index;

    if (from === to || from === null) return;

    const newQuestions = [...questions];
    // Swap
    [newQuestions[from], newQuestions[to]] = [
      newQuestions[to],
      newQuestions[from],
    ];
    setQuestions(newQuestions);
    setSwapped({ a: from, b: to });
    setTimeout(() => setSwapped(null), 700);

    dragIndex.current = null;
    setDraggingIndex(null);
    setOverIndex(null);
  };

  const handleDragEnd = () => {
    dragIndex.current = null;
    setDraggingIndex(null);
    setOverIndex(null);
  };

  const getCardStyle = (index) => {
    const isDragging = draggingIndex === index;
    const isOver = overIndex === index;
    const isSwappedA = swapped?.a === index;
    const isSwappedB = swapped?.b === index;

    let bg = "white";
    let border = "2px solid #e2e8f0";
    let shadow = "0 2px 8px rgba(0,0,0,0.06)";
    let opacity = 1;
    let transform = "scale(1)";
    let transition = "all 0.2s ease";

    if (isDragging) {
      opacity = 0.45;
      transform = "scale(0.97)";
      border = "2px dashed #94a3b8";
      bg = "#f8fafc";
    } else if (isOver) {
      bg = "#eff6ff";
      border = "2px solid #3b82f6";
      shadow = "0 0 0 4px rgba(59,130,246,0.15)";
      transform = "scale(1.02)";
    } else if (isSwappedA || isSwappedB) {
      bg = "#f0fdf4";
      border = "2px solid #22c55e";
      shadow = "0 0 0 4px rgba(34,197,94,0.15)";
      transform = "scale(1.03)";
      transition = "all 0.35s cubic-bezier(0.34, 1.56, 0.64, 1)";
    }

    return {
      background: bg,
      border,
      boxShadow: shadow,
      opacity,
      transform,
      transition,
      borderRadius: "12px",
      padding: "18px 20px",
      marginBottom: "12px",
      cursor: isDragging ? "grabbing" : "grab",
      display: "flex",
      alignItems: "center",
      gap: "14px",
      userSelect: "none",
    };
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "linear-gradient(135deg, #f0f4ff 0%, #fafafa 100%)",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        fontFamily: "'Noto Serif Bengali', 'SolaimanLipi', serif",
        padding: "40px 20px",
      }}
    >
      {/* Header */}
      <div style={{ textAlign: "center", marginBottom: "32px" }}>
        <div
          style={{
            fontSize: "28px",
            fontWeight: "700",
            color: "#1e293b",
            marginBottom: "8px",
            letterSpacing: "-0.5px",
          }}
        >
          প্রশ্ন সাজান
        </div>
        <div
          style={{
            fontSize: "14px",
            color: "#64748b",
            background: "white",
            padding: "8px 18px",
            borderRadius: "100px",
            border: "1px solid #e2e8f0",
            display: "inline-flex",
            alignItems: "center",
            gap: "6px",
          }}
        >
          <span>☰</span> টেনে এনে দুটো প্রশ্ন অদলবদল করুন
        </div>
      </div>

      {/* Card List */}
      <div style={{ width: "100%", maxWidth: "520px" }}>
        {questions.map((q, index) => (
          <div
            key={q.id}
            draggable
            onDragStart={() => handleDragStart(index)}
            onDragEnter={() => handleDragEnter(index)}
            onDragOver={(e) => e.preventDefault()}
            onDrop={() => handleDrop(index)}
            onDragEnd={handleDragEnd}
            style={getCardStyle(index)}
          >
            {/* Number Badge */}
            <div
              style={{
                minWidth: "34px",
                height: "34px",
                borderRadius: "50%",
                background:
                  overIndex === index && draggingIndex !== index
                    ? "#3b82f6"
                    : "#f1f5f9",
                color:
                  overIndex === index && draggingIndex !== index
                    ? "white"
                    : "#475569",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontWeight: "700",
                fontSize: "15px",
                transition: "all 0.2s",
              }}
            >
              {index + 1}
            </div>

            {/* Question Text */}
            <div
              style={{
                flex: 1,
                fontSize: "16px",
                color: "#334155",
                lineHeight: "1.5",
              }}
            >
              {q.text}
            </div>

            {/* Drag Handle Icon */}
            <div
              style={{
                color: "#cbd5e1",
                fontSize: "18px",
                display: "flex",
                flexDirection: "column",
                gap: "2px",
              }}
            >
              {["⠿"].map((_, i) => (
                <div key={i} style={{ display: "flex", gap: "3px" }}>
                  {[0, 1].map((j) => (
                    <div
                      key={j}
                      style={{
                        width: "4px",
                        height: "4px",
                        borderRadius: "50%",
                        background: "#94a3b8",
                      }}
                    />
                  ))}
                </div>
              ))}
              <div style={{ display: "flex", gap: "3px" }}>
                {[0, 1].map((j) => (
                  <div
                    key={j}
                    style={{
                      width: "4px",
                      height: "4px",
                      borderRadius: "50%",
                      background: "#94a3b8",
                    }}
                  />
                ))}
              </div>
              <div style={{ display: "flex", gap: "3px" }}>
                {[0, 1].map((j) => (
                  <div
                    key={j}
                    style={{
                      width: "4px",
                      height: "4px",
                      borderRadius: "50%",
                      background: "#94a3b8",
                    }}
                  />
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Order Display */}
      <div
        style={{
          marginTop: "28px",
          padding: "14px 24px",
          background: "white",
          borderRadius: "12px",
          border: "1px solid #e2e8f0",
          fontSize: "13px",
          color: "#64748b",
          display: "flex",
          gap: "10px",
          alignItems: "center",
        }}
      >
        <span style={{ fontWeight: "600", color: "#475569" }}>
          বর্তমান ক্রম:
        </span>
        {questions.map((q, i) => (
          <span
            key={q.id}
            style={{ display: "flex", alignItems: "center", gap: "6px" }}
          >
            <span
              style={{
                background: "#f1f5f9",
                borderRadius: "6px",
                padding: "3px 10px",
                fontWeight: "600",
                color: "#334155",
              }}
            >
              প্রশ্ন {q.id}
            </span>
            {i < questions.length - 1 && (
              <span style={{ color: "#cbd5e1" }}>→</span>
            )}
          </span>
        ))}
      </div>
    </div>
  );
}
