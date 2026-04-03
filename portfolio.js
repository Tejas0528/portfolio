import { useState, useEffect, useRef, useCallback } from "react";

// ─── CONSTANTS ────────────────────────────────────────────────────────────────
const TITLES = [
  "Aspiring AI Developer",
  "Software Enthusiast",
  "IoT Innovator",
  "Problem Solver",
  "Tech Explorer",
];

const SKILLS_TECH = [
  { name: "Python", level: 62, color: "#3b82f6" },
  { name: "C Programming", level: 70, color: "#8b5cf6" },
  { name: "SQL", level: 58, color: "#06b6d4" },
  { name: "Basic AI Development", level: 54, color: "#a78bfa" },
  { name: "IoT Concepts", level: 50, color: "#22d3ee" },
];

const SOFT_SKILLS = [
  { name: "Team Leadership", icon: "👑" },
  { name: "Analytical Thinking", icon: "📊" },
  { name: "Problem Solving", icon: "🧩" },
  { name: "Creative Thinking", icon: "💡" },
  { name: "Project Planning", icon: "📋" },
  { name: "Documentation", icon: "📝" },
  { name: "Communication", icon: "💬" },
  { name: "Teamwork", icon: "🤝" },
];

const CERTS = [
  { org: "Cisco", name: "Cybersecurity Essentials", icon: "🛡️", color: "#00bceb" },
  { org: "HP", name: "AI for Beginners", icon: "🤖", color: "#0096d6" },
  { org: "Accenture", name: "Software Engineering Simulation", icon: "⚙️", color: "#a100ff" },
  { org: "TATA Forage", name: "GenAI Data Analytics", icon: "📊", color: "#1d6fa4" },
  { org: "AICTE", name: "AI Internship Program", icon: "🎓", color: "#e63946" },
  { org: "Microsoft", name: "Power BI + GenAI + Fabric", icon: "🪟", color: "#00a4ef" },
  { org: "IEEE", name: "Continuing Education Units", icon: "⚡", color: "#006699" },
];

const PROJECTS = [
  {
    id: 1,
    title: "HealBotX",
    emoji: "🏥",
    desc: "An AI-powered healthcare onboarding assistant that guides patients through registration, symptom checking, and appointment scheduling seamlessly.",
    tags: ["AI", "Healthcare", "Chatbot"],
    category: "ai",
    grad: "linear-gradient(135deg,#1e3a5f 0%,#1e40af 100%)",
  },
  {
    id: 2,
    title: "AI Personal Lawyer",
    emoji: "⚖️",
    desc: "A legal AI assistant offering guidance on rights, contracts, and documents — making professional legal support accessible to everyone.",
    tags: ["AI", "Legal Tech", "NLP"],
    category: "ai",
    grad: "linear-gradient(135deg,#2d1b69 0%,#5b21b6 100%)",
  },
  {
    id: 3,
    title: "Aquawise",
    emoji: "💧",
    desc: "A smart water management solution leveraging IoT sensors to monitor, optimize, and report consumption in real time for sustainable use.",
    tags: ["IoT", "Smart Systems", "Water"],
    category: "iot",
    grad: "linear-gradient(135deg,#064e3b 0%,#0891b2 100%)",
  },
  {
    id: 4,
    title: "Jal BOT",
    emoji: "🤖",
    desc: "A water conservation chatbot that educates users about responsible water usage and delivers data-driven conservation tips interactively.",
    tags: ["Chatbot", "IoT", "Conservation"],
    category: "software",
    grad: "linear-gradient(135deg,#0c4a6e 0%,#0ea5e9 100%)",
  },
  {
    id: 5,
    title: "Rock Alert AI",
    emoji: "🪨",
    desc: "An AI-based hazard detection system that identifies rockfall risks in real time, alerting authorities and commuters to prevent accidents.",
    tags: ["AI", "Safety", "Detection"],
    category: "ai",
    grad: "linear-gradient(135deg,#450a0a 0%,#dc2626 100%)",
  },
];

const BOT_CONTEXT = `You are JARVIS, the witty, knowledgeable AI assistant for Tejas K's portfolio website. You speak concisely, warmly, and with subtle tech flair (like a helpful AI sidekick). Keep replies to 2-4 sentences max unless asked for more detail.

About Tejas K:
- Student developer from Tirupattur District, Tamil Nadu, India
- Aspiring AI & Software Developer passionate about AI, IoT, and real-world problem solving
- Goal: grow in the tech field, gain hands-on experience, contribute to meaningful projects
- Email: ktejaskuppusamy@gmail.com | Phone: 8754909334
- Languages: Tamil (native), English (professional)
- Interests: Singing, Dancing, Gaming

Technical Skills: Python (beginner), C Programming, SQL, Basic AI Development, IoT Concepts
Soft Skills: Team Leadership, Analytical Thinking, Problem Solving, Creative Thinking, Project Planning, Communication, Teamwork

Projects:
1. HealBotX - AI-powered healthcare onboarding assistant
2. AI Personal Lawyer - Legal AI assistant for rights/contracts guidance
3. Aquawise - Smart IoT water management solution
4. Jal BOT - Water conservation chatbot
5. Rock Alert AI - AI-based hazard detection for rockfall risks

Certifications: Cisco (Cybersecurity), HP (AI for Beginners), Accenture (Software Engineering), TATA Forage (GenAI Analytics), AICTE (AI Internship), Microsoft (Power BI, GenAI, Fabric), IEEE (CEU)

Answer questions about Tejas enthusiastically. If asked something not related to Tejas, gently redirect to the portfolio.`;

// ─── HOOKS ────────────────────────────────────────────────────────────────────
function useTypewriter(words, speed = 80, pause = 2000) {
  const [displayed, setDisplayed] = useState("");
  const [wordIdx, setWordIdx] = useState(0);
  const [charIdx, setCharIdx] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const word = words[wordIdx];
    if (!deleting) {
      if (charIdx < word.length) {
        const t = setTimeout(() => setCharIdx(c => c + 1), speed);
        return () => clearTimeout(t);
      } else {
        const t = setTimeout(() => setDeleting(true), pause);
        return () => clearTimeout(t);
      }
    } else {
      if (charIdx > 0) {
        const t = setTimeout(() => setCharIdx(c => c - 1), speed / 2);
        return () => clearTimeout(t);
      } else {
        setDeleting(false);
        setWordIdx(i => (i + 1) % words.length);
      }
    }
  }, [charIdx, deleting, wordIdx, words, speed, pause]);

  useEffect(() => { setDisplayed(words[wordIdx].slice(0, charIdx)); }, [charIdx, wordIdx, words]);
  return displayed;
}

function useScrollReveal() {
  useEffect(() => {
    const obs = new IntersectionObserver(
      entries => entries.forEach(e => { if (e.isIntersecting) e.target.classList.add("revealed"); }),
      { threshold: 0.12 }
    );
    document.querySelectorAll(".reveal").forEach(el => obs.observe(el));
    return () => obs.disconnect();
  }, []);
}

function useScrollProgress() {
  const [progress, setProgress] = useState(0);
  useEffect(() => {
    const onScroll = () => {
      const max = document.body.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? (window.scrollY / max) * 100 : 0);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return progress;
}

// ─── CHATBOT ──────────────────────────────────────────────────────────────────
function Chatbot({ dark }) {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([
    { role: "assistant", content: "Hey! I'm JARVIS, Tejas's AI assistant. Ask me about his projects, skills, or how to reach him! 👋" },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef(null);

  useEffect(() => {
    if (open) messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, open]);

  const send = useCallback(async (text) => {
    const msg = text || input.trim();
    if (!msg || loading) return;
    setInput("");
    const newMessages = [...messages, { role: "user", content: msg }];
    setMessages(newMessages);
    setLoading(true);
    try {
      const res = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          model: "claude-sonnet-4-20250514",
          max_tokens: 1000,
          system: BOT_CONTEXT,
          messages: newMessages.map(m => ({ role: m.role, content: m.content })),
        }),
      });
      const data = await res.json();
      const reply = data.content?.map(b => b.text || "").join("") || "Hmm, something went wrong. Try again!";
      setMessages(prev => [...prev, { role: "assistant", content: reply }]);
    } catch {
      setMessages(prev => [...prev, { role: "assistant", content: "Connection hiccup! Try refreshing or contact Tejas directly at ktejaskuppusamy@gmail.com 😊" }]);
    }
    setLoading(false);
  }, [input, messages, loading]);

  const SUGGESTIONS = ["About Tejas", "View Projects", "Skills & Tech", "Contact Info"];

  return (
    <>
      {/* FAB */}
      <button
        onClick={() => setOpen(o => !o)}
        style={{
          position: "fixed", bottom: "2rem", right: "2rem", zIndex: 1000,
          width: 58, height: 58, borderRadius: "50%",
          background: "linear-gradient(135deg,#3b82f6,#8b5cf6)",
          border: "none", cursor: "pointer", fontSize: "1.5rem",
          boxShadow: "0 8px 32px rgba(59,130,246,0.45)",
          display: "flex", alignItems: "center", justifyContent: "center",
          transition: "transform 0.25s, box-shadow 0.25s",
          transform: open ? "scale(1.1) rotate(15deg)" : "scale(1)",
        }}
        title="Chat with JARVIS"
      >🤖</button>

      {/* Panel */}
      {open && (
        <div style={{
          position: "fixed", bottom: "6rem", right: "2rem", zIndex: 999,
          width: 340, borderRadius: 20,
          background: dark ? "rgba(13,18,32,0.97)" : "rgba(255,255,255,0.97)",
          border: `1px solid ${dark ? "rgba(255,255,255,0.1)" : "rgba(0,0,0,0.1)"}`,
          backdropFilter: "blur(20px)",
          boxShadow: "0 24px 80px rgba(0,0,0,0.4)",
          overflow: "hidden",
          animation: "slideUp 0.35s cubic-bezier(0.4,0,0.2,1)",
        }}>
          {/* Header */}
          <div style={{ background: "linear-gradient(135deg,#3b82f6,#8b5cf6)", padding: "1rem 1.2rem", display: "flex", alignItems: "center", gap: 10 }}>
            <div style={{ width: 36, height: 36, borderRadius: "50%", background: "rgba(255,255,255,0.2)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "1.1rem" }}>🤖</div>
            <div>
              <div style={{ fontWeight: 700, color: "#fff", fontFamily: "Syne, sans-serif" }}>JARVIS</div>
              <div style={{ fontSize: "0.72rem", color: "rgba(255,255,255,0.7)" }}>Tejas's AI Assistant · Online</div>
            </div>
            <button onClick={() => setOpen(false)} style={{ marginLeft: "auto", background: "none", border: "none", color: "rgba(255,255,255,0.7)", fontSize: "1.1rem", cursor: "pointer", padding: 4 }}>✕</button>
          </div>

          {/* Messages */}
          <div style={{ height: 260, overflowY: "auto", padding: "1rem", display: "flex", flexDirection: "column", gap: 10 }}>
            {messages.map((m, i) => (
              <div key={i} style={{
                maxWidth: "82%", padding: "0.65rem 1rem", borderRadius: m.role === "user" ? "14px 14px 4px 14px" : "14px 14px 14px 4px",
                background: m.role === "user" ? "linear-gradient(135deg,#3b82f6,#8b5cf6)" : (dark ? "rgba(255,255,255,0.06)" : "rgba(0,0,0,0.05)"),
                color: m.role === "user" ? "#fff" : (dark ? "#e8edf5" : "#1a1a2e"),
                fontSize: "0.84rem", lineHeight: 1.55, alignSelf: m.role === "user" ? "flex-end" : "flex-start",
                border: m.role !== "user" ? `1px solid ${dark ? "rgba(255,255,255,0.08)" : "rgba(0,0,0,0.08)"}` : "none",
                whiteSpace: "pre-wrap",
              }}>{m.content}</div>
            ))}
            {loading && (
              <div style={{ alignSelf: "flex-start", padding: "0.65rem 1rem", borderRadius: "14px 14px 14px 4px", background: dark ? "rgba(255,255,255,0.06)" : "rgba(0,0,0,0.05)", border: `1px solid ${dark ? "rgba(255,255,255,0.08)" : "rgba(0,0,0,0.08)"}`, fontSize: "0.84rem", color: "#3b82f6" }}>
                Thinking<span style={{ animation: "dots 1.4s infinite" }}>...</span>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Suggestions */}
          <div style={{ display: "flex", flexWrap: "wrap", gap: 6, padding: "0 1rem 0.7rem" }}>
            {SUGGESTIONS.map(s => (
              <button key={s} onClick={() => send(s)} style={{
                background: "none", border: `1px solid ${dark ? "rgba(255,255,255,0.12)" : "rgba(0,0,0,0.12)"}`,
                borderRadius: 100, padding: "3px 10px", fontSize: "0.73rem",
                color: dark ? "#7a8ba0" : "#555", cursor: "pointer",
                transition: "all 0.2s",
              }}
                onMouseEnter={e => { e.target.style.background = "#3b82f6"; e.target.style.color = "#fff"; e.target.style.borderColor = "#3b82f6"; }}
                onMouseLeave={e => { e.target.style.background = "none"; e.target.style.color = dark ? "#7a8ba0" : "#555"; e.target.style.borderColor = dark ? "rgba(255,255,255,0.12)" : "rgba(0,0,0,0.12)"; }}
              >{s}</button>
            ))}
          </div>

          {/* Input */}
          <div style={{ display: "flex", gap: 8, padding: "0.8rem 1rem", borderTop: `1px solid ${dark ? "rgba(255,255,255,0.08)" : "rgba(0,0,0,0.08)"}` }}>
            <input
              value={input} onChange={e => setInput(e.target.value)}
              onKeyDown={e => e.key === "Enter" && send()}
              placeholder="Ask me anything..."
              style={{
                flex: 1, background: dark ? "rgba(255,255,255,0.05)" : "rgba(0,0,0,0.04)",
                border: `1px solid ${dark ? "rgba(255,255,255,0.1)" : "rgba(0,0,0,0.1)"}`,
                borderRadius: 100, padding: "0.5rem 1rem",
                color: dark ? "#e8edf5" : "#1a1a2e", fontSize: "0.85rem", outline: "none",
              }}
            />
            <button onClick={() => send()} disabled={loading} style={{
              width: 36, height: 36, borderRadius: "50%",
              background: "linear-gradient(135deg,#3b82f6,#8b5cf6)",
              border: "none", color: "#fff", cursor: "pointer", fontSize: "0.85rem",
              display: "flex", alignItems: "center", justifyContent: "center",
            }}>↑</button>
          </div>
        </div>
      )}
    </>
  );
}

// ─── MAIN APP ─────────────────────────────────────────────────────────────────
export default function Portfolio() {
  const [dark, setDark] = useState(true);
  const [loading, setLoading] = useState(true);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeFilter, setActiveFilter] = useState("all");
  const [skillsVisible, setSkillsVisible] = useState(false);
  const skillsRef = useRef(null);

  const typed = useTypewriter(TITLES);
  const progress = useScrollProgress();
  useScrollReveal();

  useEffect(() => { setTimeout(() => setLoading(false), 1400); }, []);

  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setSkillsVisible(true); }, { threshold: 0.2 });
    if (skillsRef.current) obs.observe(skillsRef.current);
    return () => obs.disconnect();
  }, [loading]);

  const bg = dark ? "#080b14" : "#f0f4ff";
  const bg2 = dark ? "#0d1220" : "#e4ebfa";
  const text = dark ? "#e8edf5" : "#0f172a";
  const muted = dark ? "#7a8ba0" : "#4b6080";
  const glass = dark ? "rgba(255,255,255,0.04)" : "rgba(255,255,255,0.6)";
  const glassBorder = dark ? "rgba(255,255,255,0.08)" : "rgba(59,130,246,0.18)";

  const filtered = activeFilter === "all" ? PROJECTS : PROJECTS.filter(p => p.category === activeFilter);

  if (loading) return (
    <div style={{ position: "fixed", inset: 0, background: bg, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 20, zIndex: 9999 }}>
      <div style={{ width: 60, height: 60, border: `3px solid ${glassBorder}`, borderTopColor: "#3b82f6", borderRadius: "50%", animation: "spin 0.9s linear infinite" }} />
      <div style={{ fontFamily: "Syne, sans-serif", fontSize: "1.1rem", background: "linear-gradient(135deg,#3b82f6,#8b5cf6)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", letterSpacing: 4, animation: "pulse 1.4s ease-in-out infinite" }}>TEJAS K</div>
      <style>{`@keyframes spin{to{transform:rotate(360deg)}}@keyframes pulse{0%,100%{opacity:.4}50%{opacity:1}}@keyframes slideUp{from{opacity:0;transform:translateY(20px)}to{opacity:1;transform:translateY(0)}}@keyframes dots{0%{content:'...'}33%{content:'.'}66%{content:'..'}}`}</style>
    </div>
  );

  const navLinks = ["About", "Skills", "Certifications", "Projects", "Contact"];

  return (
    <div style={{ background: bg, color: text, fontFamily: "'DM Sans', sans-serif", minHeight: "100vh", overflowX: "hidden" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=DM+Sans:wght@300;400;500;600&display=swap');
        *{box-sizing:border-box;margin:0;padding:0}
        html{scroll-behavior:smooth}
        .reveal{opacity:0;transform:translateY(30px);transition:opacity .7s,transform .7s}
        .revealed{opacity:1!important;transform:none!important}
        .reveal-l{opacity:0;transform:translateX(-30px);transition:opacity .7s,transform .7s}
        .reveal-l.revealed{opacity:1;transform:none}
        .reveal-r{opacity:0;transform:translateX(30px);transition:opacity .7s,transform .7s}
        .reveal-r.revealed{opacity:1;transform:none}
        ::-webkit-scrollbar{width:5px}
        ::-webkit-scrollbar-track{background:transparent}
        ::-webkit-scrollbar-thumb{background:rgba(59,130,246,.4);border-radius:10px}
        @keyframes spin{to{transform:rotate(360deg)}}
        @keyframes pulse{0%,100%{opacity:.4}50%{opacity:1}}
        @keyframes blink{0%,100%{opacity:1}50%{opacity:0}}
        @keyframes floatY{0%,100%{transform:translateY(0)}50%{transform:translateY(-10px)}}
        @keyframes rotate{to{transform:rotate(360deg)}}
        @keyframes slideUp{from{opacity:0;transform:translateY(20px)}to{opacity:1;transform:translateY(0)}}
        @keyframes fadeIn{from{opacity:0}to{opacity:1}}
        @keyframes shimmer{0%{background-position:-200% 0}100%{background-position:200% 0}}
        @keyframes dots{0%,100%{content:'...'}33%{content:'.'}66%{content:'..'}}
      `}</style>

      {/* PROGRESS BAR */}
      <div style={{ position: "fixed", top: 0, left: 0, height: 3, width: `${progress}%`, background: "linear-gradient(90deg,#3b82f6,#8b5cf6,#22d3ee)", zIndex: 9998, transition: "width .1s", boxShadow: "0 0 10px #3b82f6" }} />

      {/* NAV */}
      <nav style={{ position: "fixed", top: 0, left: 0, right: 0, zIndex: 900, height: 68, display: "flex", alignItems: "center", justifyContent: "space-between", padding: "0 5%", background: dark ? "rgba(8,11,20,0.85)" : "rgba(240,244,255,0.85)", backdropFilter: "blur(20px)", borderBottom: `1px solid ${glassBorder}` }}>
        <div style={{ fontFamily: "Syne, sans-serif", fontSize: "1.5rem", fontWeight: 800, background: "linear-gradient(135deg,#3b82f6,#8b5cf6)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>TK</div>

        <div style={{ display: "flex", gap: "2rem", alignItems: "center" }} className="desktop-nav">
          {navLinks.map(l => (
            <a key={l} href={`#${l.toLowerCase()}`} style={{ fontSize: "0.875rem", fontWeight: 500, color: muted, textDecoration: "none", transition: "color .25s" }}
              onMouseEnter={e => e.target.style.color = "#3b82f6"} onMouseLeave={e => e.target.style.color = muted}>{l}</a>
          ))}
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <button onClick={() => setDark(d => !d)} style={{ width: 40, height: 40, borderRadius: "50%", background: glass, border: `1px solid ${glassBorder}`, cursor: "pointer", color: text, fontSize: "1rem", display: "flex", alignItems: "center", justifyContent: "center", transition: "all .25s" }}
            onMouseEnter={e => e.currentTarget.style.background = "#3b82f6"} onMouseLeave={e => e.currentTarget.style.background = glass}>
            {dark ? "☀️" : "🌙"}
          </button>
          <button onClick={() => setMobileMenuOpen(o => !o)} style={{ background: "none", border: "none", cursor: "pointer", display: "flex", flexDirection: "column", gap: 5, padding: 4 }} className="hamburger">
            {[0, 1, 2].map(i => <span key={i} style={{ display: "block", width: 24, height: 2, background: text, borderRadius: 2, transition: "all .3s", transform: mobileMenuOpen && i === 0 ? "rotate(45deg) translate(5px,5px)" : mobileMenuOpen && i === 2 ? "rotate(-45deg) translate(5px,-5px)" : "none", opacity: mobileMenuOpen && i === 1 ? 0 : 1 }} />)}
          </button>
        </div>
      </nav>

      {/* MOBILE MENU */}
      {mobileMenuOpen && (
        <div style={{ position: "fixed", top: 68, left: 0, right: 0, zIndex: 899, background: dark ? "rgba(8,11,20,0.97)" : "rgba(240,244,255,0.97)", backdropFilter: "blur(20px)", padding: "2rem 5%", display: "flex", flexDirection: "column", gap: "1.5rem", borderBottom: `1px solid ${glassBorder}`, animation: "slideUp .3s ease" }}>
          {navLinks.map(l => <a key={l} href={`#${l.toLowerCase()}`} onClick={() => setMobileMenuOpen(false)} style={{ fontSize: "1.1rem", fontWeight: 500, color: muted, textDecoration: "none" }}>{l}</a>)}
        </div>
      )}

      {/* ── HERO ── */}
      <section id="hero" style={{ minHeight: "100vh", display: "flex", alignItems: "center", padding: "0 5%", position: "relative", overflow: "hidden" }}>
        {/* BG effects */}
        <div style={{ position: "absolute", inset: 0, background: `radial-gradient(ellipse 60% 55% at 70% 40%, rgba(59,130,246,0.12) 0%, transparent 70%), radial-gradient(ellipse 40% 60% at 20% 70%, rgba(139,92,246,0.1) 0%, transparent 70%)` }} />
        <div style={{ position: "absolute", inset: 0, backgroundImage: `linear-gradient(rgba(59,130,246,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(59,130,246,0.04) 1px, transparent 1px)`, backgroundSize: "60px 60px", maskImage: "radial-gradient(ellipse 80% 80% at 50% 50%, black, transparent)" }} />

        <div style={{ position: "relative", zIndex: 1, maxWidth: 750 }}>
          {/* Badge */}
          <div style={{ display: "inline-flex", alignItems: "center", gap: 8, background: glass, border: `1px solid ${glassBorder}`, borderRadius: 100, padding: "6px 16px", fontSize: "0.78rem", color: "#22d3ee", letterSpacing: 1, fontWeight: 500, marginBottom: "1.5rem", animation: "fadeIn .8s both" }}>
            <span style={{ width: 8, height: 8, borderRadius: "50%", background: "#22d3ee", display: "inline-block", animation: "blink 1.5s infinite" }} />
            Available for Internships
          </div>

          <h1 style={{ fontFamily: "Syne, sans-serif", fontSize: "clamp(3rem,7vw,5.5rem)", fontWeight: 800, lineHeight: 1.05, marginBottom: "0.5rem", animation: "fadeIn .8s .15s both" }}>
            Hi, I'm <span style={{ background: "linear-gradient(135deg,#3b82f6,#8b5cf6)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>Tejas K</span>
          </h1>

          <div style={{ fontFamily: "Syne, sans-serif", fontSize: "clamp(1.1rem,2.5vw,1.6rem)", fontWeight: 600, color: "#06b6d4", marginBottom: "1rem", minHeight: "2.4rem", animation: "fadeIn .8s .3s both" }}>
            {typed}<span style={{ display: "inline-block", width: 2, height: "1.1em", background: "#22d3ee", marginLeft: 4, verticalAlign: "middle", animation: "blink .9s step-end infinite" }} />
          </div>

          <p style={{ fontSize: "1.05rem", color: muted, marginBottom: "1.2rem", animation: "fadeIn .8s .45s both", maxWidth: 580 }}>
            Building innovative solutions using AI, IoT, and software to solve real-world problems.
          </p>

          <div style={{ background: glass, border: `1px solid ${glassBorder}`, borderRadius: 16, padding: "1.2rem 1.5rem", fontSize: "0.93rem", color: muted, marginBottom: "2rem", animation: "fadeIn .8s .6s both", backdropFilter: "blur(12px)", borderLeft: "3px solid #3b82f6" }}>
            I'm Tejas — someone who enjoys learning, experimenting, and building things that make life easier. I've worked on software projects, basic AI features, and IoT ideas. I'm curious, quick to learn, and always improving.
          </div>

          <div style={{ display: "flex", flexWrap: "wrap", gap: "1rem", animation: "fadeIn .8s .75s both" }}>
            {[
              { label: "🚀 View Projects", href: "#projects", style: { background: "linear-gradient(135deg,#3b82f6,#8b5cf6)", color: "#fff", boxShadow: "0 4px 20px rgba(59,130,246,0.35)" } },
              { label: "✉️ Contact Me", href: "#contact", style: { background: glass, border: `1px solid ${glassBorder}`, color: text, backdropFilter: "blur(8px)" } },
              { label: "📄 Resume", href: "#", style: { background: "transparent", border: "1px solid #8b5cf6", color: "#8b5cf6" } },
            ].map(btn => (
              <a key={btn.label} href={btn.href}
                style={{ display: "inline-flex", alignItems: "center", gap: 8, padding: "0.75rem 1.8rem", borderRadius: 100, fontWeight: 600, fontSize: "0.9rem", cursor: "pointer", textDecoration: "none", transition: "transform .25s, box-shadow .25s", ...btn.style }}
                onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-3px)"; }}
                onMouseLeave={e => { e.currentTarget.style.transform = "translateY(0)"; }}>
                {btn.label}
              </a>
            ))}
          </div>
        </div>

        {/* Floating cards (desktop) */}
        <div style={{ position: "absolute", right: "5%", top: "50%", transform: "translateY(-50%)", display: "flex", flexDirection: "column", gap: "1rem", animation: "fadeIn 1s 1s both" }}>
          {[["🧠 AI Development", "#3b82f6", 0], ["📡 IoT Projects", "#8b5cf6", 1], ["💻 Software Dev", "#06b6d4", 2]].map(([label, color, i]) => (
            <div key={label} style={{ background: glass, border: `1px solid ${glassBorder}`, borderRadius: 12, padding: "0.8rem 1.4rem", backdropFilter: "blur(12px)", fontSize: "0.85rem", color: text, whiteSpace: "nowrap", animation: `floatY ${3 + i}s ease-in-out ${i * 0.8}s infinite`, borderLeft: `3px solid ${color}` }}>
              {label}
            </div>
          ))}
        </div>
      </section>

      {/* ── ABOUT ── */}
      <section id="about" style={{ padding: "7rem 5%", background: bg }}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1.2fr", gap: "4rem", alignItems: "center", maxWidth: 1100, margin: "0 auto" }}>
          <div className="reveal reveal-l" style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "2rem" }}>
            {/* Avatar ring */}
            <div style={{ position: "relative", width: 280, height: 280 }}>
              <div style={{ position: "absolute", inset: -20, borderRadius: "50%", border: "1px dashed rgba(59,130,246,0.3)", animation: "rotate 20s linear infinite" }}>
                <div style={{ position: "absolute", top: 10, left: "50%", transform: "translateX(-50%)", width: 10, height: 10, borderRadius: "50%", background: "#3b82f6", boxShadow: "0 0 12px #3b82f6" }} />
              </div>
              <div style={{ width: 280, height: 280, borderRadius: "50%", background: "linear-gradient(135deg,#3b82f6,#8b5cf6)", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "Syne, sans-serif", fontSize: "5rem", fontWeight: 800, color: "#fff", boxShadow: "0 0 60px rgba(59,130,246,0.25)" }}>TK</div>
            </div>
            {/* Stats */}
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem", width: "100%" }}>
              {[["5+", "Projects"], ["7+", "Certifications"], ["3", "Tech Domains"], ["∞", "Curiosity"]].map(([n, l]) => (
                <div key={l} style={{ background: glass, border: `1px solid ${glassBorder}`, borderRadius: 12, padding: "1.2rem", textAlign: "center", backdropFilter: "blur(12px)", transition: "border-color .3s, transform .3s" }}
                  onMouseEnter={e => { e.currentTarget.style.borderColor = "#3b82f6"; e.currentTarget.style.transform = "translateY(-3px)"; }}
                  onMouseLeave={e => { e.currentTarget.style.borderColor = glassBorder; e.currentTarget.style.transform = "translateY(0)"; }}>
                  <div style={{ fontFamily: "Syne, sans-serif", fontSize: "1.8rem", fontWeight: 800, background: "linear-gradient(135deg,#3b82f6,#8b5cf6)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>{n}</div>
                  <div style={{ fontSize: "0.8rem", color: muted }}>{l}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="reveal reveal-r">
            <div style={{ fontSize: "0.75rem", letterSpacing: 3, color: "#3b82f6", fontWeight: 600, textTransform: "uppercase", marginBottom: "0.8rem", display: "flex", alignItems: "center", gap: 8 }}>
              <span style={{ width: 24, height: 2, background: "#3b82f6", display: "inline-block", borderRadius: 2 }} /> About Me
            </div>
            <h2 style={{ fontFamily: "Syne, sans-serif", fontSize: "clamp(2rem,4vw,3rem)", fontWeight: 800, marginBottom: "1.2rem", lineHeight: 1.15 }}>
              Passionate <span style={{ background: "linear-gradient(135deg,#3b82f6,#8b5cf6)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>Developer</span> & Innovator
            </h2>
            <p style={{ color: muted, marginBottom: "1rem", fontSize: "0.95rem" }}>I'm a student developer with a deep passion for technology and innovation. I love exploring how AI and IoT can be combined to create solutions that genuinely impact people's lives.</p>
            <p style={{ color: muted, marginBottom: "1rem", fontSize: "0.95rem" }}>My journey spans across multiple domains — from building AI-powered chatbots and legal assistants, to designing smart water management systems. Every project is a new learning opportunity.</p>
            <p style={{ color: muted, marginBottom: "1.5rem", fontSize: "0.95rem" }}>I believe in learning by doing, staying curious, and embracing challenges as stepping stones to growth.</p>
            <div style={{ background: glass, border: `1px solid ${glassBorder}`, borderRadius: 16, padding: "1.2rem 1.5rem", borderLeft: "3px solid #8b5cf6", backdropFilter: "blur(12px)" }}>
              <span style={{ color: "#8b5cf6", fontWeight: 600 }}>🎯 Goal: </span>
              <span style={{ color: muted, fontSize: "0.9rem" }}>To grow in the tech field, gain hands-on experience, and contribute to meaningful projects that make a real difference.</span>
            </div>
          </div>
        </div>
      </section>

      {/* ── SKILLS ── */}
      <section id="skills" ref={skillsRef} style={{ padding: "7rem 5%", background: bg2 }}>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: "3.5rem" }} className="reveal">
            <div style={{ fontSize: "0.75rem", letterSpacing: 3, color: "#3b82f6", fontWeight: 600, textTransform: "uppercase", marginBottom: "0.8rem", display: "flex", alignItems: "center", gap: 8, justifyContent: "center" }}>
              <span style={{ width: 24, height: 2, background: "#3b82f6", display: "inline-block", borderRadius: 2 }} /> My Expertise
            </div>
            <h2 style={{ fontFamily: "Syne, sans-serif", fontSize: "clamp(2rem,4vw,3rem)", fontWeight: 800 }}>
              Skills & <span style={{ background: "linear-gradient(135deg,#3b82f6,#8b5cf6)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>Capabilities</span>
            </h2>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "3rem" }}>
            {/* Technical */}
            <div className="reveal reveal-l">
              <h3 style={{ fontFamily: "Syne, sans-serif", fontWeight: 700, marginBottom: "1.8rem", display: "flex", alignItems: "center", gap: 10 }}>💻 Technical Skills</h3>
              {SKILLS_TECH.map(s => (
                <div key={s.name} style={{ marginBottom: "1.4rem" }}>
                  <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "0.5rem", fontSize: "0.88rem", fontWeight: 500 }}>
                    <span>{s.name}</span><span style={{ color: muted }}>{s.level}%</span>
                  </div>
                  <div style={{ height: 6, borderRadius: 100, background: glassBorder, overflow: "hidden" }}>
                    <div style={{ height: "100%", borderRadius: 100, background: `linear-gradient(90deg,${s.color},${s.color}dd)`, width: skillsVisible ? `${s.level}%` : "0%", transition: "width 1.2s cubic-bezier(.4,0,.2,1)", position: "relative" }}>
                      <span style={{ position: "absolute", right: 0, top: "50%", transform: "translateY(-50%)", width: 10, height: 10, borderRadius: "50%", background: "#22d3ee", boxShadow: "0 0 8px #22d3ee" }} />
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Soft skills */}
            <div className="reveal reveal-r">
              <h3 style={{ fontFamily: "Syne, sans-serif", fontWeight: 700, marginBottom: "1.8rem", display: "flex", alignItems: "center", gap: 10 }}>🤝 Soft Skills</h3>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "0.7rem" }}>
                {SOFT_SKILLS.map(s => (
                  <span key={s.name}
                    style={{ background: glass, border: `1px solid ${glassBorder}`, borderRadius: 100, padding: "0.4rem 1rem", fontSize: "0.82rem", color: muted, backdropFilter: "blur(8px)", display: "flex", alignItems: "center", gap: 6, cursor: "default", transition: "all .25s" }}
                    onMouseEnter={e => { e.currentTarget.style.background = "linear-gradient(135deg,#3b82f6,#8b5cf6)"; e.currentTarget.style.color = "#fff"; e.currentTarget.style.borderColor = "transparent"; }}
                    onMouseLeave={e => { e.currentTarget.style.background = glass; e.currentTarget.style.color = muted; e.currentTarget.style.borderColor = glassBorder; }}>
                    <span style={{ fontSize: "0.75rem" }}>{s.icon}</span>{s.name}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── CERTIFICATIONS ── */}
      <section id="certifications" style={{ padding: "7rem 5%", background: bg }}>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <div style={{ marginBottom: "3.5rem" }} className="reveal">
            <div style={{ fontSize: "0.75rem", letterSpacing: 3, color: "#3b82f6", fontWeight: 600, textTransform: "uppercase", marginBottom: "0.8rem", display: "flex", alignItems: "center", gap: 8 }}>
              <span style={{ width: 24, height: 2, background: "#3b82f6", display: "inline-block", borderRadius: 2 }} /> Achievements
            </div>
            <h2 style={{ fontFamily: "Syne, sans-serif", fontSize: "clamp(2rem,4vw,3rem)", fontWeight: 800 }}>
              Certifications & <span style={{ background: "linear-gradient(135deg,#3b82f6,#8b5cf6)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>Courses</span>
            </h2>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(280px,1fr))", gap: "1.4rem" }}>
            {CERTS.map((c, i) => (
              <div key={c.org} className="reveal" style={{ animationDelay: `${i * 0.1}s` }}>
                <div style={{ background: dark ? "rgba(13,18,32,0.8)" : "rgba(255,255,255,0.8)", border: `1px solid ${glassBorder}`, borderRadius: 16, padding: "1.5rem", backdropFilter: "blur(16px)", transition: "transform .3s, border-color .3s, box-shadow .3s", cursor: "default" }}
                  onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-6px)"; e.currentTarget.style.borderColor = "#3b82f6"; e.currentTarget.style.boxShadow = "0 20px 40px rgba(59,130,246,0.15)"; }}
                  onMouseLeave={e => { e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.borderColor = glassBorder; e.currentTarget.style.boxShadow = "none"; }}>
                  <div style={{ width: 44, height: 44, borderRadius: 10, background: glass, border: `1px solid ${glassBorder}`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: "1.2rem", marginBottom: "1rem" }}>{c.icon}</div>
                  <div style={{ fontSize: "0.75rem", color: "#3b82f6", fontWeight: 600, letterSpacing: 1, textTransform: "uppercase", marginBottom: "0.3rem" }}>{c.org}</div>
                  <div style={{ fontFamily: "Syne, sans-serif", fontWeight: 700, fontSize: "1rem", marginBottom: "0.7rem" }}>{c.name}</div>
                  <span style={{ display: "inline-flex", alignItems: "center", gap: 5, background: "rgba(59,130,246,0.1)", border: "1px solid rgba(59,130,246,0.2)", borderRadius: 100, padding: "3px 10px", fontSize: "0.72rem", color: "#3b82f6", fontWeight: 500 }}>✓ Certified</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── PROJECTS ── */}
      <section id="projects" style={{ padding: "7rem 5%", background: bg2 }}>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <div style={{ marginBottom: "2.5rem" }} className="reveal">
            <div style={{ fontSize: "0.75rem", letterSpacing: 3, color: "#3b82f6", fontWeight: 600, textTransform: "uppercase", marginBottom: "0.8rem", display: "flex", alignItems: "center", gap: 8 }}>
              <span style={{ width: 24, height: 2, background: "#3b82f6", display: "inline-block", borderRadius: 2 }} /> My Work
            </div>
            <h2 style={{ fontFamily: "Syne, sans-serif", fontSize: "clamp(2rem,4vw,3rem)", fontWeight: 800, marginBottom: "1rem" }}>
              Featured <span style={{ background: "linear-gradient(135deg,#3b82f6,#8b5cf6)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>Projects</span>
            </h2>
          </div>

          {/* Filters */}
          <div style={{ display: "flex", gap: "0.7rem", flexWrap: "wrap", marginBottom: "2.5rem" }} className="reveal">
            {["all", "ai", "iot", "software"].map(f => (
              <button key={f} onClick={() => setActiveFilter(f)}
                style={{ padding: "0.45rem 1.2rem", borderRadius: 100, fontSize: "0.82rem", fontWeight: 500, cursor: "pointer", transition: "all .25s", background: activeFilter === f ? "linear-gradient(135deg,#3b82f6,#8b5cf6)" : glass, border: `1px solid ${activeFilter === f ? "transparent" : glassBorder}`, color: activeFilter === f ? "#fff" : muted }}>
                {f === "all" ? "All Projects" : f.toUpperCase()}
              </button>
            ))}
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(320px,1fr))", gap: "1.6rem" }}>
            {filtered.map((p, i) => (
              <div key={p.id} className="reveal" style={{ animationDelay: `${i * 0.1}s` }}>
                <div style={{ background: dark ? "rgba(13,18,32,0.8)" : "rgba(255,255,255,0.8)", border: `1px solid ${glassBorder}`, borderRadius: 16, overflow: "hidden", backdropFilter: "blur(16px)", transition: "transform .3s, border-color .3s, box-shadow .3s" }}
                  onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-8px)"; e.currentTarget.style.borderColor = "#3b82f6"; e.currentTarget.style.boxShadow = "0 20px 60px rgba(59,130,246,0.2)"; }}
                  onMouseLeave={e => { e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.borderColor = glassBorder; e.currentTarget.style.boxShadow = "none"; }}>
                  {/* Thumb */}
                  <div style={{ height: 130, background: p.grad, display: "flex", alignItems: "center", justifyContent: "center", fontSize: "3rem", position: "relative" }}>
                    {p.emoji}
                    <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, height: 40, background: "linear-gradient(to top, rgba(0,0,0,0.3), transparent)" }} />
                  </div>
                  <div style={{ padding: "1.3rem" }}>
                    <div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginBottom: "0.8rem" }}>
                      {p.tags.map(t => (
                        <span key={t} style={{ background: t === "AI" ? "rgba(139,92,246,0.15)" : t === "IoT" ? "rgba(6,182,212,0.15)" : "rgba(59,130,246,0.15)", border: `1px solid ${t === "AI" ? "rgba(139,92,246,0.3)" : t === "IoT" ? "rgba(6,182,212,0.3)" : "rgba(59,130,246,0.3)"}`, borderRadius: 100, padding: "2px 10px", fontSize: "0.7rem", fontWeight: 600, color: t === "AI" ? "#8b5cf6" : t === "IoT" ? "#06b6d4" : "#3b82f6" }}>{t}</span>
                      ))}
                    </div>
                    <div style={{ fontFamily: "Syne, sans-serif", fontWeight: 700, fontSize: "1.1rem", marginBottom: "0.5rem" }}>{p.title}</div>
                    <p style={{ fontSize: "0.85rem", color: muted, lineHeight: 1.6, marginBottom: "1rem" }}>{p.desc}</p>
                    <div style={{ display: "flex", gap: 8 }}>
                      {[["View Details", true], ["GitHub", false]].map(([label, primary]) => (
                        <button key={label} style={{ flex: 1, padding: "0.55rem 0", borderRadius: 8, background: primary ? "linear-gradient(135deg,#3b82f6,#8b5cf6)" : glass, border: `1px solid ${primary ? "transparent" : glassBorder}`, color: primary ? "#fff" : muted, fontSize: "0.8rem", fontWeight: 500, cursor: "pointer", transition: "all .25s" }}
                          onMouseEnter={e => { if (!primary) { e.currentTarget.style.background = "#3b82f6"; e.currentTarget.style.color = "#fff"; } }}
                          onMouseLeave={e => { if (!primary) { e.currentTarget.style.background = glass; e.currentTarget.style.color = muted; } }}>
                          {label}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── LANGUAGES & INTERESTS ── */}
      <section style={{ padding: "7rem 5%", background: bg }}>
        <div style={{ maxWidth: 1100, margin: "0 auto", display: "grid", gridTemplateColumns: "1fr 1fr", gap: "5rem" }}>
          {/* Languages */}
          <div id="languages" className="reveal reveal-l">
            <div style={{ fontSize: "0.75rem", letterSpacing: 3, color: "#3b82f6", fontWeight: 600, textTransform: "uppercase", marginBottom: "0.8rem", display: "flex", alignItems: "center", gap: 8 }}>
              <span style={{ width: 24, height: 2, background: "#3b82f6", display: "inline-block", borderRadius: 2 }} /> Communication
            </div>
            <h2 style={{ fontFamily: "Syne, sans-serif", fontSize: "clamp(1.6rem,3vw,2.2rem)", fontWeight: 800, marginBottom: "2rem" }}>
              Languages <span style={{ background: "linear-gradient(135deg,#3b82f6,#8b5cf6)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>I Speak</span>
            </h2>
            <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap" }}>
              {[{ flag: "🇮🇳", name: "Tamil", level: "Native" }, { flag: "🇬🇧", name: "English", level: "Professional" }].map(l => (
                <div key={l.name} style={{ flex: 1, minWidth: 140, background: glass, border: `1px solid ${glassBorder}`, borderRadius: 16, padding: "1.8rem", textAlign: "center", backdropFilter: "blur(16px)", transition: "all .3s" }}
                  onMouseEnter={e => { e.currentTarget.style.borderColor = "#3b82f6"; e.currentTarget.style.transform = "translateY(-4px)"; }}
                  onMouseLeave={e => { e.currentTarget.style.borderColor = glassBorder; e.currentTarget.style.transform = "translateY(0)"; }}>
                  <div style={{ fontSize: "2.5rem", marginBottom: "0.8rem" }}>{l.flag}</div>
                  <div style={{ fontFamily: "Syne, sans-serif", fontWeight: 700, fontSize: "1.2rem", marginBottom: "0.3rem" }}>{l.name}</div>
                  <div style={{ fontSize: "0.8rem", color: "#3b82f6", fontWeight: 600 }}>{l.level}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Interests */}
          <div id="interests" className="reveal reveal-r">
            <div style={{ fontSize: "0.75rem", letterSpacing: 3, color: "#3b82f6", fontWeight: 600, textTransform: "uppercase", marginBottom: "0.8rem", display: "flex", alignItems: "center", gap: 8 }}>
              <span style={{ width: 24, height: 2, background: "#3b82f6", display: "inline-block", borderRadius: 2 }} /> Beyond Tech
            </div>
            <h2 style={{ fontFamily: "Syne, sans-serif", fontSize: "clamp(1.6rem,3vw,2.2rem)", fontWeight: 800, marginBottom: "2rem" }}>
              My <span style={{ background: "linear-gradient(135deg,#3b82f6,#8b5cf6)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>Interests</span>
            </h2>
            <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap" }}>
              {[{ icon: "🎤", name: "Singing" }, { icon: "💃", name: "Dancing" }, { icon: "🎮", name: "Gaming" }].map(it => (
                <div key={it.name} style={{ flex: 1, minWidth: 120, background: glass, border: `1px solid ${glassBorder}`, borderRadius: 16, padding: "2rem 1rem", textAlign: "center", backdropFilter: "blur(16px)", transition: "all .3s", cursor: "default" }}
                  onMouseEnter={e => { e.currentTarget.style.borderColor = "#8b5cf6"; e.currentTarget.style.transform = "translateY(-6px) scale(1.02)"; }}
                  onMouseLeave={e => { e.currentTarget.style.borderColor = glassBorder; e.currentTarget.style.transform = "translateY(0) scale(1)"; }}>
                  <div style={{ fontSize: "2.5rem", marginBottom: "0.8rem" }}>{it.icon}</div>
                  <div style={{ fontFamily: "Syne, sans-serif", fontWeight: 700, fontSize: "1rem" }}>{it.name}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── CONTACT ── */}
      <section id="contact" style={{ padding: "7rem 5%", background: bg2 }}>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <div style={{ marginBottom: "3.5rem" }} className="reveal">
            <div style={{ fontSize: "0.75rem", letterSpacing: 3, color: "#3b82f6", fontWeight: 600, textTransform: "uppercase", marginBottom: "0.8rem", display: "flex", alignItems: "center", gap: 8 }}>
              <span style={{ width: 24, height: 2, background: "#3b82f6", display: "inline-block", borderRadius: 2 }} /> Let's Connect
            </div>
            <h2 style={{ fontFamily: "Syne, sans-serif", fontSize: "clamp(2rem,4vw,3rem)", fontWeight: 800 }}>
              Get In <span style={{ background: "linear-gradient(135deg,#3b82f6,#8b5cf6)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>Touch</span>
            </h2>
            <p style={{ color: muted, marginTop: "0.8rem", maxWidth: 500 }}>Open to internships, collaborations, and new opportunities. Let's build something great together!</p>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1.4fr", gap: "4rem", alignItems: "start" }}>
            {/* Info */}
            <div className="reveal reveal-l">
              <h3 style={{ fontFamily: "Syne, sans-serif", fontWeight: 700, fontSize: "1.4rem", marginBottom: "0.8rem" }}>Contact Information</h3>
              <p style={{ color: muted, fontSize: "0.93rem", marginBottom: "2rem" }}>Feel free to reach out anytime!</p>
              <div style={{ display: "flex", flexDirection: "column", gap: "1rem", marginBottom: "2rem" }}>
                {[
                  { icon: "✉️", label: "Email", val: "ktejaskuppusamy@gmail.com" },
                  { icon: "📱", label: "Phone", val: "+91 8754909334" },
                  { icon: "📍", label: "Location", val: "Tirupattur District, Tamil Nadu" },
                ].map(item => (
                  <div key={item.label} style={{ display: "flex", alignItems: "center", gap: "1rem", background: glass, border: `1px solid ${glassBorder}`, borderRadius: 12, padding: "1rem 1.2rem", backdropFilter: "blur(12px)", transition: "all .3s" }}
                    onMouseEnter={e => { e.currentTarget.style.borderColor = "#3b82f6"; e.currentTarget.style.transform = "translateX(4px)"; }}
                    onMouseLeave={e => { e.currentTarget.style.borderColor = glassBorder; e.currentTarget.style.transform = "translateX(0)"; }}>
                    <div style={{ width: 40, height: 40, borderRadius: 10, background: "linear-gradient(135deg,#3b82f6,#8b5cf6)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "0.95rem", flexShrink: 0 }}>{item.icon}</div>
                    <div>
                      <div style={{ fontSize: "0.72rem", color: muted, textTransform: "uppercase", letterSpacing: 1, marginBottom: 2 }}>{item.label}</div>
                      <div style={{ fontSize: "0.88rem" }}>{item.val}</div>
                    </div>
                  </div>
                ))}
              </div>
              <div style={{ display: "flex", gap: "0.8rem" }}>
                {[["🐱", "GitHub"], ["💼", "LinkedIn"], ["✉️", "Email"]].map(([icon, label]) => (
                  <button key={label} title={label} style={{ width: 44, height: 44, borderRadius: 12, background: glass, border: `1px solid ${glassBorder}`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: "1.1rem", cursor: "pointer", transition: "all .25s" }}
                    onMouseEnter={e => { e.currentTarget.style.background = "linear-gradient(135deg,#3b82f6,#8b5cf6)"; e.currentTarget.style.borderColor = "transparent"; e.currentTarget.style.transform = "translateY(-3px)"; }}
                    onMouseLeave={e => { e.currentTarget.style.background = glass; e.currentTarget.style.borderColor = glassBorder; e.currentTarget.style.transform = "translateY(0)"; }}>
                    {icon}
                  </button>
                ))}
              </div>
            </div>

            {/* Form */}
            <ContactForm dark={dark} glass={glass} glassBorder={glassBorder} text={text} muted={muted} />
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer style={{ textAlign: "center", padding: "2rem 5%", borderTop: `1px solid ${glassBorder}`, color: muted, fontSize: "0.85rem" }}>
        Crafted with ❤️ by <span style={{ background: "linear-gradient(135deg,#3b82f6,#8b5cf6)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", fontWeight: 600 }}>Tejas K</span> · Aspiring AI & Software Developer · Tamil Nadu, India
      </footer>

      {/* JARVIS CHATBOT */}
      <Chatbot dark={dark} />

      {/* Responsive styles */}
      <style>{`
        @media(max-width:900px){
          nav .desktop-nav{display:none!important}
          section[id="about"] > div,section[id="skills"] > div > div:last-child,section[id="contact"] > div > div:last-child{grid-template-columns:1fr!important}
          .hamburger{display:flex!important}
        }
        @media(max-width:700px){
          [style*="grid-template-columns: 1fr 1.2fr"],[style*="grid-template-columns: 1fr 1fr"],[style*="grid-template-columns: 1fr 1.4fr"]{grid-template-columns:1fr!important}
          [style*="grid-template-columns: 1fr 1fr"][data-stats]{grid-template-columns:1fr 1fr!important}
          .hamburger{display:flex!important}
        }
        .hamburger{display:none}
        @media(max-width:768px){.hamburger{display:flex!important}nav .desktop-nav{display:none!important}}
      `}</style>
    </div>
  );
}

function ContactForm({ dark, glass, glassBorder, text, muted }) {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [sent, setSent] = useState(false);

  const inputStyle = {
    width: "100%", background: glass, border: `1px solid ${glassBorder}`, borderRadius: 10,
    padding: "0.85rem 1rem", color: text, fontFamily: "'DM Sans', sans-serif", fontSize: "0.92rem",
    outline: "none", transition: "border-color .25s, box-shadow .25s",
  };

  const submit = () => {
    if (!form.name || !form.email || !form.message) { alert("Please fill in all fields."); return; }
    setSent(true);
    setForm({ name: "", email: "", message: "" });
    setTimeout(() => setSent(false), 4000);
  };

  return (
    <div className="reveal reveal-r" style={{ background: dark ? "rgba(13,18,32,0.8)" : "rgba(255,255,255,0.8)", border: `1px solid ${glassBorder}`, borderRadius: 16, padding: "2rem", backdropFilter: "blur(16px)" }}>
      {[["Your Name", "name", "text", "Enter your name"], ["Email Address", "email", "email", "your@email.com"]].map(([label, key, type, placeholder]) => (
        <div key={key} style={{ marginBottom: "1.3rem" }}>
          <label style={{ display: "block", fontSize: "0.82rem", fontWeight: 600, color: muted, marginBottom: "0.5rem", textTransform: "uppercase", letterSpacing: "0.5px" }}>{label}</label>
          <input type={type} value={form[key]} onChange={e => setForm(f => ({ ...f, [key]: e.target.value }))} placeholder={placeholder} style={inputStyle}
            onFocus={e => { e.target.style.borderColor = "#3b82f6"; e.target.style.boxShadow = "0 0 0 3px rgba(59,130,246,0.12)"; }}
            onBlur={e => { e.target.style.borderColor = glassBorder; e.target.style.boxShadow = "none"; }} />
        </div>
      ))}
      <div style={{ marginBottom: "1.3rem" }}>
        <label style={{ display: "block", fontSize: "0.82rem", fontWeight: 600, color: muted, marginBottom: "0.5rem", textTransform: "uppercase", letterSpacing: "0.5px" }}>Message</label>
        <textarea value={form.message} onChange={e => setForm(f => ({ ...f, message: e.target.value }))} placeholder="Tell me about your project or opportunity..." rows={4}
          style={{ ...inputStyle, resize: "vertical", minHeight: 110 }}
          onFocus={e => { e.target.style.borderColor = "#3b82f6"; e.target.style.boxShadow = "0 0 0 3px rgba(59,130,246,0.12)"; }}
          onBlur={e => { e.target.style.borderColor = glassBorder; e.target.style.boxShadow = "none"; }} />
      </div>
      <button onClick={submit} style={{ width: "100%", padding: "0.85rem", borderRadius: 100, background: "linear-gradient(135deg,#3b82f6,#8b5cf6)", border: "none", color: "#fff", fontWeight: 700, fontSize: "0.95rem", cursor: "pointer", transition: "transform .25s, box-shadow .25s", boxShadow: "0 4px 20px rgba(59,130,246,0.35)" }}
        onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-2px)"; e.currentTarget.style.boxShadow = "0 8px 30px rgba(59,130,246,0.5)"; }}
        onMouseLeave={e => { e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.boxShadow = "0 4px 20px rgba(59,130,246,0.35)"; }}>
        ✉️ Send Message
      </button>
      {sent && (
        <div style={{ marginTop: "0.8rem", padding: "0.7rem 1rem", borderRadius: 8, background: "rgba(34,197,94,0.1)", border: "1px solid rgba(34,197,94,0.25)", color: "#22c55e", fontSize: "0.85rem", animation: "fadeIn .4s both" }}>
          ✅ Message sent! I'll get back to you soon.
        </div>
      )}
    </div>
  );
}