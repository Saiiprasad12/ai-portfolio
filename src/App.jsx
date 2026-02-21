import { useState, useEffect } from "react";

const projects = [
  {
    id: 1,
    title: "Sentiment Analyzer",
    category: "Natural Language Processing",
    description:
      "Real-time sentiment analysis engine using transformer models. Processes customer reviews with high accuracy and sub-200ms latency.",
    tech: ["Python", "HuggingFace", "FastAPI", "React"],
    metrics: [
      { label: "Accuracy", value: "94%" },
      { label: "Latency", value: "120ms" },
      { label: "Dataset", value: "50K" },
    ],
    status: "Live",
    accentColor: "#0EA5E9",
    bgAccent: "#F0F9FF",
    borderAccent: "#BAE6FD",
  },
  {
    id: 2,
    title: "Vision Classifier",
    category: "Computer Vision",
    description:
      "CNN-based image classification with custom data augmentation, transfer learning from ResNet, deployed on GCP with auto-scaling.",
    tech: ["PyTorch", "OpenCV", "Docker", "GCP"],
    metrics: [
      { label: "Accuracy", value: "97%" },
      { label: "Latency", value: "45ms" },
      { label: "Dataset", value: "120K" },
    ],
    status: "Live",
    accentColor: "#10B981",
    bgAccent: "#F0FDF4",
    borderAccent: "#A7F3D0",
  },
  {
    id: 3,
    title: "RAG Chat Assistant",
    category: "LLM Application",
    description:
      "Context-aware chatbot built on Claude API with Retrieval-Augmented Generation, Pinecone vector search, and persistent memory.",
    tech: ["Claude API", "LangChain", "Next.js", "Pinecone"],
    metrics: [
      { label: "Accuracy", value: "91%" },
      { label: "Response", value: "~800ms" },
      { label: "Docs", value: "10K+" },
    ],
    status: "Beta",
    accentColor: "#8B5CF6",
    bgAccent: "#FAF5FF",
    borderAccent: "#DDD6FE",
  },
  {
    id: 4,
    title: "Anomaly Detector",
    category: "Time Series · MLOps",
    description:
      "Unsupervised anomaly detection for financial time-series data combining isolation forests with an LSTM-based sequence model.",
    tech: ["Scikit-learn", "TensorFlow", "Plotly", "AWS"],
    metrics: [
      { label: "Precision", value: "89%" },
      { label: "Latency", value: "30ms" },
      { label: "Records", value: "2M+" },
    ],
    status: "In Dev",
    accentColor: "#F59E0B",
    bgAccent: "#FFFBEB",
    borderAccent: "#FDE68A",
  },
];

const skills = [
  { name: "Python & ML Ecosystem", level: 95 },
  { name: "Deep Learning (PyTorch / TF)", level: 87 },
  { name: "NLP & Large Language Models", level: 90 },
  { name: "React & Frontend Engineering", level: 88 },
  { name: "MLOps & Cloud (AWS / GCP)", level: 79 },
  { name: "Data Engineering & Pipelines", level: 83 },
];

const tools = [
  "PyTorch", "TensorFlow", "HuggingFace", "LangChain",
  "OpenCV", "Scikit-learn", "React", "Next.js",
  "FastAPI", "Docker", "AWS", "GCP",
  "Pinecone", "PostgreSQL", "Git", "Jupyter",
];

const stats = [
  { label: "Projects Shipped", value: 12 },
  { label: "Models Deployed", value: 8 },
  { label: "Avg. Accuracy", value: 92, suffix: "%" },
  { label: "GitHub Stars", value: 340, suffix: "+" },
];

const socialLinks = {
  GitHub: "https://github.com/Saiiprasad12",
  LinkedIn:"https://www.linkedin.com/in/sai-prasad-2056aa182/",
  Twitter: "https://twitter.com/your-handle",
  Resume: "https://your-resume-url.com",
};

function useCountUp(target, duration = 1600) {
  const [val, setVal] = useState(0);
  useEffect(() => {
    let raf;
    const start = performance.now();
    function tick(now) {
      const progress = Math.min((now - start) / duration, 1);
      const ease = 1 - Math.pow(1 - progress, 3);
      setVal(Math.round(ease * target));
      if (progress < 1) raf = requestAnimationFrame(tick);
    }
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [target, duration]);
  return val;
}

function StatCard({ label, value, suffix = "", delay }) {
  const count = useCountUp(value, 1400);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setVisible(true), delay);
    return () => clearTimeout(t);
  }, [delay]);
  return (
    <div style={{
      background: "linear-gradient(135deg, #FFFFFF 0%, #F0F9FF 100%)",
      border: "2px solid",
      borderColor: "#BAE6FD",
      borderRadius: "16px",
      padding: "28px 24px",
      textAlign: "center",
      boxShadow: "0 12px 40px rgba(14, 165, 233, 0.25), 0 4px 12px rgba(0,0,0,0.08)",
      opacity: visible ? 1 : 0,
      transform: visible ? "translateY(0)" : "translateY(12px)",
      transition: "opacity 0.5s ease, transform 0.5s ease",
    }}>
      <div style={{
        fontSize: "40px", fontWeight: "900",
        fontFamily: "'Playfair Display', serif",
        background: "linear-gradient(135deg, #0EA5E9, #8B5CF6)",
        WebkitBackgroundClip: "text",
        WebkitTextFillColor: "transparent",
        lineHeight: 1,
      }}>
        {count}{suffix}
      </div>
      <div style={{
        fontSize: "12px", color: "#9CA3AF",
        fontFamily: "'DM Mono', monospace",
        marginTop: "6px", letterSpacing: "0.05em",
        textTransform: "uppercase",
      }}>{label}</div>
    </div>
  );
}

function SkillBar({ name, level, delay }) {
  const [go, setGo] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setGo(true), delay);
    return () => clearTimeout(t);
  }, [delay]);
  return (
    <div style={{ marginBottom: "20px" }}>
      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "8px" }}>
        <span style={{ fontSize: "13px", color: "#374151", fontWeight: "500" }}>{name}</span>
        <span style={{ fontSize: "12px", color: "#6B7280", fontFamily: "'DM Mono', monospace" }}>{level}%</span>
      </div>
      <div style={{ background: "linear-gradient(90deg, #E0F2FE, #F0FDFF)", borderRadius: "99px", height: "8px", overflow: "hidden", border: "1px solid #BAE6FD" }}>
        <div style={{
          height: "100%",
          width: go ? `${level}%` : "0%",
          background: "linear-gradient(90deg, #0EA5E9, #06B6D4, #8B5CF6)",
          borderRadius: "99px",
          transition: "width 1.3s cubic-bezier(0.4,0,0.2,1)",
          boxShadow: "0 0 10px rgba(14,165,233,0.5)",
        }} />
      </div>
    </div>
  );
}

function StatusBadge({ status }) {
  const map = {
    Live: { bg: "#ECFDF5", color: "#059669", dot: "#10B981" },
    Beta: { bg: "#FAF5FF", color: "#7C3AED", dot: "#8B5CF6" },
    "In Dev": { bg: "#FFFBEB", color: "#B45309", dot: "#F59E0B" },
  };
  const s = map[status] || map["Beta"];
  return (
    <span style={{
      display: "inline-flex", alignItems: "center", gap: "5px",
      background: s.bg, color: s.color,
      fontSize: "11px", fontFamily: "'DM Mono', monospace",
      padding: "3px 10px", borderRadius: "99px",
      fontWeight: "500",
    }}>
      <span style={{ width: "5px", height: "5px", borderRadius: "50%", background: s.dot, display: "inline-block" }} />
      {status}
    </span>
  );
}

function ProjectCard({ project }) {
  const [hovered, setHovered] = useState(false);
  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        background: hovered ? project.bgAccent : "#FFFFFF",
        border: `3px solid ${hovered ? project.accentColor : "#E5E7EB"}`,
        borderRadius: "20px",
        padding: "28px",
        transition: "all 0.3s ease",
        boxShadow: hovered ? `0 20px 50px ${project.accentColor}35, 0 8px 20px rgba(0,0,0,0.12)` : "0 8px 25px rgba(0,0,0,0.1), 0 2px 8px rgba(0,0,0,0.06)",
        cursor: "pointer",
        display: "flex",
        flexDirection: "column",
        gap: "16px",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Top row */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
        <div>
          <div style={{
            fontSize: "10px", fontFamily: "'DM Mono', monospace",
            color: project.accentColor, letterSpacing: "0.1em",
            textTransform: "uppercase", marginBottom: "4px",
          }}>{project.category}</div>
          <h3 style={{
            fontFamily: "'Playfair Display', serif",
            fontSize: "18px", fontWeight: "700",
            color: "#111827", margin: 0,
          }}>{project.title}</h3>
        </div>
        <StatusBadge status={project.status} />
      </div>

      {/* Description */}
      <p style={{ fontSize: "13px", color: "#6B7280", lineHeight: "1.7", margin: 0 }}>
        {project.description}
      </p>

      {/* Metrics */}
      <div style={{
        display: "flex", gap: "20px",
        padding: "12px 0",
        borderTop: `1px solid ${project.borderAccent}`,
        borderBottom: `1px solid ${project.borderAccent}`,
      }}>
        {project.metrics.map(m => (
          <div key={m.label}>
            <div style={{ fontSize: "16px", fontWeight: "700", color: project.accentColor, fontFamily: "'Playfair Display', serif" }}>{m.value}</div>
            <div style={{ fontSize: "10px", color: "#9CA3AF", fontFamily: "'DM Mono', monospace", textTransform: "uppercase", marginTop: "2px" }}>{m.label}</div>
          </div>
        ))}
      </div>

      {/* Tech tags */}
      <div style={{ display: "flex", flexWrap: "wrap", gap: "6px" }}>
        {project.tech.map(t => (
          <span key={t} style={{
            background: project.accentColor + "10",
            border: `1.5px solid ${project.accentColor}40`,
            color: project.accentColor,
            fontSize: "11px",
            padding: "5px 12px",
            borderRadius: "8px",
            fontFamily: "'DM Mono', monospace",
            fontWeight: "600",
            transition: "all 0.2s",
            cursor: "pointer",
          }}>{t}</span>
        ))}
      </div>
    </div>
  );
}

export default function Portfolio() {
  const [tab, setTab] = useState("projects");
  const [headerVisible, setHeaderVisible] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setHeaderVisible(true), 100);
    return () => clearTimeout(t);
  }, []);

  const tabs = ["projects", "skills", "about"];

  return (
    <div style={{ minHeight: "100vh", background: "linear-gradient(135deg, #F0F9FF 0%, #E0F2FE 50%, #DBEAFE 100%)", fontFamily: "'DM Sans', sans-serif", color: "#111827" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@600;700;800&family=DM+Mono:wght@400;500&family=DM+Sans:wght@300;400;500;600&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        body { background: #F8FAFC; }
      `}</style>

      {/* Top nav bar */}
      <nav style={{
        background: "linear-gradient(135deg, rgba(255,255,255,0.95) 0%, rgba(240,245,255,0.9) 100%)",
        backdropFilter: "blur(12px)",
        borderBottom: "2px solid",
        borderImage: "linear-gradient(90deg, #0EA5E9, #8B5CF6, #EC4899) 1",
        position: "sticky", top: 0, zIndex: 100,
        boxShadow: "0 8px 32px rgba(14, 165, 233, 0.15), 0 2px 8px rgba(0,0,0,0.1)",
      }}>
        <div style={{
          maxWidth: "1080px", margin: "0 auto",
          padding: "0 24px", height: "60px",
          display: "flex", alignItems: "center", justifyContent: "space-between",
        }}>
          <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
            <div style={{
              width: "40px", height: "40px", borderRadius: "10px",
              background: "linear-gradient(135deg, #0EA5E9 0%, #8B5CF6 50%, #EC4899 100%)",
              display: "flex", alignItems: "center", justifyContent: "center",
              boxShadow: "0 4px 15px rgba(139, 92, 246, 0.4)",
              fontWeight: "700",
            }}>
              <span style={{ color: "#fff", fontSize: "16px", fontWeight: "800" }}>AI</span>
            </div>
            <span style={{ fontWeight: "600", fontSize: "15px", color: "#111827" }}>Portfolio</span>
          </div>
          <div style={{ display: "flex", gap: "8px" }}>
            {["GitHub", "LinkedIn", "Resume"].map(l => (
              <a key={l} href={socialLinks[l]} style={{
                fontSize: "13px", color: "#6B7280",
                textDecoration: "none", padding: "6px 16px",
                borderRadius: "20px", border: "2px solid",
                borderColor: l === "GitHub" ? "#0EA5E9" : l === "LinkedIn" ? "#8B5CF6" : "#EC4899",
                background: "#fff", transition: "all 0.3s",
                fontWeight: "600",
                cursor: "pointer",
              }}>{l}</a>
            ))}
          </div>
        </div>
      </nav>

      <div style={{ maxWidth: "1080px", margin: "0 auto", padding: "48px 24px" }}>

        {/* Hero */}
        <div style={{
          display: "grid", gridTemplateColumns: "1fr auto",
          gap: "32px", alignItems: "center",
          marginBottom: "48px",
          opacity: headerVisible ? 1 : 0,
          transform: headerVisible ? "translateY(0)" : "translateY(16px)",
          transition: "opacity 0.6s ease, transform 0.6s ease",
        }}>
          <div>
            <div style={{
              display: "inline-flex", alignItems: "center", gap: "6px",
              background: "linear-gradient(135deg, #EFF6FF, #F3E8FF)",
              border: "2px solid #8B5CF6",
              borderRadius: "99px", padding: "6px 16px", marginBottom: "16px",
              boxShadow: "0 4px 15px rgba(139, 92, 246, 0.2)",
            }}>
              <span style={{ width: "8px", height: "8px", background: "linear-gradient(135deg, #10B981, #06B6D4)", borderRadius: "50%", display: "inline-block", animation: "pulse 2s infinite" }} />
              <span style={{ fontSize: "12px", color: "#7C3AED", fontFamily: "'DM Mono', monospace", fontWeight: "600" }}>Open to opportunities</span>
            </div>
            <h1 style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: "clamp(36px, 5vw, 54px)",
              fontWeight: "800",
              lineHeight: "1.1",
              color: "#111827",
              marginBottom: "16px",
            }}>
              AI Engineer <br />
              <span style={{
                background: "linear-gradient(135deg, #0EA5E9 0%, #8B5CF6 50%, #EC4899 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                fontSize: "clamp(40px, 5.5vw, 60px)",
              }}></span>
            </h1>
            <p style={{ fontSize: "16px", color: "#6B7280", lineHeight: "1.7", maxWidth: "480px" }}>
              I design and ship production-ready AI systems — from data pipelines to deployed models and polished user interfaces.
            </p>
          </div>

          {/* Avatar placeholder */}
          <img 
            src="/dp.jpg" 
            alt="Profile" 
            style={{
              width: "120px", height: "120px", borderRadius: "50%",
              border: "3px solid #fff",
              boxShadow: "0 4px 24px rgba(139,92,246,0.15)",
              objectFit: "cover",
            }}
          />
        </div>

        {/* Stats */}
        <div style={{
          display: "grid", gridTemplateColumns: "repeat(4, 1fr)",
          gap: "16px", marginBottom: "40px",
        }}>
          {stats.map((s, i) => (
            <StatCard key={s.label} {...s} delay={i * 100} />
          ))}
        </div>

        {/* Tabs */}
        <div style={{
          display: "flex", gap: "2px",
          background: "#F3F4F6",
          borderRadius: "10px", padding: "4px",
          width: "fit-content", marginBottom: "28px",
        }}>
          {tabs.map((t, i) => (
            <button key={t} onClick={() => setTab(t)} style={{
              padding: "8px 24px",
              borderRadius: "10px",
              border: "none", cursor: "pointer",
              fontSize: "13px", fontWeight: "600",
              fontFamily: "'DM Sans', sans-serif",
              background: tab === t ? "linear-gradient(135deg, #FFFFFF, #F0F9FF)" : "transparent",
              color: tab === t ? (i === 0 ? "#0EA5E9" : i === 1 ? "#8B5CF6" : "#EC4899") : "#9CA3AF",
              boxShadow: tab === t ? `0 4px 15px rgba(${i === 0 ? "14,165,233" : i === 1 ? "139,92,246" : "236,72,153"}, 0.2)` : "none",
              transition: "all 0.3s",
              textTransform: "capitalize",
              border: tab === t ? `2px solid ${["#0EA5E9", "#8B5CF6", "#EC4899"][i]}` : "none",
            }}>{t}</button>
          ))}
        </div>

        {/* Projects */}
        {tab === "projects" && (
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px" }}>
            {projects.map(p => <ProjectCard key={p.id} project={p} />)}
          </div>
        )}

        {/* Skills */}
        {tab === "skills" && (
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "20px" }}>
            <div style={{
              background: "linear-gradient(135deg, #ffffff 0%, #f0f9ff 100%)",
              border: "2px solid #BAE6FD",
              borderRadius: "16px", padding: "28px",
              boxShadow: "0 12px 35px rgba(14, 165, 233, 0.2), 0 4px 12px rgba(0,0,0,0.08)",
            }}>
              <h3 style={{
                fontFamily: "'Playfair Display', serif",
                fontSize: "18px", marginBottom: "24px", color: "#111827",
              }}>Core Competencies</h3>
              {skills.map((s, i) => <SkillBar key={s.name} {...s} delay={i * 80} />)}
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
              <div style={{
                background: "linear-gradient(135deg, #F0F9FF 0%, #F5F3FF 100%)",
                border: "2px solid #C7D2FE",
                borderRadius: "16px", padding: "28px",
                boxShadow: "0 12px 35px rgba(139, 92, 246, 0.2), 0 4px 12px rgba(0,0,0,0.08)",
              }}>
                <h3 style={{
                  fontFamily: "'Playfair Display', serif",
                  fontSize: "18px", marginBottom: "18px",
                  background: "linear-gradient(135deg, #0EA5E9, #8B5CF6)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                }}>Tools & Frameworks</h3>
                <div style={{ display: "flex", flexWrap: "wrap", gap: "10px" }}>
                  {tools.map((t, i) => (
                    <span key={t} style={{
                      background: ["#EFF6FF", "#F5F3FF", "#FCE7F3"][i % 3],
                      border: `2px solid ${["#BFDBFE", "#DDD6FE", "#FBCFE8"][i % 3]}`,
                      color: ["#0EA5E9", "#8B5CF6", "#EC4899"][i % 3],
                      fontSize: "12px",
                      padding: "6px 14px",
                      borderRadius: "10px",
                      fontFamily: "'DM Mono', monospace",
                      fontWeight: "600",
                      cursor: "pointer",
                      transition: "all 0.2s",
                    }}>{t}</span>
                  ))}
                </div>
              </div>

              <div style={{
                background: "linear-gradient(135deg, #FEF3C7 0%, #F5F3FF 100%)",
                border: "2px solid #FCD34D",
                borderRadius: "16px", padding: "24px",
                boxShadow: "0 12px 35px rgba(251, 146, 60, 0.25), 0 4px 12px rgba(0,0,0,0.08)",
              }}>
                <div style={{
                  fontSize: "11px", fontFamily: "'DM Mono', monospace",
                  color: "#F59E0B", letterSpacing: "0.1em",
                  textTransform: "uppercase", marginBottom: "10px",
                  fontWeight: "700",
                }}>✨ Currently Exploring</div>
                <div style={{
                  fontFamily: "'Playfair Display', serif",
                  fontSize: "19px", fontWeight: "800",
                  background: "linear-gradient(135deg, #F59E0B, #EC4899)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  marginBottom: "8px",
                }}>Agentic AI & Multi-modal Models</div>
                <p style={{ fontSize: "13px", color: "#6B7280", lineHeight: "1.6", margin: 0 }}>
                  Exploring autonomous agent frameworks, tool-use in LLMs, and vision-language model fine-tuning.
                </p>
              </div>
            </div>
          </div>
        )}

        {/* About */}
        {tab === "about" && (
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px" }}>
            <div style={{
              background: "linear-gradient(135deg, #FFFFFF 0%, #F0F9FF 100%)",
              border: "2px solid #BAE6FD",
              borderRadius: "16px", padding: "32px",
              boxShadow: "0 12px 35px rgba(14, 165, 233, 0.2), 0 4px 12px rgba(0,0,0,0.08)",
            }}>
              <h2 style={{
                fontFamily: "'Playfair Display', serif",
                fontSize: "24px", marginBottom: "16px",
                background: "linear-gradient(135deg, #0EA5E9, #8B5CF6)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                fontWeight: "800",
              }}>About Me</h2>
              <p style={{ fontSize: "14px", color: "#6B7280", lineHeight: "1.8", marginBottom: "14px" }}>
                I'm an AI Engineer passionate about turning research ideas into real-world, scalable applications. I specialize in the full ML lifecycle — data, modeling, evaluation, and deployment.
              </p>
              <p style={{ fontSize: "14px", color: "#6B7280", lineHeight: "1.8", marginBottom: "14px" }}>
                My work spans NLP, computer vision, and LLM-powered apps, with a strong emphasis on code quality, measurable results, and great developer experience.
              </p>
              <p style={{ fontSize: "14px", color: "#6B7280", lineHeight: "1.8" }}>
                I actively contribute to open source, write technical articles, and enjoy sharing what I learn along the way.
              </p>
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
              {[
                { icon: "🔬", title: "Research-Driven", desc: "I follow and implement state-of-the-art ML papers, translating theory into working code.", accent: "linear-gradient(135deg, #EFF6FF, #F0F9FF)", border: "#0EA5E9", color: "#0EA5E9" },
                { icon: "🛠️", title: "Full-Stack ML", desc: "From data pipelines and model training to REST APIs and polished front-ends.", accent: "linear-gradient(135deg, #F0FDF4, #ECFDF5)", border: "#10B981", color: "#10B981" },
                { icon: "🌍", title: "Open Source", desc: "Active GitHub contributor with a focus on ML tooling, tutorials, and reusable components.", accent: "linear-gradient(135deg, #FAF5FF, #F5F3FF)", border: "#8B5CF6", color: "#8B5CF6" },
                { icon: "📈", title: "Metrics-Focused", desc: "Every project is validated with rigorous benchmarks — accuracy, latency, and business impact.", accent: "linear-gradient(135deg, #FFFBEB, #FEF3C7)", border: "#F59E0B", color: "#F59E0B" },
              ].map(item => (
                <div key={item.title} style={{
                  background: item.accent,
                  border: `2px solid ${item.border}40`,
                  borderRadius: "14px", padding: "20px 24px",
                  display: "flex", gap: "16px", alignItems: "flex-start",
                  boxShadow: `0 10px 30px ${item.color}25, 0 4px 10px rgba(0,0,0,0.08)`,
                  transition: "all 0.3s",
                  cursor: "pointer",
                }}>
                  <span style={{ fontSize: "24px" }}>{item.icon}</span>
                  <div>
                    <div style={{ fontWeight: "700", fontSize: "15px", color: item.color, marginBottom: "4px" }}>{item.title}</div>
                    <div style={{ fontSize: "13px", color: "#6B7280", lineHeight: "1.6" }}>{item.desc}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Footer */}
        <div style={{
          marginTop: "56px", paddingTop: "24px",
          borderTop: "2px solid",
          borderImage: "linear-gradient(90deg, #0EA5E9, #8B5CF6, #EC4899) 1",
          display: "flex", justifyContent: "space-between", alignItems: "center",
        }}>
          <span style={{ fontSize: "12px", color: "#6B7280", fontFamily: "'DM Mono', monospace", fontWeight: "500" }}>
            ✨ Built with React · Powered by Claude API
          </span>
          <div style={{ display: "flex", gap: "20px" }}>
            {["GitHub", "LinkedIn", "Twitter"].map(l => (
              <a key={l} href={socialLinks[l]} style={{
                fontSize: "12px", color: "#6B7280",
                textDecoration: "none", fontFamily: "'DM Mono', monospace",
                transition: "all 0.3s",
                fontWeight: "600",
                padding: "4px 8px",
                borderRadius: "6px",
              }} onMouseEnter={(e) => {
                e.target.style.color = ["#0EA5E9", "#8B5CF6", "#EC4899"][["GitHub", "LinkedIn", "Twitter"].indexOf(l)];
                e.target.style.background = ["#EFF6FF", "#F5F3FF", "#FCE7F3"][["GitHub", "LinkedIn", "Twitter"].indexOf(l)];
              }} onMouseLeave={(e) => {
                e.target.style.color = "#6B7280";
                e.target.style.background = "transparent";
              }}>{l}</a>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
