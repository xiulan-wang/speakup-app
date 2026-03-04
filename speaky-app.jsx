import { useState, useEffect, useRef } from "react";

/* ─── DESIGN TOKENS ─────────────────────────────────────── */
const C = {
  bg: "#FFF8F0",
  card: "#FFFFFF",
  coral: "#FF6B6B",
  yellow: "#FFD93D",
  mint: "#6BCB77",
  sky: "#4FC3F7",
  purple: "#B388FF",
  ink: "#2D2D2D",
  muted: "#9E9E9E",
  softBg: "#FFF3E0",
};

/* ─── GLOBAL STYLES ─────────────────────────────────────── */
const G = `
  @import url('https://fonts.googleapis.com/css2?family=Fredoka+One&family=Nunito:wght@400;600;700;800;900&display=swap');
  * { box-sizing: border-box; margin: 0; padding: 0; }
  ::-webkit-scrollbar { display: none; }

  @keyframes float {
    0%,100% { transform: translateY(0px) rotate(0deg); }
    33% { transform: translateY(-8px) rotate(2deg); }
    66% { transform: translateY(-4px) rotate(-1deg); }
  }
  @keyframes wiggle {
    0%,100% { transform: rotate(-3deg); }
    50% { transform: rotate(3deg); }
  }
  @keyframes bounce {
    0%,100% { transform: translateY(0); }
    50% { transform: translateY(-6px); }
  }
  @keyframes pulse-ring {
    0% { transform: scale(1); opacity: 0.8; }
    100% { transform: scale(1.8); opacity: 0; }
  }
  @keyframes wave-bar {
    0%,100% { transform: scaleY(0.3); }
    50% { transform: scaleY(1); }
  }
  @keyframes slide-up {
    from { transform: translateY(30px); opacity: 0; }
    to { transform: translateY(0); opacity: 1; }
  }
  @keyframes pop {
    0% { transform: scale(0.5); opacity: 0; }
    70% { transform: scale(1.15); }
    100% { transform: scale(1); opacity: 1; }
  }
  @keyframes shimmer {
    0% { background-position: -200% center; }
    100% { background-position: 200% center; }
  }
  @keyframes spin-slow {
    from { transform: rotate(0deg); }
    to { transform: rotate(360deg); }
  }
  @keyframes confetti-fall {
    0% { transform: translateY(-20px) rotate(0deg); opacity: 1; }
    100% { transform: translateY(80px) rotate(360deg); opacity: 0; }
  }
  @keyframes star-pop {
    0% { transform: scale(0) rotate(-20deg); }
    60% { transform: scale(1.3) rotate(5deg); }
    100% { transform: scale(1) rotate(0deg); }
  }
  @keyframes bubble-in {
    0% { transform: scale(0) translateY(10px); opacity: 0; }
    70% { transform: scale(1.05) translateY(-2px); }
    100% { transform: scale(1) translateY(0); opacity: 1; }
  }
  @keyframes typewriter {
    from { width: 0; }
    to { width: 100%; }
  }
  .float { animation: float 3s ease-in-out infinite; }
  .wiggle { animation: wiggle 0.5s ease-in-out infinite; }
  .bounce { animation: bounce 1.2s ease-in-out infinite; }
  .slide-up { animation: slide-up 0.4s ease forwards; }
  .pop { animation: pop 0.4s cubic-bezier(0.34,1.56,0.64,1) forwards; }
`;

/* ─── HELPERS ────────────────────────────────────────────── */
function Blob({ color, size, style }) {
  return (
    <div style={{
      width: size, height: size, borderRadius: "60% 40% 70% 30% / 50% 60% 40% 70%",
      background: color, opacity: 0.12, position: "absolute", ...style,
      animation: "float 4s ease-in-out infinite",
    }} />
  );
}

function WaveBars({ active, color, count = 18, height = 40 }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 3, height }}>
      {Array.from({ length: count }).map((_, i) => (
        <div key={i} style={{
          width: 4, height: "100%", borderRadius: 4,
          background: color,
          transformOrigin: "bottom",
          animation: active ? `wave-bar ${0.4 + (i % 5) * 0.1}s ease-in-out infinite` : "none",
          animationDelay: `${i * 0.05}s`,
          transform: active ? undefined : "scaleY(0.15)",
          opacity: active ? 0.9 : 0.25,
          transition: "opacity 0.3s",
        }} />
      ))}
    </div>
  );
}

function StarRating({ score }) {
  const stars = Math.round(score / 20);
  return (
    <div style={{ display: "flex", gap: 4 }}>
      {[1,2,3,4,5].map(i => (
        <span key={i} style={{
          fontSize: 18,
          animation: i <= stars ? `star-pop 0.3s ${i * 0.1}s cubic-bezier(0.34,1.56,0.64,1) both` : "none",
          filter: i <= stars ? "none" : "grayscale(1)",
          opacity: i <= stars ? 1 : 0.3,
        }}>⭐</span>
      ))}
    </div>
  );
}

function ConfettiPiece({ color, left, delay }) {
  const shapes = ["●", "■", "▲", "★"];
  return (
    <div style={{
      position: "absolute", top: 0, left: `${left}%`,
      color, fontSize: 12,
      animation: `confetti-fall 1.5s ${delay}s ease-in forwards`,
      pointerEvents: "none",
    }}>
      {shapes[Math.floor(Math.random() * shapes.length)]}
    </div>
  );
}

/* ─── SCREEN: HOME ─────────────────────────────────────── */
function HomeScreen({ navigate }) {
  const [tick, setTick] = useState(0);
  useEffect(() => { const t = setInterval(() => setTick(x => x + 1), 2000); return () => clearInterval(t); }, []);

  const characters = [
    { emoji: "🦊", name: "Foxy", trait: "活泼", color: C.coral },
    { emoji: "🐳", name: "Wally", trait: "冷静", color: C.sky },
    { emoji: "🐸", name: "Ribbit", trait: "搞笑", color: C.mint },
  ];

  const topics = [
    { emoji: "☕", title: "咖啡厅点单", level: 1, xp: 30, color: "#FFB347" },
    { emoji: "✈️", title: "机场过关", level: 2, xp: 50, color: C.sky },
    { emoji: "💼", title: "职场面试", level: 3, xp: 80, color: C.purple },
    { emoji: "🎬", title: "聊电影", level: 1, xp: 25, color: C.coral },
    { emoji: "🏥", title: "看医生", level: 2, xp: 60, color: C.mint },
  ];

  return (
    <div style={{ height: "100%", overflowY: "auto", background: C.bg, fontFamily: "'Nunito', sans-serif" }}>
      {/* Header */}
      <div style={{ background: "linear-gradient(135deg, #FF6B6B 0%, #FFD93D 100%)", padding: "48px 20px 24px", position: "relative", overflow: "hidden" }}>
        <Blob color={C.yellow} size={120} style={{ top: -30, right: -30 }} />
        <Blob color="#fff" size={80} style={{ bottom: -20, left: 10 }} />

        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", position: "relative" }}>
          <div>
            <div style={{ fontSize: 13, color: "rgba(255,255,255,0.8)", fontWeight: 700, letterSpacing: 1 }}>GOOD MORNING! 🌞</div>
            <div style={{ fontSize: 26, fontWeight: 900, color: "#fff", fontFamily: "'Fredoka One', cursive", marginTop: 2 }}>
              今天也要开口说！
            </div>
          </div>
          <div onClick={() => navigate("profile")} style={{ width: 46, height: 46, borderRadius: "50%", background: "rgba(255,255,255,0.3)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 22, cursor: "pointer", backdropFilter: "blur(8px)" }}>
            🦊
          </div>
        </div>

        {/* Streak Pill */}
        <div style={{ marginTop: 16, display: "inline-flex", alignItems: "center", gap: 8, background: "rgba(255,255,255,0.25)", backdropFilter: "blur(8px)", borderRadius: 30, padding: "8px 16px" }}>
          <span style={{ fontSize: 20, animation: "wiggle 0.5s ease-in-out infinite" }}>🔥</span>
          <span style={{ fontSize: 14, fontWeight: 800, color: "#fff" }}>12天连续练习！太厉害了！</span>
        </div>
      </div>

      {/* Daily Challenge */}
      <div style={{ padding: "16px 16px 0" }}>
        <div onClick={() => navigate("scene")} style={{
          background: "linear-gradient(135deg, #B388FF, #7C4DFF)",
          borderRadius: 20, padding: "16px 18px",
          display: "flex", alignItems: "center", gap: 14,
          boxShadow: "0 8px 24px rgba(179,136,255,0.35)",
          cursor: "pointer", position: "relative", overflow: "hidden",
        }}>
          <Blob color="#fff" size={100} style={{ top: -40, right: -20, opacity: 0.08 }} />
          <div style={{ width: 52, height: 52, borderRadius: 16, background: "rgba(255,255,255,0.2)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 28, flexShrink: 0, animation: "float 2.5s ease-in-out infinite" }}>⚡</div>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 11, color: "rgba(255,255,255,0.7)", fontWeight: 700, letterSpacing: 1 }}>每日挑战</div>
            <div style={{ fontSize: 16, fontWeight: 800, color: "#fff", marginTop: 2 }}>机场问路 3分钟速通</div>
            <div style={{ fontSize: 12, color: "rgba(255,255,255,0.7)", marginTop: 4 }}>🏆 完成得 3× XP 加成</div>
          </div>
          <div style={{ fontSize: 22, animation: "bounce 1s ease-in-out infinite" }}>→</div>
        </div>
      </div>

      {/* Choose Your Partner */}
      <div style={{ padding: "20px 16px 0" }}>
        <div style={{ fontSize: 16, fontWeight: 800, color: C.ink, marginBottom: 12 }}>
          选你的AI小伙伴 🤝
        </div>
        <div style={{ display: "flex", gap: 10 }}>
          {characters.map((c, i) => (
            <div key={c.name} style={{
              flex: 1, background: C.card, borderRadius: 18,
              padding: "14px 10px", textAlign: "center",
              boxShadow: "0 4px 16px rgba(0,0,0,0.07)",
              border: i === 0 ? `2px solid ${c.color}` : "2px solid transparent",
              cursor: "pointer", transition: "transform 0.2s",
            }}
              onClick={() => {}}
              onMouseEnter={e => e.currentTarget.style.transform = "scale(1.03)"}
              onMouseLeave={e => e.currentTarget.style.transform = "scale(1)"}
            >
              <div style={{ fontSize: 36, animation: `float ${2.5 + i * 0.5}s ease-in-out infinite` }}>{c.emoji}</div>
              <div style={{ fontSize: 14, fontWeight: 800, color: C.ink, marginTop: 6 }}>{c.name}</div>
              <div style={{ fontSize: 11, color: c.color, fontWeight: 700, marginTop: 2 }}>{c.trait}</div>
              {i === 0 && <div style={{ marginTop: 6, background: c.color, borderRadius: 20, fontSize: 10, color: "#fff", padding: "2px 8px", fontWeight: 700 }}>已选择</div>}
            </div>
          ))}
        </div>
      </div>

      {/* Topics */}
      <div style={{ padding: "20px 16px 80px" }}>
        <div style={{ fontSize: 16, fontWeight: 800, color: C.ink, marginBottom: 12 }}>
          选个场景开练 🎭
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          {topics.map((t, i) => (
            <div key={t.title} onClick={() => navigate("scene")} style={{
              background: C.card, borderRadius: 18,
              padding: "14px 16px",
              display: "flex", alignItems: "center", gap: 14,
              boxShadow: "0 4px 16px rgba(0,0,0,0.06)",
              cursor: "pointer",
              animation: `slide-up 0.4s ${i * 0.08}s both`,
              transition: "transform 0.2s, box-shadow 0.2s",
            }}
              onMouseEnter={e => { e.currentTarget.style.transform = "translateX(4px)"; e.currentTarget.style.boxShadow = "0 8px 24px rgba(0,0,0,0.1)"; }}
              onMouseLeave={e => { e.currentTarget.style.transform = "translateX(0)"; e.currentTarget.style.boxShadow = "0 4px 16px rgba(0,0,0,0.06)"; }}
            >
              <div style={{ width: 48, height: 48, borderRadius: 14, background: t.color + "22", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 26, flexShrink: 0 }}>
                {t.emoji}
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 15, fontWeight: 800, color: C.ink }}>{t.title}</div>
                <div style={{ display: "flex", gap: 8, marginTop: 4, alignItems: "center" }}>
                  <span style={{ fontSize: 11, color: t.color, fontWeight: 700, background: t.color + "18", padding: "2px 8px", borderRadius: 20 }}>Lv.{t.level}</span>
                  <span style={{ fontSize: 11, color: C.muted }}>+{t.xp} XP</span>
                </div>
              </div>
              <div style={{ width: 32, height: 32, borderRadius: "50%", background: t.color + "18", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 14, color: t.color, fontWeight: 900 }}>→</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ─── SCREEN: SCENE ─────────────────────────────────────── */
function SceneScreen({ navigate }) {
  const [ready, setReady] = useState(false);
  return (
    <div style={{ height: "100%", overflowY: "auto", background: C.bg, fontFamily: "'Nunito', sans-serif" }}>
      <div style={{ background: "linear-gradient(135deg, #4FC3F7, #0288D1)", padding: "48px 20px 32px", textAlign: "center", position: "relative", overflow: "hidden" }}>
        <Blob color="#fff" size={150} style={{ top: -50, right: -40 }} />
        <div style={{ fontSize: 72, animation: "float 3s ease-in-out infinite", display: "block", marginBottom: 12 }}>✈️</div>
        <div style={{ fontSize: 22, fontWeight: 900, color: "#fff", fontFamily: "'Fredoka One', cursive" }}>机场问路</div>
        <div style={{ fontSize: 13, color: "rgba(255,255,255,0.8)", marginTop: 6 }}>Airport Directions</div>
      </div>

      <div style={{ padding: "20px 16px 100px" }}>
        {/* Scene Card */}
        <div style={{ background: C.card, borderRadius: 20, padding: 18, marginBottom: 14, boxShadow: "0 4px 16px rgba(0,0,0,0.06)", animation: "slide-up 0.4s both" }}>
          <div style={{ fontSize: 13, fontWeight: 700, color: C.sky, letterSpacing: 1, marginBottom: 10 }}>🎬 故事背景</div>
          <div style={{ display: "flex", gap: 12 }}>
            <div style={{ fontSize: 40, animation: "wiggle 1s ease-in-out infinite" }}>🦊</div>
            <div style={{ fontSize: 13, color: "#555", lineHeight: 1.7 }}>
              你在伦敦希思罗机场迷路了！Foxy 扮演机场工作人员，帮你找到登机口。用英语问路，越流利越好！
            </div>
          </div>
        </div>

        {/* Vocab Warmup */}
        <div style={{ background: C.card, borderRadius: 20, padding: 18, marginBottom: 14, boxShadow: "0 4px 16px rgba(0,0,0,0.06)", animation: "slide-up 0.4s 0.1s both" }}>
          <div style={{ fontSize: 13, fontWeight: 700, color: "#FFB347", letterSpacing: 1, marginBottom: 12 }}>🔥 热身词汇</div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
            {["gate", "terminal", "departure", "boarding pass", "check-in", "security"].map((w, i) => (
              <span key={w} style={{
                background: `hsl(${i * 40 + 20},80%,94%)`, color: `hsl(${i * 40 + 20},60%,40%)`,
                fontSize: 13, fontWeight: 700, padding: "6px 14px", borderRadius: 20,
                animation: `pop 0.3s ${i * 0.05}s both`,
              }}>{w}</span>
            ))}
          </div>
        </div>

        {/* AI Partner */}
        <div style={{ background: "linear-gradient(135deg, #FFF3E0, #FFE0B2)", borderRadius: 20, padding: 18, marginBottom: 20, border: "2px dashed #FFB347", animation: "slide-up 0.4s 0.15s both" }}>
          <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
            <div style={{ fontSize: 44, animation: "float 2s ease-in-out infinite" }}>🦊</div>
            <div>
              <div style={{ fontSize: 15, fontWeight: 800, color: C.ink }}>Foxy 已就位！</div>
              <div style={{ fontSize: 12, color: "#888", marginTop: 4 }}>Native English · 活泼风趣 · 会给你鼓励</div>
              <div style={{ display: "flex", gap: 6, marginTop: 8 }}>
                {["耐心", "趣味", "纠错"].map(tag => (
                  <span key={tag} style={{ background: "#FFB34722", color: "#E65100", fontSize: 11, fontWeight: 700, padding: "2px 8px", borderRadius: 20 }}>{tag}</span>
                ))}
              </div>
            </div>
          </div>
        </div>

        <button onClick={() => navigate("speaking")} style={{
          width: "100%", padding: 18, borderRadius: 20, border: "none",
          background: "linear-gradient(135deg, #FF6B6B, #FFD93D)",
          color: "#fff", fontSize: 17, fontWeight: 900, cursor: "pointer",
          fontFamily: "'Fredoka One', cursive", letterSpacing: 1,
          boxShadow: "0 8px 24px rgba(255,107,107,0.4)",
          transition: "transform 0.15s, box-shadow 0.15s",
        }}
          onMouseEnter={e => { e.currentTarget.style.transform = "scale(1.02)"; }}
          onMouseLeave={e => { e.currentTarget.style.transform = "scale(1)"; }}
        >
          🎤 开始对话！Let's Go!
        </button>
      </div>
    </div>
  );
}

/* ─── SCREEN: SPEAKING ──────────────────────────────────── */
const dialogue = [
  { role: "ai", text: "Hey there! You look a bit lost — can I help you find something? 😊", time: "0:02" },
  { role: "user", text: "Yes please! I'm looking for Gate B24. I think I'm in the wrong terminal.", time: "0:09", score: 90 },
  { role: "ai", text: "No worries! Gate B24 is in Terminal 2. Take the shuttle from here — it's just a 5-minute ride! 🚌", time: "0:14" },
  { role: "user", text: "Oh thank you so much! Where can I catch the shuttle?", time: "0:22", score: 95 },
];

function SpeakingScreen({ navigate }) {
  const [recording, setRecording] = useState(false);
  const [aiTalking, setAiTalking] = useState(false);
  const [shown, setShown] = useState(2);
  const [hint, setHint] = useState(false);
  const endRef = useRef(null);

  useEffect(() => { endRef.current?.scrollIntoView({ behavior: "smooth" }); }, [shown, recording]);

  const handleMic = () => {
    if (recording) {
      setRecording(false);
      setAiTalking(true);
      setTimeout(() => {
        setAiTalking(false);
        setShown(s => Math.min(s + 2, dialogue.length));
      }, 2200);
    } else {
      setRecording(true);
    }
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", height: "100%", background: C.bg, fontFamily: "'Nunito', sans-serif" }}>
      {/* TopBar */}
      <div style={{ background: C.card, padding: "48px 16px 12px", borderBottom: "2px solid #F5F5F5", flexShrink: 0 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <div style={{ position: "relative" }}>
            <div style={{ width: 40, height: 40, borderRadius: "50%", background: "linear-gradient(135deg, #FFB347, #FF6B6B)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 20 }}>🦊</div>
            {aiTalking && <div style={{ position: "absolute", inset: -3, borderRadius: "50%", border: "2px solid #FF6B6B", animation: "pulse-ring 1s ease-out infinite" }} />}
          </div>
          <div>
            <div style={{ fontSize: 14, fontWeight: 800, color: C.ink }}>Foxy · 机场向导</div>
            <div style={{ fontSize: 11, color: aiTalking ? C.coral : C.mint, fontWeight: 700 }}>
              {aiTalking ? "🗣️ 说话中..." : "👂 在听..."}
            </div>
          </div>
          {aiTalking && (
            <div style={{ marginLeft: 8 }}>
              <WaveBars active={true} color={C.coral} count={12} height={28} />
            </div>
          )}
          <button onClick={() => navigate("result")} style={{ marginLeft: "auto", background: "#FFF0F0", border: "none", color: C.coral, fontSize: 12, fontWeight: 700, padding: "6px 14px", borderRadius: 20, cursor: "pointer" }}>结束</button>
        </div>
      </div>

      {/* Messages */}
      <div style={{ flex: 1, overflowY: "auto", padding: "16px", display: "flex", flexDirection: "column", gap: 12 }}>
        {dialogue.slice(0, shown).map((msg, i) => (
          <div key={i} style={{
            display: "flex", flexDirection: msg.role === "user" ? "row-reverse" : "row",
            gap: 8, alignItems: "flex-end",
            animation: "bubble-in 0.4s cubic-bezier(0.34,1.56,0.64,1) both",
          }}>
            {msg.role === "ai" && (
              <div style={{ width: 32, height: 32, borderRadius: "50%", background: "linear-gradient(135deg, #FFB347, #FF6B6B)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 16, flexShrink: 0 }}>🦊</div>
            )}
            <div style={{ maxWidth: "72%" }}>
              <div style={{
                background: msg.role === "ai" ? C.card : "linear-gradient(135deg, #FF6B6B, #FFD93D)",
                borderRadius: msg.role === "ai" ? "18px 18px 18px 4px" : "18px 18px 4px 18px",
                padding: "10px 14px",
                fontSize: 13, color: msg.role === "ai" ? C.ink : "#fff",
                lineHeight: 1.6, fontWeight: 600,
                boxShadow: msg.role === "ai" ? "0 2px 12px rgba(0,0,0,0.07)" : "0 4px 16px rgba(255,107,107,0.3)",
              }}>
                {msg.text}
              </div>
              <div style={{ display: "flex", gap: 8, marginTop: 4, justifyContent: msg.role === "user" ? "flex-end" : "flex-start", alignItems: "center" }}>
                <span style={{ fontSize: 10, color: C.muted }}>{msg.time}</span>
                {msg.score && (
                  <span style={{
                    fontSize: 11, fontWeight: 800,
                    color: msg.score >= 90 ? C.mint : C.yellow,
                    background: (msg.score >= 90 ? C.mint : C.yellow) + "22",
                    padding: "2px 8px", borderRadius: 20,
                    animation: "pop 0.4s both",
                  }}>
                    {msg.score >= 90 ? "🌟" : "👍"} {msg.score}分
                  </span>
                )}
              </div>
            </div>
          </div>
        ))}

        {recording && (
          <div style={{ display: "flex", flexDirection: "row-reverse", gap: 8 }}>
            <div style={{ maxWidth: "72%", background: "linear-gradient(135deg, rgba(255,107,107,0.1), rgba(255,217,61,0.1))", border: "2px dashed #FF6B6B", borderRadius: "18px 18px 4px 18px", padding: "12px 16px" }}>
              <WaveBars active={true} color={C.coral} count={14} height={32} />
              <div style={{ fontSize: 11, color: C.coral, fontWeight: 700, marginTop: 6, textAlign: "center" }}>🎙️ 录音中...</div>
            </div>
          </div>
        )}
        <div ref={endRef} />
      </div>

      {/* Hint */}
      {hint && (
        <div style={{ margin: "0 16px 8px", background: "#FFF8E1", border: "2px solid #FFD93D", borderRadius: 16, padding: "12px 14px", animation: "slide-up 0.3s both" }}>
          <div style={{ fontSize: 12, fontWeight: 700, color: "#F57F17", marginBottom: 6 }}>💡 句型提示</div>
          <div style={{ fontSize: 12, color: "#795548", lineHeight: 1.6 }}>
            "Excuse me, could you tell me where Gate ___ is?"<br />
            "How do I get to Terminal ___?"
          </div>
        </div>
      )}

      {/* Input */}
      <div style={{ background: C.card, padding: "12px 16px 28px", borderTop: "2px solid #F5F5F5", flexShrink: 0 }}>
        <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
          <button onClick={() => setHint(h => !h)} style={{
            width: 44, height: 44, borderRadius: "50%",
            background: hint ? "#FFF8E1" : "#F5F5F5", border: hint ? "2px solid #FFD93D" : "2px solid transparent",
            fontSize: 20, cursor: "pointer",
          }}>💡</button>

          <button onClick={handleMic} style={{
            flex: 1, height: 54, borderRadius: 27, border: "none", cursor: "pointer",
            background: recording
              ? "linear-gradient(135deg, #FF5252, #FF1744)"
              : "linear-gradient(135deg, #FF6B6B, #FFD93D)",
            display: "flex", alignItems: "center", justifyContent: "center", gap: 10,
            boxShadow: recording
              ? "0 0 0 6px rgba(255,82,82,0.2), 0 8px 24px rgba(255,82,82,0.4)"
              : "0 8px 24px rgba(255,107,107,0.35)",
            transition: "all 0.3s cubic-bezier(0.34,1.56,0.64,1)",
            transform: recording ? "scale(0.96)" : "scale(1)",
          }}>
            <span style={{ fontSize: 22 }}>{recording ? "⏹" : "🎤"}</span>
            <span style={{ fontSize: 15, fontWeight: 900, color: "#fff", fontFamily: "'Fredoka One', cursive" }}>
              {recording ? "停止！" : "开口说！"}
            </span>
          </button>

          <button style={{ width: 44, height: 44, borderRadius: "50%", background: "#F5F5F5", border: "none", fontSize: 20, cursor: "pointer" }}>⌨️</button>
        </div>
      </div>
    </div>
  );
}

/* ─── SCREEN: RESULT ────────────────────────────────────── */
function ResultScreen({ navigate }) {
  const [animating, setAnimating] = useState(true);
  useEffect(() => { setTimeout(() => setAnimating(false), 800); }, []);

  const confettiColors = [C.coral, C.yellow, C.mint, C.sky, C.purple];
  const skills = [
    { name: "发音", score: 88, color: C.coral },
    { name: "流利度", score: 92, color: C.sky },
    { name: "词汇", score: 76, color: C.purple },
    { name: "语法", score: 83, color: C.mint },
  ];

  return (
    <div style={{ height: "100%", overflowY: "auto", background: C.bg, fontFamily: "'Nunito', sans-serif" }}>
      {/* Hero */}
      <div style={{ background: "linear-gradient(135deg, #6BCB77, #4FC3F7)", padding: "52px 20px 32px", textAlign: "center", position: "relative", overflow: "hidden" }}>
        {/* Confetti */}
        {Array.from({ length: 16 }).map((_, i) => (
          <ConfettiPiece key={i} color={confettiColors[i % 5]} left={i * 6.5 + 2} delay={i * 0.1} />
        ))}
        <Blob color="#fff" size={160} style={{ top: -60, right: -40 }} />

        <div style={{ fontSize: 72, animation: "float 2s ease-in-out infinite", marginBottom: 8 }}>🏆</div>
        <div style={{ fontSize: 26, fontWeight: 900, color: "#fff", fontFamily: "'Fredoka One', cursive" }}>太棒了！</div>
        <div style={{ fontSize: 14, color: "rgba(255,255,255,0.85)", marginTop: 4 }}>你完成了「机场问路」练习</div>

        {/* Big Score */}
        <div style={{ margin: "20px auto", width: 100, height: 100, borderRadius: "50%", background: "rgba(255,255,255,0.25)", backdropFilter: "blur(8px)", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", animation: "pop 0.6s 0.3s both" }}>
          <div style={{ fontSize: 36, fontWeight: 900, color: "#fff", fontFamily: "'Fredoka One', cursive", lineHeight: 1 }}>87</div>
          <div style={{ fontSize: 11, color: "rgba(255,255,255,0.8)", fontWeight: 700 }}>综合分</div>
        </div>

        <StarRating score={87} />

        <div style={{ display: "flex", gap: 10, justifyContent: "center", marginTop: 14, flexWrap: "wrap" }}>
          <div style={{ background: "rgba(255,255,255,0.25)", borderRadius: 20, padding: "6px 14px", fontSize: 12, color: "#fff", fontWeight: 700 }}>🔥 超越78%学习者</div>
          <div style={{ background: "rgba(255,255,255,0.25)", borderRadius: 20, padding: "6px 14px", fontSize: 12, color: "#fff", fontWeight: 700 }}>+60 XP ✨</div>
        </div>
      </div>

      <div style={{ padding: "16px 16px 100px" }}>
        {/* Skill Bars */}
        <div style={{ background: C.card, borderRadius: 20, padding: 18, marginBottom: 14, boxShadow: "0 4px 16px rgba(0,0,0,0.06)" }}>
          <div style={{ fontSize: 14, fontWeight: 800, color: C.ink, marginBottom: 14 }}>📊 技能表现</div>
          {skills.map((s, i) => (
            <div key={s.name} style={{ marginBottom: 12 }}>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}>
                <span style={{ fontSize: 13, fontWeight: 700, color: C.ink }}>{s.name}</span>
                <span style={{ fontSize: 13, fontWeight: 800, color: s.color }}>{s.score}分</span>
              </div>
              <div style={{ height: 10, background: "#F5F5F5", borderRadius: 10, overflow: "hidden" }}>
                <div style={{
                  height: "100%", background: `linear-gradient(90deg, ${s.color}88, ${s.color})`,
                  borderRadius: 10,
                  width: animating ? "0%" : `${s.score}%`,
                  transition: `width 1s ${i * 0.15}s cubic-bezier(0.34,1.56,0.64,1)`,
                }} />
              </div>
            </div>
          ))}
        </div>

        {/* AI Feedback */}
        <div style={{ background: C.card, borderRadius: 20, padding: 18, marginBottom: 14, boxShadow: "0 4px 16px rgba(0,0,0,0.06)" }}>
          <div style={{ display: "flex", gap: 10, alignItems: "center", marginBottom: 14 }}>
            <div style={{ fontSize: 32, animation: "wiggle 1s ease-in-out infinite" }}>🦊</div>
            <div style={{ fontSize: 14, fontWeight: 800, color: C.ink }}>Foxy 的点评</div>
          </div>
          {[
            { icon: "🌟", text: "你的 'Could you tell me where...' 用得超级地道！语调自然，发音清晰！", type: "good" },
            { icon: "💪", text: "试试加上 'I'm afraid I might miss my flight' 表达紧迫感，更真实！", type: "tip" },
            { icon: "🎯", text: "单词 'terminal' 的重音在第一个音节：TER-mi-nal，记住了吗？", type: "fix" },
          ].map((item, i) => (
            <div key={i} style={{
              display: "flex", gap: 10, padding: "10px 12px", borderRadius: 14, marginBottom: 8,
              background: item.type === "good" ? "#F1FFF4" : item.type === "tip" ? "#FFF8E1" : "#FFF0F0",
              border: `1px solid ${item.type === "good" ? "#6BCB77" : item.type === "tip" ? "#FFD93D" : "#FF6B6B"}33`,
              animation: `slide-up 0.4s ${0.5 + i * 0.1}s both`,
            }}>
              <span style={{ fontSize: 18, flexShrink: 0 }}>{item.icon}</span>
              <span style={{ fontSize: 12, color: "#555", lineHeight: 1.6, fontWeight: 600 }}>{item.text}</span>
            </div>
          ))}
        </div>

        {/* Actions */}
        <div style={{ display: "flex", gap: 10 }}>
          <button onClick={() => navigate("scene")} style={{
            flex: 1, padding: 16, borderRadius: 18, border: "2px solid #F5F5F5",
            background: C.card, color: C.ink, fontSize: 14, fontWeight: 800, cursor: "pointer",
          }}>
            🔄 再来一次
          </button>
          <button onClick={() => navigate("home")} style={{
            flex: 1, padding: 16, borderRadius: 18, border: "none",
            background: "linear-gradient(135deg, #FF6B6B, #FFD93D)",
            color: "#fff", fontSize: 14, fontWeight: 900, cursor: "pointer",
            fontFamily: "'Fredoka One', cursive",
            boxShadow: "0 6px 20px rgba(255,107,107,0.35)",
          }}>
            下一个 🎉
          </button>
        </div>
      </div>
    </div>
  );
}

/* ─── SCREEN: PROFILE ───────────────────────────────────── */
function ProfileScreen({ navigate }) {
  const badges = [
    { icon: "🎯", name: "神枪手", earned: true },
    { icon: "🔥", name: "7天连续", earned: true },
    { icon: "🌟", name: "满分王", earned: true },
    { icon: "🗣️", name: "话痨", earned: false },
    { icon: "📚", name: "词汇王", earned: false },
    { icon: "🏆", name: "月冠军", earned: false },
  ];

  return (
    <div style={{ height: "100%", overflowY: "auto", background: C.bg, fontFamily: "'Nunito', sans-serif" }}>
      <div style={{ background: "linear-gradient(135deg, #B388FF, #7C4DFF)", padding: "52px 20px 32px", textAlign: "center", position: "relative", overflow: "hidden" }}>
        <Blob color="#fff" size={140} style={{ top: -50, right: -30 }} />
        <div style={{ width: 80, height: 80, borderRadius: "50%", background: "rgba(255,255,255,0.2)", margin: "0 auto 12px", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 44, animation: "float 3s ease-in-out infinite", backdropFilter: "blur(8px)" }}>🧑‍💻</div>
        <div style={{ fontSize: 22, fontWeight: 900, color: "#fff", fontFamily: "'Fredoka One', cursive" }}>Alex Chen</div>
        <div style={{ fontSize: 13, color: "rgba(255,255,255,0.8)", marginTop: 4 }}>中级学习者 · 加入47天</div>
        <div style={{ display: "flex", gap: 10, justifyContent: "center", marginTop: 14 }}>
          <div style={{ background: "rgba(255,255,255,0.2)", borderRadius: 16, padding: "8px 16px", textAlign: "center" }}>
            <div style={{ fontSize: 20, fontWeight: 900, color: "#fff", fontFamily: "'Fredoka One', cursive" }}>1,240</div>
            <div style={{ fontSize: 11, color: "rgba(255,255,255,0.7)" }}>总XP</div>
          </div>
          <div style={{ background: "rgba(255,255,255,0.2)", borderRadius: 16, padding: "8px 16px", textAlign: "center" }}>
            <div style={{ fontSize: 20, fontWeight: 900, color: "#fff", fontFamily: "'Fredoka One', cursive" }}>🔥12</div>
            <div style={{ fontSize: 11, color: "rgba(255,255,255,0.7)" }}>连续天</div>
          </div>
          <div style={{ background: "rgba(255,255,255,0.2)", borderRadius: 16, padding: "8px 16px", textAlign: "center" }}>
            <div style={{ fontSize: 20, fontWeight: 900, color: "#fff", fontFamily: "'Fredoka One', cursive" }}>87</div>
            <div style={{ fontSize: 11, color: "rgba(255,255,255,0.7)" }}>均分</div>
          </div>
        </div>
      </div>

      <div style={{ padding: "16px 16px 100px" }}>
        <div style={{ background: C.card, borderRadius: 20, padding: 18, marginBottom: 14, boxShadow: "0 4px 16px rgba(0,0,0,0.06)" }}>
          <div style={{ fontSize: 14, fontWeight: 800, color: C.ink, marginBottom: 14 }}>🏅 成就徽章</div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 10 }}>
            {badges.map((b, i) => (
              <div key={b.name} style={{
                background: b.earned ? "#FFFDE7" : "#F9F9F9",
                border: `2px solid ${b.earned ? C.yellow : "#EEEEEE"}`,
                borderRadius: 16, padding: "14px 8px", textAlign: "center",
                opacity: b.earned ? 1 : 0.45,
                animation: b.earned ? `pop 0.4s ${i * 0.1}s both` : "none",
              }}>
                <div style={{ fontSize: 28, marginBottom: 4 }}>{b.icon}</div>
                <div style={{ fontSize: 11, fontWeight: 800, color: b.earned ? "#795548" : C.muted }}>{b.name}</div>
              </div>
            ))}
          </div>
        </div>

        <div style={{ background: C.card, borderRadius: 20, overflow: "hidden", boxShadow: "0 4px 16px rgba(0,0,0,0.06)" }}>
          {[
            { icon: "🎯", label: "学习目标", value: "每天15分钟" },
            { icon: "🔔", label: "打卡提醒", value: "20:00" },
            { icon: "🎙️", label: "口音偏好", value: "英式英语" },
            { icon: "🤝", label: "AI伙伴", value: "Foxy 🦊" },
          ].map((item, i) => (
            <div key={item.label} style={{
              display: "flex", alignItems: "center", padding: "14px 18px",
              borderBottom: i < 3 ? "1px solid #F5F5F5" : "none", cursor: "pointer",
            }}>
              <span style={{ fontSize: 20, marginRight: 12 }}>{item.icon}</span>
              <span style={{ fontSize: 14, fontWeight: 700, color: C.ink, flex: 1 }}>{item.label}</span>
              <span style={{ fontSize: 13, color: C.muted, fontWeight: 600, marginRight: 6 }}>{item.value}</span>
              <span style={{ fontSize: 14, color: "#CCC" }}>›</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ─── NAV ───────────────────────────────────────────────── */
function NavBar({ current, navigate }) {
  const tabs = [
    { key: "home", icon: "🏠", label: "首页" },
    { key: "scene", icon: "📚", label: "课程" },
    { key: "speaking", icon: "🎤", label: "开口说" },
    { key: "result", icon: "📊", label: "报告" },
    { key: "profile", icon: "🌟", label: "我的" },
  ];
  return (
    <div style={{
      position: "absolute", bottom: 0, left: 0, right: 0,
      background: "rgba(255,255,255,0.96)", backdropFilter: "blur(12px)",
      borderTop: "1px solid rgba(0,0,0,0.06)",
      display: "flex", padding: "8px 0 20px",
    }}>
      {tabs.map(t => {
        const active = current === t.key;
        return (
          <button key={t.key} onClick={() => navigate(t.key)} style={{
            flex: 1, background: "none", border: "none", cursor: "pointer",
            display: "flex", flexDirection: "column", alignItems: "center", gap: 2, padding: "4px 0",
          }}>
            <div style={{
              width: active ? 44 : 36, height: active ? 44 : 36,
              borderRadius: active ? 14 : "50%",
              background: active ? "linear-gradient(135deg, #FF6B6B, #FFD93D)" : "transparent",
              display: "flex", alignItems: "center", justifyContent: "center",
              fontSize: active ? 22 : 20,
              transition: "all 0.3s cubic-bezier(0.34,1.56,0.64,1)",
              boxShadow: active ? "0 4px 16px rgba(255,107,107,0.35)" : "none",
              animation: active ? "pop 0.3s both" : "none",
            }}>
              {t.icon}
            </div>
            <span style={{
              fontSize: 10, fontWeight: 800,
              color: active ? C.coral : C.muted,
              transition: "color 0.2s",
            }}>{t.label}</span>
          </button>
        );
      })}
    </div>
  );
}

/* ─── APP ───────────────────────────────────────────────── */
export default function App() {
  const [screen, setScreen] = useState("home");
  const map = {
    home: <HomeScreen navigate={setScreen} />,
    scene: <SceneScreen navigate={setScreen} />,
    speaking: <SpeakingScreen navigate={setScreen} />,
    result: <ResultScreen navigate={setScreen} />,
    profile: <ProfileScreen navigate={setScreen} />,
  };
  return (
    <>
      <style>{G}</style>
      <div style={{
        width: "100vw", height: "100vh",
        background: "radial-gradient(ellipse at 30% 20%, #FFE0B2 0%, #FFF8F0 60%, #E1F5FE 100%)",
        display: "flex", alignItems: "center", justifyContent: "center",
      }}>
        <div style={{
          width: 390, height: 844, borderRadius: 44,
          background: C.bg, overflow: "hidden", position: "relative",
          boxShadow: "0 0 0 10px #fff, 0 40px 80px rgba(0,0,0,0.2), 0 0 0 11px #E0E0E0",
        }}>
          <div style={{ position: "absolute", inset: 0, overflowY: "auto" }}>
            {map[screen]}
          </div>
          <NavBar current={screen} navigate={setScreen} />
          {/* Notch */}
          <div style={{ position: "absolute", top: 0, left: "50%", transform: "translateX(-50%)", width: 120, height: 34, background: C.bg, borderRadius: "0 0 20px 20px", zIndex: 100 }} />
        </div>
      </div>
    </>
  );
}
