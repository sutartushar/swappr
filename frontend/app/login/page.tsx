"use client";
import { useState } from "react";
import { Eye, EyeOff, Leaf, ArrowRight } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useApp } from "../context/AppContext";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPw, setShowPw] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const { setUser, loginUser } = useApp();
  const router = useRouter();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();

    setError("");

    if (!email || !password) {
      setError("Please fill in all fields.");
      return;
    }

    try {
      setLoading(true);

      const data = await loginUser(
        email,
        password
      );

      console.log(data);

      router.push("/");
    } catch (error) {
      if (error instanceof Error) {
        setError(error.message);
      } else {
        setError("Something went wrong");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ minHeight: "100vh", display: "flex", background: "var(--cream)" }}>
      {/* Left panel */}
      <div style={{ flex: 1, background: "linear-gradient(160deg, #4f7253 0%, #7a9e7e 60%, #a8c5ac 100%)", display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center", padding: "3rem", position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", top: -80, right: -80, width: 320, height: 320, borderRadius: "50%", background: "rgba(255,255,255,0.07)" }} />
        <div style={{ position: "absolute", bottom: -60, left: -60, width: 240, height: 240, borderRadius: "50%", background: "rgba(255,255,255,0.05)" }} />
        <div style={{ textAlign: "center", color: "white", maxWidth: 360 }}>
          <Link href="/" style={{ textDecoration: "none", display: "inline-flex", alignItems: "center", gap: "0.5rem", marginBottom: "3rem" }}>
            <div style={{ width: 40, height: 40, background: "rgba(255,255,255,0.2)", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center" }}><Leaf size={20} color="white" /></div>
            <span style={{ fontFamily: "'Playfair Display', serif", fontSize: "1.6rem", color: "white" }}>Swappr</span>
          </Link>
          <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "2rem", marginBottom: "1rem", lineHeight: 1.2 }}>Welcome back, swapper</h2>
          <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.9rem", color: "rgba(255,255,255,0.8)", lineHeight: 1.7 }}>
            Your next favourite piece is waiting for you. Log in and discover what the community has listed today.
          </p>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0.75rem", marginTop: "2.5rem" }}>
            {["Vintage Linen Blazer", "Floral Midi Dress", "Wide Leg Trousers", "Cashmere Crew Neck"].map((item, i) => (
              <div key={i} style={{ background: "rgba(255,255,255,0.12)", borderRadius: 12, padding: "0.6rem 0.8rem", fontSize: "0.78rem", fontFamily: "'DM Sans', sans-serif", color: "rgba(255,255,255,0.9)", textAlign: "left" }}>
                ✦ {item}
              </div>
            ))}
          </div>
        </div>
        <style>{`@media(max-width:768px){div[style*="flex: 1"]{display:none}}`}</style>
      </div>

      {/* Right panel - form */}
      <div style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center", padding: "2rem" }}>
        <div style={{ width: "100%", maxWidth: 420 }}>
          {/* Mobile logo */}
          <Link href="/" style={{ textDecoration: "none", display: "flex", alignItems: "center", gap: "0.4rem", marginBottom: "2.5rem" }}>
            <div style={{ width: 32, height: 32, background: "var(--sage)", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center" }}><Leaf size={15} color="white" /></div>
            <span style={{ fontFamily: "'Playfair Display', serif", fontSize: "1.3rem", color: "var(--charcoal)" }}>Swappr</span>
          </Link>

          <h1 style={{ fontFamily: "'Playfair Display', serif", fontSize: "2rem", color: "var(--charcoal)", marginBottom: "0.4rem" }}>Sign in</h1>
          <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.875rem", color: "var(--muted)", marginBottom: "2rem" }}>
            Don&apos;t have an account? <Link href="/register" style={{ color: "var(--sage-dark)", fontWeight: 500, textDecoration: "none" }}>Create one </Link>
          </p>

          <form onSubmit={handleLogin} style={{ display: "flex", flexDirection: "column", gap: "1.1rem" }}>
            <div>
              <label style={{ display: "block", fontSize: "0.82rem", fontWeight: 600, fontFamily: "'DM Sans', sans-serif", color: "var(--charcoal-light)", marginBottom: "0.4rem" }}>Email</label>
              <input
                type="email"
                value={email}
                onChange={e => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="input-field"
              />
            </div>

            <div>
              <div style={{ position: "relative" }}>
                <input
                  type={showPw ? "text" : "password"}
                  value={password}
                  onChange={e => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="input-field"
                  style={{ paddingRight: "2.8rem" }}
                />
                <button type="button" onClick={() => setShowPw(!showPw)} style={{ position: "absolute", right: "0.85rem", top: "50%", transform: "translateY(-50%)", background: "none", border: "none", cursor: "pointer", color: "var(--muted)" }}>
                  {showPw ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>

            {error && <p style={{ color: "var(--error)", fontSize: "0.82rem", fontFamily: "'DM Sans', sans-serif", background: "#fdf0f0", padding: "0.6rem 0.9rem", borderRadius: 8 }}>{error}</p>}

            <button type="submit" className="btn-primary" disabled={loading} style={{ justifyContent: "center", padding: "0.9rem", fontSize: "0.95rem", marginTop: "0.5rem", opacity: loading ? 0.75 : 1 }}>
              {loading ? "Signing in…" : <><span>Sign In</span> <ArrowRight size={16} /></>}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
