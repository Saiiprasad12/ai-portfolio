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
      background: "#FFFFFF",
      border: "1px solid #E5E7EB",
      borderRadius: "14px",
      padding: "24px 20px",
      textAlign: "center",
      boxShadow: "0 1px 4px rgba(0,0,0,0.05)",
      opacity: visible ? 1 : 0,
      transform: visible ? "translateY(0)" : "translateY(12px)",
      transition: "opacity 0.5s ease, transform 0.5s ease",
    }}>
      <div style={{
        fontSize: "32px", fontWeight: "800",
        fontFamily: "'Playfair Display', serif",
        color: "#111827", lineHeight: 1,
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
      <div style={{ background: "#F3F4F6", borderRadius: "99px", height: "6px", overflow: "hidden" }}>
        <div style={{
          height: "100%",
          width: go ? `${level}%` : "0%",
          background: "linear-gradient(90deg, #0EA5E9, #8B5CF6)",
          borderRadius: "99px",
          transition: "width 1.3s cubic-bezier(0.4,0,0.2,1)",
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
        border: `1px solid ${hovered ? project.borderAccent : "#E5E7EB"}`,
        borderRadius: "16px",
        padding: "24px",
        transition: "all 0.25s ease",
        boxShadow: hovered ? `0 8px 30px ${project.accentColor}18` : "0 1px 4px rgba(0,0,0,0.05)",
        cursor: "default",
        display: "flex",
        flexDirection: "column",
        gap: "14px",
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
            background: "#F9FAFB", border: "1px solid #E5E7EB",
            color: "#6B7280", fontSize: "11px",
            padding: "3px 10px", borderRadius: "6px",
            fontFamily: "'DM Mono', monospace",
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
    <div style={{ minHeight: "100vh", background: "#F8FAFC", fontFamily: "'DM Sans', sans-serif", color: "#111827" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@600;700;800&family=DM+Mono:wght@400;500&family=DM+Sans:wght@300;400;500;600&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        body { background: #F8FAFC; }
      `}</style>

      {/* Top nav bar */}
      <nav style={{
        background: "rgba(255,255,255,0.85)",
        backdropFilter: "blur(12px)",
        borderBottom: "1px solid #E5E7EB",
        position: "sticky", top: 0, zIndex: 100,
      }}>
        <div style={{
          maxWidth: "1080px", margin: "0 auto",
          padding: "0 24px", height: "60px",
          display: "flex", alignItems: "center", justifyContent: "space-between",
        }}>
          <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
            <div style={{
              width: "32px", height: "32px", borderRadius: "8px",
              background: "linear-gradient(135deg, #0EA5E9, #8B5CF6)",
              display: "flex", alignItems: "center", justifyContent: "center",
            }}>
              <span style={{ color: "#fff", fontSize: "14px", fontWeight: "700" }}>AI</span>
            </div>
            <span style={{ fontWeight: "600", fontSize: "15px", color: "#111827" }}>Portfolio</span>
          </div>
          <div style={{ display: "flex", gap: "8px" }}>
            {["GitHub", "LinkedIn", "Resume"].map(l => (
              <a key={l} href="#" style={{
                fontSize: "13px", color: "#6B7280",
                textDecoration: "none", padding: "6px 14px",
                borderRadius: "8px", border: "1px solid #E5E7EB",
                background: "#fff", transition: "all 0.2s",
                fontWeight: "500",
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
              background: "#EFF6FF", border: "1px solid #BFDBFE",
              borderRadius: "99px", padding: "5px 14px", marginBottom: "16px",
            }}>
              <span style={{ width: "6px", height: "6px", background: "#10B981", borderRadius: "50%", display: "inline-block" }} />
              <span style={{ fontSize: "12px", color: "#1D4ED8", fontFamily: "'DM Mono', monospace" }}>Open to opportunities</span>
            </div>
            <h1 style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: "clamp(36px, 5vw, 54px)",
              fontWeight: "800",
              lineHeight: "1.1",
              color: "#111827",
              marginBottom: "16px",
            }}>
              AI Engineer &<br />
              <span style={{
                background: "linear-gradient(135deg, #0EA5E9, #8B5CF6)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}>ML Practitioner</span>
            </h1>
            <p style={{ fontSize: "16px", color: "#6B7280", lineHeight: "1.7", maxWidth: "480px" }}>
              I design and ship production-ready AI systems — from data pipelines to deployed models and polished user interfaces.
            </p>
          </div>

          {/* Avatar placeholder */}
          <div style={{
            width: "120px", height: "120px", borderRadius: "50%",
            background: "linear-gradient(135deg, #DBEAFE, #EDE9FE)",
            border: "3px solid #fff",
            boxShadow: "0 4px 24px rgba(139,92,246,0.15)",
            display: "flex", alignItems: "center", justifyContent: "center",
            fontSize: "40px",
          }}>
            👨‍💻
          </div>
        </div>

        {/* Stats */}
        <div style={{
          display: "grid", gridTemplateColumns: "repeat(4, 1fr)",
          gap: "12px", marginBottom: "40px",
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
          {tabs.map(t => (
            <button key={t} onClick={() => setTab(t)} style={{
              padding: "8px 22px",
              borderRadius: "8px",
              border: "none", cursor: "pointer",
              fontSize: "13px", fontWeight: "500",
              fontFamily: "'DM Sans', sans-serif",
              background: tab === t ? "#FFFFFF" : "transparent",
              color: tab === t ? "#111827" : "#9CA3AF",
              boxShadow: tab === t ? "0 1px 3px rgba(0,0,0,0.08)" : "none",
              transition: "all 0.2s",
              textTransform: "capitalize",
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
              background: "#FFFFFF", border: "1px solid #E5E7EB",
              borderRadius: "16px", padding: "28px",
              boxShadow: "0 1px 4px rgba(0,0,0,0.05)",
            }}>
              <h3 style={{
                fontFamily: "'Playfair Display', serif",
                fontSize: "18px", marginBottom: "24px", color: "#111827",
              }}>Core Competencies</h3>
              {skills.map((s, i) => <SkillBar key={s.name} {...s} delay={i * 80} />)}
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
              <div style={{
                background: "#FFFFFF", border: "1px solid #E5E7EB",
                borderRadius: "16px", padding: "28px",
                boxShadow: "0 1px 4px rgba(0,0,0,0.05)",
              }}>
                <h3 style={{
                  fontFamily: "'Playfair Display', serif",
                  fontSize: "18px", marginBottom: "18px", color: "#111827",
                }}>Tools & Frameworks</h3>
                <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
                  {tools.map(t => (
                    <span key={t} style={{
                      background: "#F9FAFB", border: "1px solid #E5E7EB",
                      color: "#374151", fontSize: "12px",
                      padding: "5px 12px", borderRadius: "8px",
                      fontFamily: "'DM Mono', monospace",
                    }}>{t}</span>
                  ))}
                </div>
              </div>

              <div style={{
                background: "linear-gradient(135deg, #EFF6FF, #FAF5FF)",
                border: "1px solid #C7D2FE",
                borderRadius: "16px", padding: "24px",
              }}>
                <div style={{
                  fontSize: "10px", fontFamily: "'DM Mono', monospace",
                  color: "#6366F1", letterSpacing: "0.1em",
                  textTransform: "uppercase", marginBottom: "8px",
                }}>Currently Exploring</div>
                <div style={{
                  fontFamily: "'Playfair Display', serif",
                  fontSize: "17px", fontWeight: "700",
                  color: "#1E1B4B", marginBottom: "8px",
                }}>Agentic AI & Multi-modal Models</div>
                <p style={{ fontSize: "13px", color: "#6B7280", lineHeight: "1.6" }}>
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
              background: "#FFFFFF", border: "1px solid #E5E7EB",
              borderRadius: "16px", padding: "32px",
              boxShadow: "0 1px 4px rgba(0,0,0,0.05)",
            }}>
              <h2 style={{
                fontFamily: "'Playfair Display', serif",
                fontSize: "22px", marginBottom: "16px", color: "#111827",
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

            <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
              {[
                { icon: "🔬", title: "Research-Driven", desc: "I follow and implement state-of-the-art ML papers, translating theory into working code.", accent: "#EFF6FF", border: "#BFDBFE" },
                { icon: "🛠️", title: "Full-Stack ML", desc: "From data pipelines and model training to REST APIs and polished front-ends.", accent: "#F0FDF4", border: "#A7F3D0" },
                { icon: "🌍", title: "Open Source", desc: "Active GitHub contributor with a focus on ML tooling, tutorials, and reusable components.", accent: "#FAF5FF", border: "#DDD6FE" },
                { icon: "📈", title: "Metrics-Focused", desc: "Every project is validated with rigorous benchmarks — accuracy, latency, and business impact.", accent: "#FFFBEB", border: "#FDE68A" },
              ].map(item => (
                <div key={item.title} style={{
                  background: item.accent,
                  border: `1px solid ${item.border}`,
                  borderRadius: "12px", padding: "18px 20px",
                  display: "flex", gap: "14px", alignItems: "flex-start",
                }}>
                  <span style={{ fontSize: "20px" }}>{item.icon}</span>
                  <div>
                    <div style={{ fontWeight: "600", fontSize: "14px", color: "#111827", marginBottom: "4px" }}>{item.title}</div>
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
          borderTop: "1px solid #E5E7EB",
          display: "flex", justifyContent: "space-between", alignItems: "center",
        }}>
          <span style={{ fontSize: "12px", color: "#9CA3AF", fontFamily: "'DM Mono', monospace" }}>
            Built with React · Powered by Claude API
          </span>
          <div style={{ display: "flex", gap: "16px" }}>
            {["GitHub", "LinkedIn", "Twitter"].map(l => (
              <a key={l} href="#" style={{
                fontSize: "12px", color: "#9CA3AF",
                textDecoration: "none", fontFamily: "'DM Mono', monospace",
                transition: "color 0.2s",
              }}>{l}</a>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
