import { useState, useEffect, useRef, useCallback } from "react";

const WORD_BANK = [
  "the","quick","brown","fox","jumps","over","lazy","dog","pack","my","box","with","five","dozen","liquor","jugs",
  "how","vexingly","daft","zebras","jump","sphinx","of","black","quartz","judge","my","vow","two","driven","jocks",
  "help","fax","unique","glazed","beryl","wave","keyboard","monitor","screen","mouse","typing","speed","test",
  "react","javascript","developer","software","engineer","creative","design","colorful","vibrant","awesome",
  "galaxy","universe","stellar","cosmic","infinite","beyond","digital","future","neon","pulse","rhythm","flow",
  "mountain","river","ocean","forest","thunder","lightning","rainbow","horizon","journey","explore","discover",
  "algorithm","function","variable","constant","boolean","integer","string","array","object","promise","async",
  "component","render","state","effect","context","reducer","dispatch","selector","store","action","payload",
  "beautiful","wonderful","fantastic","spectacular","extraordinary","magnificent","incredible","phenomenal"
];

const DURATIONS = [15, 30, 60, 120];

const QUOTES = [
  "The best way to predict the future is to create it.",
  "Code is like humor. When you have to explain it, it's bad.",
  "First, solve the problem. Then, write the code.",
  "Experience is the name everyone gives to their mistakes.",
  "In order to be irreplaceable, one must always be different.",
  "Java is to JavaScript what car is to carpet.",
  "The only way to learn a new programming language is by writing programs in it.",
  "Talk is cheap. Show me the code.",
];

function generateText(mode) {
  if (mode === "quote") {
    return QUOTES[Math.floor(Math.random() * QUOTES.length)];
  }
  const words = [];
  for (let i = 0; i < 60; i++) {
    words.push(WORD_BANK[Math.floor(Math.random() * WORD_BANK.length)]);
  }
  return words.join(" ");
}

const COLORS = {
  correct: "#4ade80",
  wrong: "#f87171",
  cursor: "#facc15",
  pending: "#94a3b8",
  accent1: "#818cf8",
  accent2: "#f472b6",
  accent3: "#34d399",
  accent4: "#fb923c",
};

const GRADIENTS = [
  "linear-gradient(135deg,#6366f1 0%,#ec4899 50%,#f59e0b 100%)",
  "linear-gradient(135deg,#10b981 0%,#3b82f6 50%,#8b5cf6 100%)",
  "linear-gradient(135deg,#f43f5e 0%,#f97316 50%,#facc15 100%)",
  "linear-gradient(135deg,#06b6d4 0%,#6366f1 50%,#ec4899 100%)",
];

// ─── Stat Card ────────────────────────────────────────────────
function StatCard({ label, value, unit = "", color, gradient, delay = 0, big = false }) {
  const [display, setDisplay] = useState(0);
  const [key, setKey] = useState(0);

  useEffect(() => {
    setKey(k => k + 1);
    const target = parseFloat(value) || 0;
    let start = 0;
    const step = target / 30;
    let raf;
    const animate = () => {
      start = Math.min(start + step, target);
      setDisplay(Number.isInteger(target) ? Math.round(start) : start.toFixed(1));
      if (start < target) raf = requestAnimationFrame(animate);
    };
    raf = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(raf);
  }, [value]);

  return (
    <div
      key={key}
      style={{
        background: "rgba(255,255,255,0.04)",
        border: `1px solid rgba(255,255,255,0.1)`,
        borderRadius: "20px",
        padding: big ? "28px 20px" : "18px 16px",
        textAlign: "center",
        backdropFilter: "blur(12px)",
        position: "relative",
        overflow: "hidden",
        animation: `fadeSlideUp 0.5s cubic-bezier(.16,1,.3,1) ${delay}ms both`,
        flex: 1,
        minWidth: big ? "120px" : "80px",
      }}
    >
      <div style={{
        position: "absolute", inset: 0,
        background: gradient || `radial-gradient(circle at 50% 0%, ${color}22 0%, transparent 70%)`,
        pointerEvents: "none",
      }} />
      <div style={{
        fontSize: big ? "clamp(2rem,5vw,3.5rem)" : "clamp(1.4rem,3.5vw,2.2rem)",
        fontFamily: "'Orbitron',monospace",
        fontWeight: 900,
        background: gradient || color,
        WebkitBackgroundClip: "text",
        WebkitTextFillColor: "transparent",
        lineHeight: 1.1,
        letterSpacing: "-1px",
      }}>
        {display}{unit}
      </div>
      <div style={{
        fontSize: "0.65rem",
        textTransform: "uppercase",
        letterSpacing: "2px",
        color: "#64748b",
        marginTop: "6px",
        fontWeight: 600,
      }}>{label}</div>
    </div>
  );
}

// ─── Timer Ring ───────────────────────────────────────────────
function TimerRing({ elapsed, total, running }) {
  const r = 48, cx = 60, cy = 60;
  const circ = 2 * Math.PI * r;
  const frac = Math.max(0, 1 - elapsed / total);
  const offset = circ * (1 - frac);
  const hue = Math.round(frac * 120);
  const color = `hsl(${hue}, 90%, 55%)`;
  const secs = Math.max(0, total - elapsed);

  return (
    <div style={{ position: "relative", width: 120, height: 120, flexShrink: 0 }}>
      <svg width="120" height="120" style={{ transform: "rotate(-90deg)" }}>
        <circle cx={cx} cy={cy} r={r} fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="8" />
        <circle
          cx={cx} cy={cy} r={r} fill="none"
          stroke={color} strokeWidth="8"
          strokeDasharray={circ}
          strokeDashoffset={offset}
          strokeLinecap="round"
          style={{
            transition: "stroke-dashoffset 0.3s ease, stroke 0.5s ease",
            filter: `drop-shadow(0 0 8px ${color})`,
          }}
        />
      </svg>
      <div style={{
        position: "absolute", inset: 0,
        display: "flex", flexDirection: "column",
        alignItems: "center", justifyContent: "center",
      }}>
        <div style={{
          fontFamily: "'Orbitron',monospace",
          fontSize: "1.8rem", fontWeight: 900,
          color,
          textShadow: `0 0 20px ${color}`,
          lineHeight: 1,
        }}>{secs}</div>
        <div style={{ fontSize: "0.55rem", color: "#475569", letterSpacing: "2px", marginTop: 2 }}>SEC</div>
      </div>
    </div>
  );
}

// ─── WPM Sparkline ────────────────────────────────────────────
function Sparkline({ data }) {
  if (!data || data.length < 2) return null;
  const W = 280, H = 70;
  const max = Math.max(...data, 1);
  const pts = data.map((v, i) => {
    const x = (i / (data.length - 1)) * W;
    const y = H - (v / max) * (H - 10) - 5;
    return `${x},${y}`;
  }).join(" ");

  const gradId = "spark-grad";
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width="100%" style={{ maxWidth: 320, height: 70 }}>
      <defs>
        <linearGradient id={gradId} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#6366f1" />
          <stop offset="50%" stopColor="#ec4899" />
          <stop offset="100%" stopColor="#f59e0b" />
        </linearGradient>
        <filter id="glow">
          <feGaussianBlur stdDeviation="2" result="blur" />
          <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
        </filter>
      </defs>
      <polyline
        points={pts}
        fill="none"
        stroke={`url(#${gradId})`}
        strokeWidth="2.5"
        strokeLinejoin="round"
        strokeLinecap="round"
        filter="url(#glow)"
      />
      {data.map((v, i) => {
        const x = (i / (data.length - 1)) * W;
        const y = H - (v / max) * (H - 10) - 5;
        return i === data.length - 1 ? (
          <circle key={i} cx={x} cy={y} r="4" fill="#facc15"
            style={{ filter: "drop-shadow(0 0 6px #facc15)" }} />
        ) : null;
      })}
    </svg>
  );
}

// ─── Results Screen ───────────────────────────────────────────
function Results({ wpm, rawWpm, accuracy, errors, combo, wpmHistory, onRetry, duration }) {
  const grade = wpm >= 80 ? { label: "S", color: "#facc15", tip: "Lightning Fast! 🚀" }
    : wpm >= 60 ? { label: "A", color: "#4ade80", tip: "Excellent Typist! ⚡" }
    : wpm >= 40 ? { label: "B", color: "#60a5fa", tip: "Good Job! 🎯" }
    : wpm >= 25 ? { label: "C", color: "#f97316", tip: "Keep Practicing! 💪" }
    : { label: "D", color: "#f87171", tip: "Don't Give Up! 🔥" };

  return (
    <div style={{
      display: "flex", flexDirection: "column", alignItems: "center",
      gap: "28px", padding: "20px 0",
      animation: "fadeSlideUp 0.6s cubic-bezier(.16,1,.3,1) both",
    }}>
      {/* Grade Badge */}
      <div style={{ textAlign: "center" }}>
        <div style={{
          width: "clamp(80px,20vw,110px)", height: "clamp(80px,20vw,110px)",
          borderRadius: "50%", margin: "0 auto 12px",
          background: `radial-gradient(circle, ${grade.color}33, transparent 70%)`,
          border: `3px solid ${grade.color}`,
          display: "flex", alignItems: "center", justifyContent: "center",
          boxShadow: `0 0 40px ${grade.color}66`,
          animation: "pulseGlow 2s ease-in-out infinite",
        }}>
          <span style={{
            fontFamily: "'Orbitron',monospace",
            fontSize: "clamp(2.5rem,8vw,3.5rem)",
            fontWeight: 900, color: grade.color,
          }}>{grade.label}</span>
        </div>
        <div style={{ fontSize: "clamp(1rem,3vw,1.2rem)", color: "#e2e8f0", fontWeight: 600 }}>
          {grade.tip}
        </div>
      </div>

      {/* Main Stats */}
      <div style={{ display: "flex", gap: "12px", width: "100%", flexWrap: "wrap" }}>
        <StatCard label="WPM" value={wpm} gradient={GRADIENTS[0]} delay={0} big />
        <StatCard label="Raw WPM" value={rawWpm} gradient={GRADIENTS[1]} delay={100} big />
        <StatCard label="Accuracy" value={accuracy} unit="%" gradient={GRADIENTS[2]} delay={200} big />
      </div>

      {/* Secondary Stats */}
      <div style={{ display: "flex", gap: "12px", width: "100%", flexWrap: "wrap" }}>
        <StatCard label="Errors" value={errors} color={errors > 5 ? COLORS.wrong : COLORS.correct} delay={300} />
        <StatCard label="Best Combo" value={combo} color={COLORS.accent1} delay={400} />
        <StatCard label="Duration" value={duration} unit="s" color={COLORS.accent2} delay={500} />
      </div>

      {/* Sparkline */}
      {wpmHistory.length > 1 && (
        <div style={{
          width: "100%",
          background: "rgba(255,255,255,0.03)",
          border: "1px solid rgba(255,255,255,0.08)",
          borderRadius: "16px",
          padding: "16px 20px",
          animation: "fadeSlideUp 0.6s 0.5s both",
        }}>
          <div style={{ fontSize: "0.6rem", letterSpacing: "3px", color: "#64748b", marginBottom: "10px", textTransform: "uppercase" }}>
            WPM over time
          </div>
          <Sparkline data={wpmHistory} />
        </div>
      )}

      {/* Retry */}
      <button
        onClick={onRetry}
        style={{
          padding: "14px 48px",
          borderRadius: "50px",
          border: "none",
          background: GRADIENTS[0],
          color: "#fff",
          fontFamily: "'Orbitron',monospace",
          fontSize: "0.85rem",
          fontWeight: 700,
          letterSpacing: "2px",
          cursor: "pointer",
          boxShadow: "0 4px 30px rgba(99,102,241,0.5)",
          transition: "transform 0.2s, box-shadow 0.2s",
          animation: "fadeSlideUp 0.6s 0.7s both",
        }}
        onMouseEnter={e => { e.target.style.transform = "scale(1.06)"; e.target.style.boxShadow = "0 6px 40px rgba(99,102,241,0.7)"; }}
        onMouseLeave={e => { e.target.style.transform = "scale(1)"; e.target.style.boxShadow = "0 4px 30px rgba(99,102,241,0.5)"; }}
      >
        ↺ &nbsp;TRY AGAIN
      </button>
      <div style={{ fontSize: "0.65rem", color: "#334155", letterSpacing: "2px" }}>
        PRESS TAB TO RESTART
      </div>
    </div>
  );
}

// ─── Main App ─────────────────────────────────────────────────
export default function TypingSpeedTester() {
  const [duration, setDuration] = useState(30);
  const [mode, setMode] = useState("words");
  const [text, setText] = useState(() => generateText("words"));
  const [typed, setTyped] = useState("");
  const [started, setStarted] = useState(false);
  const [finished, setFinished] = useState(false);
  const [elapsed, setElapsed] = useState(0);
  const [wpm, setWpm] = useState(0);
  const [rawWpm, setRawWpm] = useState(0);
  const [accuracy, setAccuracy] = useState(100);
  const [errors, setErrors] = useState(0);
  const [combo, setCombo] = useState(0);
  const [maxCombo, setMaxCombo] = useState(0);
  const [wpmHistory, setWpmHistory] = useState([]);
  const [capsWarning, setCapsWarning] = useState(false);
  const [shake, setShake] = useState(false);
  const [lastWrongIndex, setLastWrongIndex] = useState(-1);

  const inputRef = useRef(null);
  const timerRef = useRef(null);
  const wpmIntervalRef = useRef(null);
  const containerRef = useRef(null);
  const startTimeRef = useRef(null);

  // ── Compute stats ──────────────────────────────────────────
  const computeStats = useCallback((typedStr, elapsedSecs) => {
    const minutes = Math.max(elapsedSecs / 60, 1 / 60);
    let correct = 0, err = 0;
    for (let i = 0; i < typedStr.length; i++) {
      if (typedStr[i] === text[i]) correct++; else err++;
    }
    const wpmVal = Math.round((correct / 5) / minutes);
    const rawVal = Math.round((typedStr.length / 5) / minutes);
    const accVal = typedStr.length > 0
      ? Math.round((correct / typedStr.length) * 100)
      : 100;
    return { wpm: wpmVal, rawWpm: rawVal, accuracy: accVal, errors: err };
  }, [text]);

  // ── Start timer ────────────────────────────────────────────
  const startTimer = useCallback(() => {
    if (started) return;
    setStarted(true);
    startTimeRef.current = Date.now();

    timerRef.current = setInterval(() => {
      const e = Math.floor((Date.now() - startTimeRef.current) / 1000);
      setElapsed(e);
      if (e >= duration) {
        clearInterval(timerRef.current);
        clearInterval(wpmIntervalRef.current);
        setFinished(true);
      }
    }, 200);

    wpmIntervalRef.current = setInterval(() => {
      const e = (Date.now() - startTimeRef.current) / 1000;
      setTyped(prev => {
        const stats = computeStats(prev, e);
        setWpm(stats.wpm);
        setRawWpm(stats.rawWpm);
        setAccuracy(stats.accuracy);
        setWpmHistory(h => [...h, stats.wpm]);
        return prev;
      });
    }, 2000);
  }, [started, duration, computeStats]);

  // ── Handle final stats on finish ───────────────────────────
  useEffect(() => {
    if (finished) {
      const e = (Date.now() - startTimeRef.current) / 1000;
      setTyped(prev => {
        const stats = computeStats(prev, e);
        setWpm(stats.wpm);
        setRawWpm(stats.rawWpm);
        setAccuracy(stats.accuracy);
        setErrors(stats.errors);
        return prev;
      });
    }
  }, [finished, computeStats]);

  // ── Reset ──────────────────────────────────────────────────
  const reset = useCallback(() => {
    clearInterval(timerRef.current);
    clearInterval(wpmIntervalRef.current);
    const newText = generateText(mode);
    setText(newText);
    setTyped("");
    setStarted(false);
    setFinished(false);
    setElapsed(0);
    setWpm(0);
    setRawWpm(0);
    setAccuracy(100);
    setErrors(0);
    setCombo(0);
    setMaxCombo(0);
    setWpmHistory([]);
    setLastWrongIndex(-1);
    startTimeRef.current = null;
    setTimeout(() => inputRef.current?.focus(), 50);
  }, [mode]);

  // ── Change mode ────────────────────────────────────────────
  useEffect(() => {
    reset();
  }, [mode, duration]);

  // ── Keyboard shortcuts ─────────────────────────────────────
  useEffect(() => {
    const handler = (e) => {
      if (e.key === "Tab") { e.preventDefault(); reset(); }
      if (e.getModifierState?.("CapsLock")) setCapsWarning(true);
      else setCapsWarning(false);
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [reset]);

  // ── Input handler ──────────────────────────────────────────
  const handleInput = (e) => {
    if (finished) return;
    const val = e.target.value;
    if (!started && val.length > 0) startTimer();

    const newChar = val[val.length - 1];
    const idx = val.length - 1;
    const isCorrect = newChar === text[idx];

    if (isCorrect) {
      setCombo(c => {
        const n = c + 1;
        setMaxCombo(m => Math.max(m, n));
        return n;
      });
    } else {
      setCombo(0);
      setLastWrongIndex(idx);
      setShake(true);
      setTimeout(() => setShake(false), 400);
    }

    setTyped(val);

    // Finished if typed entire text
    if (val.length >= text.length) {
      clearInterval(timerRef.current);
      clearInterval(wpmIntervalRef.current);
      setFinished(true);
    }
  };

  // ── Render chars ───────────────────────────────────────────
  const renderText = () => {
    return text.split("").map((char, i) => {
      let color = COLORS.pending;
      let bg = "transparent";
      let textShadow = "none";

      if (i < typed.length) {
        if (typed[i] === char) {
          color = COLORS.correct;
          textShadow = `0 0 8px ${COLORS.correct}88`;
        } else {
          color = COLORS.wrong;
          bg = "rgba(248,113,113,0.15)";
          textShadow = `0 0 8px ${COLORS.wrong}88`;
        }
      }

      const isCursor = i === typed.length;

      return (
        <span
          key={i}
          style={{
            color,
            background: bg,
            textShadow,
            borderLeft: isCursor ? `2px solid ${COLORS.cursor}` : "none",
            boxShadow: isCursor ? `0 0 12px ${COLORS.cursor}` : "none",
            animation: isCursor ? "blink 1s step-end infinite" : "none",
            borderRadius: "2px",
            transition: "color 0.1s, background 0.1s",
          }}
        >
          {char}
        </span>
      );
    });
  };

  // ── Caps warning ───────────────────────────────────────────
  useEffect(() => {
    const check = (e) => setCapsWarning(e.getModifierState?.("CapsLock") ?? false);
    window.addEventListener("keyup", check);
    return () => window.removeEventListener("keyup", check);
  }, []);

  const progressPct = Math.min((typed.length / text.length) * 100, 100);

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Orbitron:wght@400;700;900&family=JetBrains+Mono:wght@400;500;600&family=Manrope:wght@400;600;700;800&display=swap');

        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

        body {
          background: #060611;
          min-height: 100vh;
          font-family: 'Manrope', sans-serif;
          overflow-x: hidden;
        }

        @keyframes fadeSlideUp {
          from { opacity: 0; transform: translateY(20px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        @keyframes blink {
          0%, 100% { opacity: 1; }
          50%       { opacity: 0; }
        }
        @keyframes pulseGlow {
          0%, 100% { box-shadow: 0 0 20px currentColor; }
          50%       { box-shadow: 0 0 40px currentColor, 0 0 80px currentColor; }
        }
        @keyframes comboFlash {
          0%   { transform: scale(1.4); }
          100% { transform: scale(1); }
        }
        @keyframes shake {
          0%,100% { transform: translateX(0); }
          20%     { transform: translateX(-6px); }
          40%     { transform: translateX(6px); }
          60%     { transform: translateX(-4px); }
          80%     { transform: translateX(4px); }
        }
        @keyframes orbit {
          from { transform: rotate(0deg); }
          to   { transform: rotate(360deg); }
        }
        @keyframes float {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          33%      { transform: translateY(-20px) rotate(5deg); }
          66%      { transform: translateY(10px) rotate(-3deg); }
        }

        .shake { animation: shake 0.4s ease-out; }
        .combo-flash { animation: comboFlash 0.25s ease-out; }

        .mode-btn {
          padding: 8px 16px;
          border-radius: 30px;
          border: 1px solid rgba(255,255,255,0.1);
          background: rgba(255,255,255,0.04);
          color: #64748b;
          cursor: pointer;
          font-family: 'Manrope', sans-serif;
          font-size: 0.75rem;
          font-weight: 700;
          letter-spacing: 1px;
          text-transform: uppercase;
          transition: all 0.2s;
        }
        .mode-btn:hover {
          border-color: rgba(255,255,255,0.25);
          color: #e2e8f0;
          background: rgba(255,255,255,0.08);
        }
        .mode-btn.active {
          background: rgba(99,102,241,0.2);
          border-color: rgba(99,102,241,0.6);
          color: #a5b4fc;
          box-shadow: 0 0 16px rgba(99,102,241,0.3);
        }

        .dur-btn {
          padding: 8px 14px;
          border-radius: 10px;
          border: 1px solid rgba(255,255,255,0.08);
          background: transparent;
          color: #475569;
          cursor: pointer;
          font-family: 'Orbitron', monospace;
          font-size: 0.7rem;
          font-weight: 700;
          transition: all 0.2s;
          flex: 1;
        }
        .dur-btn:hover { color: #94a3b8; border-color: rgba(255,255,255,0.2); }
        .dur-btn.active {
          background: linear-gradient(135deg, #6366f122, #ec489922);
          border-color: rgba(236,72,153,0.5);
          color: #f9a8d4;
          box-shadow: 0 0 12px rgba(236,72,153,0.25);
        }

        .text-display {
          font-family: 'JetBrains Mono', monospace;
          font-size: clamp(0.85rem, 2.2vw, 1.15rem);
          line-height: 2;
          letter-spacing: 0.02em;
          word-break: break-word;
          user-select: none;
          cursor: text;
        }

        .hidden-input {
          position: absolute;
          opacity: 0;
          pointer-events: none;
          width: 1px;
          height: 1px;
        }

        /* Mobile tap to focus */
        .tap-zone {
          cursor: text;
          -webkit-tap-highlight-color: transparent;
        }

        /* Scrollbar */
        ::-webkit-scrollbar { width: 4px; }
        ::-webkit-scrollbar-track { background: transparent; }
        ::-webkit-scrollbar-thumb { background: #1e293b; border-radius: 2px; }
      `}</style>

      {/* ── Background blobs ── */}
      <div style={{ position: "fixed", inset: 0, overflow: "hidden", pointerEvents: "none", zIndex: 0 }}>
        <div style={{
          position: "absolute", top: "-20%", left: "-10%",
          width: "clamp(300px,50vw,600px)", height: "clamp(300px,50vw,600px)",
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(99,102,241,0.15) 0%, transparent 70%)",
          animation: "float 12s ease-in-out infinite",
        }} />
        <div style={{
          position: "absolute", bottom: "-20%", right: "-10%",
          width: "clamp(250px,45vw,550px)", height: "clamp(250px,45vw,550px)",
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(236,72,153,0.12) 0%, transparent 70%)",
          animation: "float 16s 4s ease-in-out infinite",
        }} />
        <div style={{
          position: "absolute", top: "40%", left: "50%",
          width: "clamp(200px,35vw,400px)", height: "clamp(200px,35vw,400px)",
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(251,191,36,0.07) 0%, transparent 70%)",
          animation: "float 20s 8s ease-in-out infinite",
          transform: "translateX(-50%)",
        }} />
        {/* Grid lines */}
        <div style={{
          position: "absolute", inset: 0,
          backgroundImage: `linear-gradient(rgba(99,102,241,0.04) 1px, transparent 1px),
                            linear-gradient(90deg, rgba(99,102,241,0.04) 1px, transparent 1px)`,
          backgroundSize: "clamp(30px,5vw,60px) clamp(30px,5vw,60px)",
        }} />
      </div>

      {/* ── Main layout ── */}
      <div style={{
        position: "relative", zIndex: 1,
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        padding: "clamp(16px, 4vw, 32px) clamp(12px, 4vw, 24px)",
        maxWidth: "920px",
        margin: "0 auto",
      }}>

        {/* ── Header ── */}
        <header style={{
          width: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          marginBottom: "clamp(20px, 4vw, 40px)",
          animation: "fadeSlideUp 0.5s both",
          flexWrap: "wrap",
          gap: "12px",
        }}>
          <div>
            <div style={{
              fontFamily: "'Orbitron',monospace",
              fontSize: "clamp(1.1rem,3vw,1.6rem)",
              fontWeight: 900,
              background: "linear-gradient(135deg,#6366f1,#ec4899,#f59e0b)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              letterSpacing: "-0.5px",
            }}>TypeForge</div>
            <div style={{ fontSize: "0.6rem", color: "#334155", letterSpacing: "3px", marginTop: "2px" }}>
              SPEED TEST ENGINE
            </div>
          </div>

          {/* Live stats top bar */}
          {started && !finished && (
            <div style={{
              display: "flex", gap: "clamp(8px,2vw,20px)", flexWrap: "wrap",
              animation: "fadeSlideUp 0.3s both",
            }}>
              {[
                { label: "WPM", value: wpm, grad: GRADIENTS[0] },
                { label: "ACC", value: `${accuracy}%`, grad: GRADIENTS[2] },
                { label: "ERR", value: errors, grad: `linear-gradient(135deg,#f87171,#fb923c)` },
              ].map(s => (
                <div key={s.label} style={{ textAlign: "center" }}>
                  <div style={{
                    fontFamily: "'Orbitron',monospace",
                    fontSize: "clamp(0.9rem,2.5vw,1.3rem)",
                    fontWeight: 900,
                    background: s.grad,
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                  }}>{s.value}</div>
                  <div style={{ fontSize: "0.5rem", color: "#334155", letterSpacing: "2px" }}>{s.label}</div>
                </div>
              ))}
            </div>
          )}
        </header>

        {/* ── Caps Lock Warning ── */}
        {capsWarning && (
          <div style={{
            width: "100%",
            background: "linear-gradient(135deg,rgba(251,191,36,0.2),rgba(249,115,22,0.2))",
            border: "1px solid rgba(251,191,36,0.4)",
            borderRadius: "12px",
            padding: "10px 18px",
            marginBottom: "16px",
            fontSize: "0.75rem",
            color: "#fde68a",
            letterSpacing: "1px",
            animation: "fadeSlideUp 0.3s both",
            display: "flex", alignItems: "center", gap: "8px",
          }}>
            ⚠️ <strong>CAPS LOCK</strong> is ON
          </div>
        )}

        {/* ── Control bar ── */}
        {!finished && (
          <div style={{
            width: "100%",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: "12px",
            marginBottom: "clamp(16px,3vw,28px)",
            flexWrap: "wrap",
            animation: "fadeSlideUp 0.5s 0.1s both",
          }}>
            {/* Mode */}
            <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
              {["words", "quote"].map(m => (
                <button
                  key={m}
                  className={`mode-btn ${mode === m ? "active" : ""}`}
                  onClick={() => { setMode(m); }}
                >
                  {m === "words" ? "⌨ Words" : "💬 Quote"}
                </button>
              ))}
            </div>

            {/* Duration */}
            <div style={{ display: "flex", gap: "6px" }}>
              {DURATIONS.map(d => (
                <button
                  key={d}
                  className={`dur-btn ${duration === d ? "active" : ""}`}
                  onClick={() => setDuration(d)}
                  disabled={started}
                >
                  {d}s
                </button>
              ))}
            </div>
          </div>
        )}

        {/* ── Main Card ── */}
        <div style={{
          width: "100%",
          background: "rgba(255,255,255,0.03)",
          border: "1px solid rgba(255,255,255,0.08)",
          borderRadius: "24px",
          overflow: "hidden",
          backdropFilter: "blur(20px)",
          animation: "fadeSlideUp 0.6s 0.2s both",
          boxShadow: "0 24px 80px rgba(0,0,0,0.5)",
        }}>
          {/* Progress bar */}
          {!finished && (
            <div style={{
              height: "3px",
              background: "rgba(255,255,255,0.05)",
              position: "relative",
            }}>
              <div style={{
                height: "100%",
                width: `${progressPct}%`,
                background: "linear-gradient(90deg,#6366f1,#ec4899,#f59e0b)",
                transition: "width 0.1s linear",
                boxShadow: "0 0 12px rgba(236,72,153,0.6)",
              }} />
            </div>
          )}

          <div style={{ padding: "clamp(20px,4vw,36px)" }}>
            {finished ? (
              <Results
                wpm={wpm} rawWpm={rawWpm} accuracy={accuracy}
                errors={errors} combo={maxCombo}
                wpmHistory={wpmHistory} onRetry={reset} duration={duration}
              />
            ) : (
              <>
                {/* Timer + Combo row */}
                <div style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  marginBottom: "clamp(16px,3vw,28px)",
                  flexWrap: "wrap",
                  gap: "16px",
                }}>
                  <TimerRing elapsed={elapsed} total={duration} running={started} />

                  <div style={{ display: "flex", gap: "12px", flexWrap: "wrap", flex: 1, justifyContent: "flex-end" }}>
                    {/* Combo */}
                    <div style={{
                      background: combo >= 20
                        ? "linear-gradient(135deg,rgba(139,92,246,0.2),rgba(236,72,153,0.2))"
                        : "rgba(255,255,255,0.04)",
                      border: `1px solid ${combo >= 20 ? "rgba(139,92,246,0.5)" : "rgba(255,255,255,0.06)"}`,
                      borderRadius: "14px",
                      padding: "12px 18px",
                      textAlign: "center",
                      transition: "all 0.3s",
                      boxShadow: combo >= 20 ? "0 0 24px rgba(139,92,246,0.3)" : "none",
                    }}>
                      <div style={{
                        fontFamily: "'Orbitron',monospace",
                        fontSize: "clamp(1.2rem,3vw,1.8rem)",
                        fontWeight: 900,
                        color: combo >= 20 ? "#c084fc" : combo >= 10 ? "#818cf8" : "#475569",
                        animation: combo > 0 ? "comboFlash 0.25s ease-out" : "none",
                        key: combo,
                        textShadow: combo >= 20 ? "0 0 20px #c084fc" : "none",
                      }}>{combo}</div>
                      <div style={{ fontSize: "0.55rem", letterSpacing: "2px", color: "#334155" }}>COMBO</div>
                    </div>

                    {/* Live WPM big */}
                    {started && (
                      <div style={{
                        background: "linear-gradient(135deg,rgba(99,102,241,0.15),rgba(236,72,153,0.15))",
                        border: "1px solid rgba(99,102,241,0.3)",
                        borderRadius: "14px",
                        padding: "12px 20px",
                        textAlign: "center",
                        boxShadow: "0 0 20px rgba(99,102,241,0.2)",
                      }}>
                        <div style={{
                          fontFamily: "'Orbitron',monospace",
                          fontSize: "clamp(1.2rem,3vw,1.8rem)",
                          fontWeight: 900,
                          background: GRADIENTS[0],
                          WebkitBackgroundClip: "text",
                          WebkitTextFillColor: "transparent",
                        }}>{wpm}</div>
                        <div style={{ fontSize: "0.55rem", letterSpacing: "2px", color: "#334155" }}>WPM</div>
                      </div>
                    )}
                  </div>
                </div>

                {/* Text Display */}
                <div
                  className={`text-display tap-zone ${shake ? "shake" : ""}`}
                  onClick={() => inputRef.current?.focus()}
                  style={{
                    background: "rgba(0,0,0,0.3)",
                    border: "1px solid rgba(255,255,255,0.06)",
                    borderRadius: "16px",
                    padding: "clamp(14px,3vw,24px)",
                    minHeight: "clamp(90px,15vw,130px)",
                    marginBottom: "16px",
                    position: "relative",
                  }}
                >
                  {renderText()}
                  {!started && (
                    <div style={{
                      position: "absolute", inset: 0,
                      display: "flex", alignItems: "center", justifyContent: "center",
                      background: "rgba(6,6,17,0.8)",
                      borderRadius: "16px",
                      backdropFilter: "blur(4px)",
                      animation: "fadeSlideUp 0.3s both",
                    }}>
                      <div style={{ textAlign: "center" }}>
                        <div style={{
                          fontSize: "clamp(1.2rem,3vw,1.6rem)",
                          marginBottom: "8px",
                          filter: "grayscale(0.2)",
                        }}>⌨️</div>
                        <div style={{
                          fontSize: "clamp(0.7rem,2vw,0.85rem)",
                          color: "#475569",
                          letterSpacing: "2px",
                          fontFamily: "'Orbitron',monospace",
                        }}>START TYPING</div>
                      </div>
                    </div>
                  )}
                </div>

                {/* Hidden input */}
                <input
                  ref={inputRef}
                  className="hidden-input"
                  value={typed}
                  onChange={handleInput}
                  onKeyDown={e => {
                    if (e.key === "Tab") { e.preventDefault(); reset(); }
                  }}
                  autoComplete="off"
                  autoCorrect="off"
                  autoCapitalize="off"
                  spellCheck="false"
                />

                {/* Keyboard hint */}
                <div style={{
                  display: "flex", justifyContent: "space-between",
                  alignItems: "center", flexWrap: "wrap", gap: "8px",
                }}>
                  <div style={{ fontSize: "0.6rem", color: "#1e293b", letterSpacing: "2px" }}>
                    CLICK TEXT AREA TO FOCUS
                  </div>
                  <div style={{
                    fontSize: "0.6rem", color: "#1e293b", letterSpacing: "1px",
                    display: "flex", gap: "8px", alignItems: "center",
                  }}>
                    <kbd style={{
                      background: "rgba(255,255,255,0.06)",
                      border: "1px solid rgba(255,255,255,0.1)",
                      borderRadius: "5px", padding: "2px 8px",
                      fontSize: "0.6rem", color: "#475569", fontFamily: "monospace",
                    }}>TAB</kbd>
                    <span>to restart</span>
                  </div>
                </div>
              </>
            )}
          </div>
        </div>

        {/* ── Accuracy Bar ── */}
        {started && !finished && (
          <div style={{
            width: "100%",
            marginTop: "16px",
            background: "rgba(255,255,255,0.03)",
            border: "1px solid rgba(255,255,255,0.06)",
            borderRadius: "16px",
            padding: "14px 20px",
            animation: "fadeSlideUp 0.4s both",
          }}>
            <div style={{
              display: "flex", justifyContent: "space-between",
              fontSize: "0.6rem", letterSpacing: "2px", color: "#334155", marginBottom: "8px",
            }}>
              <span>ACCURACY</span>
              <span style={{
                color: accuracy >= 90 ? "#4ade80" : accuracy >= 75 ? "#facc15" : "#f87171",
              }}>{accuracy}%</span>
            </div>
            <div style={{ height: "4px", background: "rgba(255,255,255,0.05)", borderRadius: "2px", overflow: "hidden" }}>
              <div style={{
                height: "100%",
                width: `${accuracy}%`,
                background: accuracy >= 90
                  ? "linear-gradient(90deg,#4ade80,#34d399)"
                  : accuracy >= 75
                  ? "linear-gradient(90deg,#facc15,#fb923c)"
                  : "linear-gradient(90deg,#f87171,#f43f5e)",
                transition: "width 0.3s ease, background 0.5s ease",
                boxShadow: `0 0 8px currentColor`,
              }} />
            </div>
          </div>
        )}

        {/* ── Color Legend ── */}
        {!started && !finished && (
          <div style={{
            display: "flex", gap: "clamp(12px,3vw,24px)", marginTop: "20px",
            flexWrap: "wrap", justifyContent: "center",
            animation: "fadeSlideUp 0.6s 0.4s both",
          }}>
            {[
              { color: "#4ade80", label: "Correct" },
              { color: "#f87171", label: "Error" },
              { color: "#facc15", label: "Cursor" },
              { color: "#94a3b8", label: "Pending" },
            ].map(item => (
              <div key={item.label} style={{
                display: "flex", alignItems: "center", gap: "6px",
                fontSize: "0.65rem", color: "#334155", letterSpacing: "1px",
              }}>
                <div style={{
                  width: "8px", height: "8px", borderRadius: "2px",
                  background: item.color,
                  boxShadow: `0 0 6px ${item.color}`,
                }} />
                {item.label}
              </div>
            ))}
          </div>
        )}

        {/* ── Footer ── */}
        <footer style={{
          marginTop: "auto",
          paddingTop: "clamp(24px,4vw,48px)",
          textAlign: "center",
          fontSize: "0.55rem",
          color: "#1e293b",
          letterSpacing: "2px",
          animation: "fadeSlideUp 0.6s 0.5s both",
        }}>
          TYPEFORGE · SPEED TEST ENGINE · {new Date().getFullYear()}
        </footer>
      </div>
    </>
  );
}