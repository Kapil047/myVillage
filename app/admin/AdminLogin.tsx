"use client";

import { useState } from "react";

interface AdminLoginProps {
  onLogin: () => void;
}

export default function AdminLogin({ onLogin }: AdminLoginProps) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [showPass, setShowPass] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    setTimeout(() => {
      if (username === "admin" && password === "admin") {
        sessionStorage.setItem("mdv_admin_auth", "true");
        onLogin();
      } else {
        setError("Invalid username or password. Please try again.");
      }
      setLoading(false);
    }, 600);
  };

  return (
    <div style={styles.wrapper}>
      {/* Background blobs */}
      <div style={styles.blob1} />
      <div style={styles.blob2} />
      <div style={styles.blob3} />

      <div style={styles.card}>
        {/* Logo / Header */}
        <div style={styles.logoWrap}>
          <div style={styles.logoCircle}>
            <svg width="36" height="36" viewBox="0 0 24 24" fill="none">
              <path d="M3 9.5L12 3l9 6.5V21H3V9.5z" fill="rgba(255,255,255,0.9)" />
              <path d="M9 21V13h6v8" stroke="rgba(99,102,241,0.8)" strokeWidth="1.5" fill="none" />
            </svg>
          </div> 
        </div>

        <form onSubmit={handleSubmit} style={styles.form}>
          <div style={styles.fieldGroup}>
            <label style={styles.label} htmlFor="admin-username">
              <span style={styles.labelIcon}>👤</span> Username
            </label>
            <input
              id="admin-username"
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="Enter username"
              required
              autoComplete="username"
              style={styles.input}
              onFocus={(e) => Object.assign(e.target.style, styles.inputFocus)}
              onBlur={(e) => Object.assign(e.target.style, styles.input)}
            />
          </div>

          <div style={styles.fieldGroup}>
            <label style={styles.label} htmlFor="admin-password">
              <span style={styles.labelIcon}>🔒</span> Password
            </label>
            <div style={styles.passwordWrap}>
              <input
                id="admin-password"
                type={showPass ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter password"
                required
                autoComplete="current-password"
                style={{ ...styles.input, paddingRight: "48px" }}
                onFocus={(e) => Object.assign(e.target.style, { ...styles.inputFocus, paddingRight: "48px" })}
                onBlur={(e) => Object.assign(e.target.style, { ...styles.input, paddingRight: "48px" })}
              />
              <button
                type="button"
                onClick={() => setShowPass(!showPass)}
                style={styles.eyeBtn}
                title={showPass ? "Hide password" : "Show password"}
              >
                {showPass ? "🙈" : "👁️"}
              </button>
            </div>
          </div>

          {error && (
            <div style={styles.errorBanner}>
              <span>⚠️</span> {error}
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            style={loading ? { ...styles.submitBtn, opacity: 0.7 } : styles.submitBtn}
          >
            {loading ? (
              <span style={styles.spinner}>⏳ Verifying...</span>
            ) : (
              "🔓 Login to Admin Panel"
            )}
          </button>
        </form>

         
      </div>
    </div>
  );
}

const styles: Record<string, React.CSSProperties> = {
  wrapper: {
    minHeight: "100vh",
    background: "linear-gradient(135deg, #0f0c29 0%, #302b63 50%, #24243e 100%)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontFamily: "'Segoe UI', Roboto, sans-serif",
    position: "relative",
    overflow: "hidden",
  },
  blob1: {
    position: "absolute",
    width: 400,
    height: 400,
    borderRadius: "50%",
    background: "radial-gradient(circle, rgba(99,102,241,0.3) 0%, transparent 70%)",
    top: -100,
    left: -100,
    animation: "none",
  },
  blob2: {
    position: "absolute",
    width: 300,
    height: 300,
    borderRadius: "50%",
    background: "radial-gradient(circle, rgba(168,85,247,0.2) 0%, transparent 70%)",
    bottom: -50,
    right: -50,
  },
  blob3: {
    position: "absolute",
    width: 200,
    height: 200,
    borderRadius: "50%",
    background: "radial-gradient(circle, rgba(236,72,153,0.15) 0%, transparent 70%)",
    top: "50%",
    left: "70%",
  },
  card: {
    background: "rgba(255,255,255,0.05)",
    backdropFilter: "blur(20px)",
    WebkitBackdropFilter: "blur(20px)",
    border: "1px solid rgba(255,255,255,0.1)",
    borderRadius: 24,
    padding: "48px 40px",
    width: "100%",
    maxWidth: 440,
    boxShadow: "0 32px 64px rgba(0,0,0,0.4), inset 0 1px 0 rgba(255,255,255,0.1)",
    position: "relative",
    zIndex: 1,
  },
  logoWrap: {
    textAlign: "center",
    marginBottom: 36,
  },
  logoCircle: {
    width: 72,
    height: 72,
    borderRadius: "50%",
    background: "linear-gradient(135deg, #6366f1, #8b5cf6)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    margin: "0 auto 16px",
    boxShadow: "0 8px 32px rgba(99,102,241,0.4)",
  },
  siteTitle: {
    color: "#fff",
    fontSize: 22,
    fontWeight: 700,
    margin: "0 0 6px",
    letterSpacing: "-0.3px",
  },
  siteSubtitle: {
    color: "rgba(255,255,255,0.5)",
    fontSize: 13,
    margin: 0,
    letterSpacing: 1.5,
    textTransform: "uppercase",
  },
  form: {
    display: "flex",
    flexDirection: "column",
    gap: 20,
  },
  fieldGroup: {
    display: "flex",
    flexDirection: "column",
    gap: 8,
  },
  label: {
    color: "rgba(255,255,255,0.7)",
    fontSize: 13,
    fontWeight: 600,
    letterSpacing: 0.5,
    display: "flex",
    alignItems: "center",
    gap: 6,
  },
  labelIcon: { fontSize: 14 },
  input: {
    background: "rgba(255,255,255,0.07)",
    border: "1px solid rgba(255,255,255,0.12)",
    borderRadius: 12,
    padding: "14px 16px",
    color: "#fff",
    fontSize: 15,
    outline: "none",
    transition: "all 0.2s",
    width: "100%",
    boxSizing: "border-box",
  },
  inputFocus: {
    background: "rgba(99,102,241,0.15)",
    border: "1px solid rgba(99,102,241,0.6)",
    borderRadius: 12,
    padding: "14px 16px",
    color: "#fff",
    fontSize: 15,
    outline: "none",
    transition: "all 0.2s",
    width: "100%",
    boxSizing: "border-box",
  },
  passwordWrap: {
    position: "relative",
    display: "flex",
    alignItems: "center",
  },
  eyeBtn: {
    position: "absolute",
    right: 14,
    background: "none",
    border: "none",
    cursor: "pointer",
    fontSize: 16,
    padding: 0,
    lineHeight: 1,
  },
  errorBanner: {
    background: "rgba(239,68,68,0.15)",
    border: "1px solid rgba(239,68,68,0.3)",
    borderRadius: 10,
    padding: "12px 16px",
    color: "#fca5a5",
    fontSize: 13,
    display: "flex",
    alignItems: "center",
    gap: 8,
  },
  submitBtn: {
    background: "linear-gradient(135deg, #6366f1, #8b5cf6)",
    border: "none",
    borderRadius: 12,
    padding: "16px",
    color: "#fff",
    fontSize: 15,
    fontWeight: 700,
    cursor: "pointer",
    transition: "all 0.2s",
    marginTop: 4,
    boxShadow: "0 8px 24px rgba(99,102,241,0.4)",
    letterSpacing: 0.3,
  },
  spinner: { display: "inline-block" },
  hint: {
    color: "rgba(255,255,255,0.35)",
    fontSize: 12,
    textAlign: "center",
    marginTop: 24,
    marginBottom: 0,
  },
};
