"use client"

import type React from "react"
import { useState } from "react"
import { useRouter } from "next/navigation"
import { Mail, Lock, Eye, EyeOff, ArrowRight, Star, Shield, Clock } from "lucide-react"

export default function AdminLogin() {
  const router = useRouter()
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [showPassword, setShowPassword] = useState(false)
  const [error, setError] = useState("")
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState(false)

const handleLogin = async (e: React.FormEvent) => {
  e.preventDefault();
  setError("");
  setLoading(true);

  try {
    const res = await fetch("/api/admin-login", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        email,
        password,
      }),
    });

    const data = await res.json();

    if (!res.ok) {
      throw new Error(data.message || "Login failed");
    }

    // ✅ Success
    setSuccess(true);

    // Store user data
    localStorage.setItem("adminToken", "authenticated"); // simple flag
    localStorage.setItem("adminEmail", data.data.email);
    localStorage.setItem("adminName", data.data.name);
    localStorage.setItem("adminRole", data.data.role);
    localStorage.setItem("adminId", data.data._id);

    // Redirect
    setTimeout(() => router.push("/admin"), 1000);

  } catch (err: any) {
    setError(err.message || "Something went wrong");
  }

  setLoading(false);
};

  return (
    <div className="flex min-h-screen w-full">
      <style>{`
        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(20px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        @keyframes slideRight {
          from { opacity: 0; transform: translateX(-24px); }
          to   { opacity: 1; transform: translateX(0); }
        }
        @keyframes slideLeft {
          from { opacity: 0; transform: translateX(24px); }
          to   { opacity: 1; transform: translateX(0); }
        }
        @keyframes orbit1 {
          from { transform: rotate(0deg) translateX(56px) rotate(0deg); }
          to   { transform: rotate(360deg) translateX(56px) rotate(-360deg); }
        }
        @keyframes orbit2 {
          from { transform: rotate(0deg) translateX(56px) rotate(0deg); }
          to   { transform: rotate(-360deg) translateX(56px) rotate(360deg); }
        }
        @keyframes orbit3 {
          from { transform: rotate(180deg) translateX(56px) rotate(-180deg); }
          to   { transform: rotate(540deg) translateX(56px) rotate(-540deg); }
        }
        @keyframes floatA {
          0%,100% { transform: translateY(0) rotate(0deg); }
          50%     { transform: translateY(-10px) rotate(2deg); }
        }
        @keyframes floatB {
          0%,100% { transform: translateY(0); }
          50%     { transform: translateY(9px); }
        }
        @keyframes spin {
          to { transform: rotate(360deg); }
        }
        @keyframes shake {
          0%,100% { transform: translateX(0); }
          20%     { transform: translateX(-5px); }
          40%     { transform: translateX(5px); }
          60%     { transform: translateX(-3px); }
          80%     { transform: translateX(3px); }
        }
        @keyframes scaleIn {
          from { opacity: 0; transform: scale(0.7); }
          to   { opacity: 1; transform: scale(1); }
        }
        .anim-slide-right { animation: slideRight 0.65s cubic-bezier(.22,.8,.36,1) both; }
        .anim-slide-left  { animation: slideLeft  0.65s cubic-bezier(.22,.8,.36,1) both; }
        .anim-fade-up-1   { animation: fadeUp 0.5s 0.15s both; }
        .anim-fade-up-2   { animation: fadeUp 0.5s 0.25s both; }
        .anim-fade-up-3   { animation: fadeUp 0.5s 0.33s both; }
        .anim-fade-up-4   { animation: fadeUp 0.5s 0.40s both; }
        .anim-fade-up-5   { animation: fadeUp 0.5s 0.47s both; }
        .anim-scale-in    { animation: scaleIn 0.4s cubic-bezier(.22,.8,.36,1) both; }
        .orb1 { animation: orbit1 5s linear infinite; }
        .orb2 { animation: orbit2 7s linear infinite; }
        .orb3 { animation: orbit3 9s 1s linear infinite; }
        .float-a { animation: floatA 4s ease-in-out infinite; }
        .float-b { animation: floatB 3.5s ease-in-out infinite; }
        .float-c { animation: floatA 5s 0.5s ease-in-out infinite; }
        .float-d { animation: floatB 4.5s 1s ease-in-out infinite; }
        .spinner {
          width: 16px; height: 16px;
          border: 2px solid rgba(238,237,254,0.3);
          border-top-color: #EEEDFE;
          border-radius: 50%;
          animation: spin 0.7s linear infinite;
          flex-shrink: 0;
        }
        .error-shake { animation: shake 0.4s ease both; }
        .field-input {
          width: 100%; box-sizing: border-box;
          padding: 12px 12px 12px 42px;
          font-size: 14px;
          border-radius: 10px;
          border: 1px solid rgba(83,74,183,0.2);
          background: #f7f6ff;
          color: #1a1730;
          outline: none;
          transition: border-color 0.18s, box-shadow 0.18s;
        }
        .field-input:focus {
          border-color: #534AB7;
          box-shadow: 0 0 0 3px rgba(83,74,183,0.12);
          background: #fff;
        }
        .field-input::placeholder { color: #b0abcc; }
        .submit-btn {
          width: 100%; padding: 13px;
          font-size: 14px; font-weight: 500;
          background: #534AB7; color: #EEEDFE;
          border: none; border-radius: 10px;
          cursor: pointer;
          display: flex; align-items: center; justify-content: center; gap: 8px;
          transition: background 0.15s, transform 0.1s;
          letter-spacing: 0.01em;
        }
        .submit-btn:hover:not(:disabled) { background: #3C3489; }
        .submit-btn:active:not(:disabled) { transform: scale(0.98); }
        .submit-btn:disabled { opacity: 0.6; cursor: not-allowed; }
        .autofill-btn {
          font-size: 12px; color: #7F77DD;
          background: none; border: none; cursor: pointer; padding: 0;
          transition: color 0.15s;
        }
        .autofill-btn:hover { color: #534AB7; }
        .eye-btn {
          position: absolute; right: 12px; top: 50%; transform: translateY(-50%);
          background: none; border: none; cursor: pointer; padding: 4px;
          color: #b0abcc; transition: color 0.15s;
          display: flex; align-items: center;
        }
        .eye-btn:hover { color: #534AB7; }
        .grid-bg {
          position: absolute; inset: 0; opacity: 0.045;
          background-image:
            linear-gradient(rgba(255,255,255,.7) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,.7) 1px, transparent 1px);
          background-size: 32px 32px;
          pointer-events: none;
        }
      `}</style>

      {/* ── LEFT PANEL ── */}
      <div
        className="anim-slide-right"
        style={{
          width: "50%",
          minHeight: "100vh",
          background: "#26215C",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "3rem 3.5rem",
          position: "relative",
          overflow: "hidden",
        }}
      >
        <div className="grid-bg" />

        {/* top: logo + tagline */}
        <div className="anim-fade-up-1" style={{ position: "relative" }}>
          <div
            style={{
              display: "inline-flex", alignItems: "center", gap: 8,
              background: "rgba(255,255,255,0.08)",
              border: "0.5px solid rgba(255,255,255,0.15)",
              borderRadius: 24, padding: "5px 14px",
              fontSize: 12, color: "#CECBF6", marginBottom: "1.8rem",
            }}
          >
            <span style={{ width: 7, height: 7, borderRadius: "50%", background: "#9FE1CB", display: "inline-block" }} />
            AH Admin Portal
          </div>
          <p style={{ fontSize: 36, fontWeight: 500, color: "#fff", margin: "0 0 14px", lineHeight: 1.2 }}>
            Manage everything<br />from one place
          </p>
          <p style={{ fontSize: 15, color: "#AFA9EC", margin: 0, lineHeight: 1.7, maxWidth: 320 }}>
            A powerful dashboard built for modern teams. Secure, fast, and always available.
          </p>
        </div>

        {/* center: orbit art + floating cards */}
        <div
          style={{
            flex: 1,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            gap: 20,
            padding: "2.5rem 0",
            position: "relative",
          }}
        >
          <div style={{ display: "flex", gap: 14, justifyContent: "center" }}>
            <MetricCard label="Active users" value="2,847" cls="float-a" />
            <MetricCard label="Uptime" value="99.9%" cls="float-c" />
          </div>

          <div style={{ position: "relative", width: 160, height: 160 }}>
            <div style={{ position: "absolute", inset: 0, borderRadius: "50%", border: "1px solid rgba(175,169,236,0.2)" }} />
            <div style={{ position: "absolute", inset: 20, borderRadius: "50%", border: "1px solid rgba(175,169,236,0.12)" }} />
            <div
              className="orb1"
              style={{ position: "absolute", top: "50%", left: "50%", width: 14, height: 14, borderRadius: "50%", background: "#9FE1CB", marginTop: -7, marginLeft: -7, transformOrigin: "0 0" }}
            />
            <div
              className="orb2"
              style={{ position: "absolute", top: "50%", left: "50%", width: 11, height: 11, borderRadius: "50%", background: "#F4C0D1", marginTop: -5.5, marginLeft: -5.5, transformOrigin: "0 0" }}
            />
            <div
              className="orb3"
              style={{ position: "absolute", top: "50%", left: "50%", width: 9, height: 9, borderRadius: "50%", background: "#FAC775", marginTop: -4.5, marginLeft: -4.5, transformOrigin: "0 0" }}
            />
            <div
              style={{
                position: "absolute", inset: 44, borderRadius: "50%",
                background: "#3C3489", border: "0.5px solid #534AB7",
                display: "flex", alignItems: "center", justifyContent: "center",
                fontSize: 22, fontWeight: 500, color: "#EEEDFE",
              }}
            >
              AH
            </div>
          </div>

          <div style={{ display: "flex", gap: 14, justifyContent: "center" }}>
            <MetricCard label="Requests today" value="14.2k" cls="float-b" />
            <MetricCard label="Response" value="48 ms" cls="float-d" />
          </div>
        </div>

        {/* bottom: feature list */}
        <div className="anim-fade-up-2" style={{ position: "relative" }}>
          {[
            { icon: <Star size={13} color="#9FE1CB" />, text: "Role-based access control" },
            { icon: <Shield size={13} color="#9FE1CB" />, text: "End-to-end encryption" },
            { icon: <Clock size={13} color="#9FE1CB" />, text: "Real-time audit logs" },
          ].map((f) => (
            <div key={f.text} style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 12 }}>
              <div
                style={{
                  width: 26, height: 26, borderRadius: 7,
                  background: "rgba(255,255,255,0.07)",
                  display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0,
                }}
              >
                {f.icon}
              </div>
              <span style={{ fontSize: 13, color: "#AFA9EC" }}>{f.text}</span>
            </div>
          ))}
        </div>
      </div>

      {/* ── RIGHT PANEL ── */}
      <div
        className="anim-slide-left"
        style={{
          width: "50%",
          minHeight: "100vh",
          background: "#fff",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          padding: "3rem 3.5rem",
        }}
      >
        <div style={{ width: "100%", maxWidth: 420 }}>
          {success ? (
            <div
              className="anim-scale-in"
              style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 14, padding: "2rem 0", textAlign: "center" }}
            >
              <div
                style={{ width: 64, height: 64, borderRadius: "50%", background: "#EAF3DE", display: "flex", alignItems: "center", justifyContent: "center" }}
              >
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#3B6D11" strokeWidth="2.2">
                  <path d="M5 12l4 4 10-10" />
                </svg>
              </div>
              <p style={{ fontSize: 20, fontWeight: 500, color: "#1a1730", margin: 0 }}>Login successful</p>
              <p style={{ fontSize: 14, color: "#6b6690", margin: 0 }}>Redirecting to admin panel…</p>
            </div>
          ) : (
            <form onSubmit={handleLogin} noValidate>

              {/* header */}
              <div className="anim-fade-up-1" style={{ marginBottom: "2.2rem" }}>
                <p style={{ fontSize: 12, fontWeight: 500, letterSpacing: "0.08em", color: "#7F77DD", textTransform: "uppercase", margin: "0 0 8px" }}>
                  Secure access
                </p>
                <p style={{ fontSize: 28, fontWeight: 500, color: "#1a1730", margin: "0 0 6px" }}>Welcome back</p>
                <p style={{ fontSize: 14, color: "#6b6690", margin: 0 }}>Sign in to your admin account to continue</p>
              </div>

              {/* email */}
              <div className="anim-fade-up-2" style={{ marginBottom: "1.1rem" }}>
                <p style={{ fontSize: 12, fontWeight: 500, letterSpacing: "0.06em", textTransform: "uppercase", color: "#6b6690", margin: "0 0 6px" }}>
                  Email address
                </p>
                <div style={{ position: "relative" }}>
                  <Mail
                    size={16}
                    style={{ position: "absolute", left: 13, top: "50%", transform: "translateY(-50%)", color: "#b0abcc", pointerEvents: "none" }}
                  />
                  <input
                    type="email"
                    className="field-input"
                    placeholder="admin@asquaretech.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                </div>
              </div>

              {/* password */}
              <div className="anim-fade-up-3" style={{ marginBottom: "1.1rem" }}>
                <p style={{ fontSize: 12, fontWeight: 500, letterSpacing: "0.06em", textTransform: "uppercase", color: "#6b6690", margin: "0 0 6px" }}>
                  Password
                </p>
                <div style={{ position: "relative" }}>
                  <Lock
                    size={16}
                    style={{ position: "absolute", left: 13, top: "50%", transform: "translateY(-50%)", color: "#b0abcc", pointerEvents: "none" }}
                  />
                  <input
                    type={showPassword ? "text" : "password"}
                    className="field-input"
                    placeholder="Enter your password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                  />
                  <button type="button" className="eye-btn" onClick={() => setShowPassword(!showPassword)}>
                    {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                  </button>
                </div>
              </div>

              {/* error */}
              {error && (
                <div
                  key={error}
                  className="error-shake"
                  style={{
                    fontSize: 13, color: "#A32D2D",
                    background: "#FCEBEB",
                    border: "0.5px solid #F09595",
                    borderRadius: 8, padding: "10px 12px", marginBottom: "1rem",
                  }}
                >
                  {error}
                </div>
              )}

              {/* submit */}
              <div className="anim-fade-up-4" style={{ marginTop: "0.5rem" }}>
                <button type="submit" className="submit-btn" disabled={loading}>
                  {loading ? (
                    <>
                      <div className="spinner" />
                      <span>Signing in…</span>
                    </>
                  ) : (
                    <>
                      <span>Sign in</span>
                      <ArrowRight size={15} />
                    </>
                  )}
                </button>
              </div>

              {/* divider */}
              <div
                className="anim-fade-up-4"
                style={{ display: "flex", alignItems: "center", gap: 10, margin: "1.4rem 0" }}
              >
                <div style={{ flex: 1, height: "0.5px", background: "rgba(83,74,183,0.12)" }} />
                {/* <span style={{ fontSize: 12, color: "#c4c0db" }}>demo credentials</span> */}
                <div style={{ flex: 1, height: "0.5px", background: "rgba(83,74,183,0.12)" }} />
              </div>

              {/* demo strip */}
              {/* <div
                className="anim-fade-up-5"
                style={{
                  background: "#f7f6ff",
                  border: "1px solid rgba(83,74,183,0.12)",
                  borderRadius: 10, padding: "12px 14px",
                }}
              >
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 8 }}>
                  <span style={{ fontSize: 11, fontWeight: 500, textTransform: "uppercase", letterSpacing: "0.06em", color: "#b0abcc" }}>
                    Test credentials
                  </span>
                  <button type="button" className="autofill-btn" onClick={autofill}>
                    Autofill →
                  </button>
                </div>
                <div style={{ display: "flex", flexDirection: "column", gap: 5 }}>
                  {[
                    { k: "Email", v: "admin@asquaretech.com" },
                    { k: "Password", v: "admin123" },
                  ].map(({ k, v }) => (
                    <div key={k} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", fontSize: 13 }}>
                      <span style={{ color: "#b0abcc" }}>{k}</span>
                      <span style={{ fontFamily: "monospace", fontSize: 12, color: "#534AB7" }}>{v}</span>
                    </div>
                  ))}
                </div>
              </div> */}

            </form>
          )}
        </div>
      </div>
    </div>
  )
}

function MetricCard({ label, value, cls }: { label: string; value: string; cls: string }) {
  return (
    <div
      className={cls}
      style={{
        background: "rgba(255,255,255,0.07)",
        border: "0.5px solid rgba(255,255,255,0.12)",
        borderRadius: 10, padding: "12px 18px", minWidth: 110,
      }}
    >
      <p style={{ fontSize: 11, color: "#AFA9EC", margin: "0 0 4px" }}>{label}</p>
      <p style={{ fontSize: 16, fontWeight: 500, color: "#EEEDFE", margin: 0 }}>{value}</p>
    </div>
  )
}