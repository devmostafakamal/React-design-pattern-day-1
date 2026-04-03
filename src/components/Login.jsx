import { useState, useEffect, useRef } from "react";

const COLORS = ["#00c8ff", "#ff00aa", "#7700ff", "#00ffcc"];

function Particle({ style }) {
  return <div className="absolute rounded-full opacity-0" style={style} />;
}

function Blob({ className }) {
  return (
    <div className={`fixed rounded-full blur-3xl opacity-15 ${className}`} />
  );
}

export default function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [focusedField, setFocusedField] = useState(null);
  const [particles, setParticles] = useState([]);
  const [angle, setAngle] = useState(0);
  const rafRef = useRef(null);

  // Spin the border angle
  useEffect(() => {
    let start = null;
    function animate(ts) {
      if (!start) start = ts;
      const elapsed = ts - start;
      setAngle((elapsed / 3000) * 360);
      rafRef.current = requestAnimationFrame(animate);
    }
    rafRef.current = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(rafRef.current);
  }, []);

  // Generate particles once
  useEffect(() => {
    const list = Array.from({ length: 35 }, (_, i) => ({
      id: i,
      left: `${Math.random() * 100}%`,
      duration: `${6 + Math.random() * 10}s`,
      delay: `${Math.random() * 10}s`,
      size: `${1 + Math.random() * 3}px`,
      color: COLORS[Math.floor(Math.random() * COLORS.length)],
    }));
    setParticles(list);
  }, []);

  const borderStyle = {
    background: `conic-gradient(from ${angle}deg, #ff00aa, #00c8ff, #7700ff, #00ffcc, #ff00aa)`,
    borderRadius: "22px",
    padding: "3px",
  };

  const glowStyle = {
    ...borderStyle,
    filter: "blur(14px)",
    opacity: 0.65,
    borderRadius: "26px",
  };

  return (
    <div
      className="min-h-screen flex items-center justify-center overflow-hidden"
      style={{ background: "#050510", fontFamily: "'Rajdhani', sans-serif" }}
    >
      {/* Google Fonts */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Orbitron:wght@400;700;900&family=Rajdhani:wght@300;400;600&display=swap');
        @keyframes blobFloat { 0%,100%{transform:translateY(0) scale(1)} 50%{transform:translateY(-30px) scale(1.1)} }
        @keyframes gradientShift { 0%{background-position:0% 50%} 50%{background-position:100% 50%} 100%{background-position:0% 50%} }
        @keyframes floatUp { 0%{transform:translateY(100vh) scale(0);opacity:0} 10%{opacity:1} 90%{opacity:.5} 100%{transform:translateY(-10vh) scale(1.5);opacity:0} }
        @keyframes pulseIcon { 0%,100%{transform:scale(1)} 50%{transform:scale(1.12)} }
        .blob-anim { animation: blobFloat 8s ease-in-out infinite; }
        .pulse-icon { animation: pulseIcon 2s ease-in-out infinite; }
        .particle { animation: floatUp linear infinite; }
        .btn-grad {
          background: linear-gradient(135deg, #00c8ff, #7700ff, #ff00aa);
          background-size: 200% 200%;
          animation: gradientShift 3s ease infinite;
          transition: transform 0.2s, box-shadow 0.3s;
        }
        .btn-grad:hover { transform: translateY(-2px); box-shadow: 0 8px 30px rgba(0,200,255,.45), 0 0 60px rgba(119,0,255,.25); }
        .btn-grad:active { transform: translateY(0); }
        body { overflow: hidden; }
      `}</style>

      {/* Background grid */}
      <div
        className="fixed inset-0 pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(rgba(0,200,255,.03) 1px,transparent 1px),linear-gradient(90deg,rgba(0,200,255,.03) 1px,transparent 1px)",
          backgroundSize: "40px 40px",
        }}
      />

      {/* Ambient blobs */}
      <Blob
        className="blob-anim w-72 h-72 top-10 left-4"
        style={{ background: "#00c8ff", animationDelay: "0s" }}
      />
      <div
        className="fixed rounded-full blur-3xl opacity-15 blob-anim w-64 h-64 bottom-10 right-4"
        style={{ background: "#ff00aa", animationDelay: "-4s" }}
      />
      <div
        className="fixed rounded-full blur-3xl opacity-15 blob-anim w-52 h-52 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
        style={{ background: "#7700ff", animationDelay: "-2s" }}
      />

      {/* Floating particles */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        {particles.map((p) => (
          <div
            key={p.id}
            className="particle absolute rounded-full"
            style={{
              left: p.left,
              width: p.size,
              height: p.size,
              background: p.color,
              animationDuration: p.duration,
              animationDelay: p.delay,
              bottom: 0,
            }}
          />
        ))}
      </div>

      {/* Card wrapper with spinning border */}
      <div
        className="relative z-10"
        style={{ padding: "3px", borderRadius: "22px" }}
      >
        {/* Glow layer */}
        <div className="absolute inset-0 -m-1.5" style={glowStyle} />
        {/* Spinning border layer */}
        <div className="absolute inset-0" style={borderStyle} />

        {/* Card */}
        <div
          className="relative z-10 rounded-2xl"
          style={{
            background: "#0a0a1a",
            padding: "48px 40px",
            width: "360px",
            border: "1px solid rgba(255,255,255,0.05)",
          }}
        >
          {/* Header */}
          <div className="text-center mb-9">
            <span className="pulse-icon block text-3xl mb-3">💫</span>
            <h1
              className="text-xl font-black uppercase tracking-widest"
              style={{
                fontFamily: "'Orbitron', monospace",
                background: "linear-gradient(90deg, #00c8ff, #ff00aa)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              Login
            </h1>
          </div>

          {/* Username */}
          <div className="relative mb-4">
            <span
              className="absolute left-4 top-1/2 -translate-y-1/2 text-base pointer-events-none transition-all duration-300"
              style={{
                color:
                  focusedField === "user" ? "#00c8ff" : "rgba(255,255,255,0.3)",
              }}
            >
              👤
            </span>
            <input
              type="text"
              placeholder="Username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              onFocus={() => setFocusedField("user")}
              onBlur={() => setFocusedField(null)}
              className="w-full rounded-xl text-white text-sm font-semibold outline-none transition-all duration-300"
              style={{
                background:
                  focusedField === "user"
                    ? "rgba(0,200,255,0.07)"
                    : "rgba(255,255,255,0.04)",
                border:
                  focusedField === "user"
                    ? "1px solid #00c8ff"
                    : "1px solid rgba(255,255,255,0.08)",
                boxShadow:
                  focusedField === "user"
                    ? "0 0 16px rgba(0,200,255,.18), inset 0 0 8px rgba(0,200,255,.06)"
                    : "none",
                padding: "14px 18px 14px 46px",
                fontFamily: "'Rajdhani', sans-serif",
                letterSpacing: "0.5px",
              }}
            />
          </div>

          {/* Password */}
          <div className="relative mb-5">
            <span
              className="absolute left-4 top-1/2 -translate-y-1/2 text-base pointer-events-none transition-all duration-300"
              style={{
                color:
                  focusedField === "pass" ? "#00c8ff" : "rgba(255,255,255,0.3)",
              }}
            >
              🔒
            </span>
            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              onFocus={() => setFocusedField("pass")}
              onBlur={() => setFocusedField(null)}
              className="w-full rounded-xl text-white text-sm font-semibold outline-none transition-all duration-300"
              style={{
                background:
                  focusedField === "pass"
                    ? "rgba(0,200,255,0.07)"
                    : "rgba(255,255,255,0.04)",
                border:
                  focusedField === "pass"
                    ? "1px solid #00c8ff"
                    : "1px solid rgba(255,255,255,0.08)",
                boxShadow:
                  focusedField === "pass"
                    ? "0 0 16px rgba(0,200,255,.18), inset 0 0 8px rgba(0,200,255,.06)"
                    : "none",
                padding: "14px 18px 14px 46px",
                fontFamily: "'Rajdhani', sans-serif",
                letterSpacing: "0.5px",
              }}
            />
          </div>

          {/* Sign In */}
          <button
            className="btn-grad w-full rounded-xl text-white text-xs font-black uppercase tracking-widest py-4 border-none cursor-pointer"
            style={{
              fontFamily: "'Orbitron', monospace",
              boxShadow: "0 4px 20px rgba(0,200,255,.3)",
            }}
          >
            Sign In
          </button>

          {/* Footer links */}
          <div className="flex justify-between mt-5">
            <a
              href="#"
              className="text-xs font-semibold no-underline transition-colors duration-200 hover:text-cyan-400"
              style={{
                color: "rgba(255,255,255,0.35)",
                fontFamily: "'Rajdhani', sans-serif",
              }}
            >
              Forgot Password
            </a>
            <a
              href="#"
              className="text-xs font-semibold no-underline transition-colors duration-200"
              style={{ color: "#ff00aa", fontFamily: "'Rajdhani', sans-serif" }}
              onMouseEnter={(e) => (e.target.style.color = "#ff55cc")}
              onMouseLeave={(e) => (e.target.style.color = "#ff00aa")}
            >
              Sign up
            </a>
          </div>

          {/* Divider */}
          <div className="flex items-center gap-3 my-5">
            <div
              className="flex-1 h-px"
              style={{ background: "rgba(255,255,255,0.07)" }}
            />
            <span
              className="text-xs tracking-widest"
              style={{
                color: "rgba(255,255,255,0.2)",
                fontFamily: "'Rajdhani', sans-serif",
              }}
            >
              OR
            </span>
            <div
              className="flex-1 h-px"
              style={{ background: "rgba(255,255,255,0.07)" }}
            />
          </div>

          {/* Social buttons */}
          <div className="flex gap-2.5">
            {["G", "f", "𝕏"].map((label) => (
              <button
                key={label}
                className="flex-1 py-3 rounded-xl text-lg font-bold cursor-pointer transition-all duration-200 hover:-translate-y-0.5"
                style={{
                  background: "rgba(255,255,255,0.03)",
                  border: "1px solid rgba(255,255,255,0.08)",
                  color: "rgba(255,255,255,0.5)",
                  fontFamily: "'Orbitron', monospace",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = "rgba(255,255,255,0.08)";
                  e.currentTarget.style.borderColor = "rgba(255,255,255,0.2)";
                  e.currentTarget.style.color = "#fff";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = "rgba(255,255,255,0.03)";
                  e.currentTarget.style.borderColor = "rgba(255,255,255,0.08)";
                  e.currentTarget.style.color = "rgba(255,255,255,0.5)";
                }}
              >
                {label}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
