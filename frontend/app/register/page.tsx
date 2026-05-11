"use client";
import { useState } from "react";
import { Eye, EyeOff, Leaf, Check, ArrowRight } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useApp } from "../context/AppContext";

export default function RegisterPage() {
  const [form, setForm] = useState({ name: "", email: "", password: "", confirm: "" });
  const [showPw, setShowPw] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const { registerUser } = useApp();
  const router = useRouter();


  type FormState = { name: string; email: string; password: string; confirm: string };
  const update = (k: keyof FormState, v: string) => setForm(prev => ({ ...prev, [k]: v }));

  const pwStrength = form.password.length > 10 ? "strong" : form.password.length > 6 ? "medium" : form.password.length > 0 ? "weak" : "";
  const strengthColor = ({ strong: "#27ae60", medium: "#f39c12", weak: "#e74c3c" } as Record<string, string>)[pwStrength] || "transparent";

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();

    setError("");

    if (
      !form.name ||
      !form.email ||
      !form.password) {
      setError("Please fill in all fields.");
      return;
    }

    if (form.password.length < 6) {
      setError("Password must be at least 6 characters.");
      return;
    }

    try {
      setLoading(true);

      const data = await registerUser(
        form.name,
        form.email,
        form.password
      );

      console.log(data);

      router.push("/");
    } catch (error: unknown) {
      if (error instanceof Error) {
        setError(error.message);
      } else {
        setError("Something went wrong");
      }
    } finally {
      setLoading(false);
    }
  };

  const perks: string[] = [
    "List unlimited items for free",
    "Propose & receive swap offers",
    "Chat with the community",
    "Build your sustainable wardrobe",
  ];

  return (
    <div style={{ minHeight: "100vh", display: "flex", background: "var(--cream)" }}>
      {/* Left panel */}
      <div style={{ flex: 1, background: "linear-gradient(160deg, #8b6f47 0%, #c4a882 60%, #f0e8dc 100%)", display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center", padding: "3rem", position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", top: -80, left: -80, width: 320, height: 320, borderRadius: "50%", background: "rgba(255,255,255,0.07)" }} />
        <div style={{ textAlign: "center", color: "white", maxWidth: 360 }}>
          <Link href="/" style={{ textDecoration: "none", display: "inline-flex", alignItems: "center", gap: "0.5rem", marginBottom: "3rem" }}>
            <div style={{ width: 40, height: 40, background: "rgba(255,255,255,0.2)", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center" }}><Leaf size={20} color="white" /></div>
            <span style={{ fontFamily: "'Playfair Display', serif", fontSize: "1.6rem", color: "white" }}>Swappr</span>
          </Link>
          <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "2rem", marginBottom: "1rem", lineHeight: 1.2 }}>Join the movement</h2>
          <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.9rem", color: "rgba(255,255,255,0.85)", lineHeight: 1.7, marginBottom: "2rem" }}>
            Over 12,000 people are already swapping sustainably. Your wardrobe — and the planet — will thank you.
          </p>
          {perks.map(perk => (
            <div key={perk} style={{ display: "flex", alignItems: "center", gap: "0.75rem", marginBottom: "0.75rem", textAlign: "left" }}>
              <div style={{ width: 24, height: 24, borderRadius: "50%", background: "rgba(255,255,255,0.25)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                <Check size={13} color="white" />
              </div>
              <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.875rem", color: "rgba(255,255,255,0.9)" }}>{perk}</span>
            </div>
          ))}
        </div>
        <style>{`@media(max-width:768px){div[style*="flex: 1"]{display:none}}`}</style>
      </div>

      {/* Right panel */}
      <div style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center", padding: "2rem", overflowY: "auto" }}>
        <div style={{ width: "100%", maxWidth: 420 }}>
          <Link href="/" style={{ textDecoration: "none", display: "flex", alignItems: "center", gap: "0.4rem", marginBottom: "2.5rem" }}>
            <div style={{ width: 32, height: 32, background: "var(--sage)", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center" }}><Leaf size={15} color="white" /></div>
            <span style={{ fontFamily: "'Playfair Display', serif", fontSize: "1.3rem", color: "var(--charcoal)" }}>Swappr</span>
          </Link>

          <h1 style={{ fontFamily: "'Playfair Display', serif", fontSize: "2rem", color: "var(--charcoal)", marginBottom: "0.4rem" }}>Create account</h1>
          <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.875rem", color: "var(--muted)", marginBottom: "2rem" }}>
            Already have one? <Link href="/login" style={{ color: "var(--sage-dark)", fontWeight: 500, textDecoration: "none" }}>Sign in</Link>
          </p>

          <form onSubmit={handleRegister} style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
            <div>
              <label style={{ display: "block", fontSize: "0.82rem", fontWeight: 600, fontFamily: "'DM Sans', sans-serif", color: "var(--charcoal-light)", marginBottom: "0.4rem" }}>Full Name</label>
              <input type="text" value={form.name} onChange={e => update("name", e.target.value)} placeholder="Your name" className="input-field" />
            </div>

            <div>
              <label style={{ display: "block", fontSize: "0.82rem", fontWeight: 600, fontFamily: "'DM Sans', sans-serif", color: "var(--charcoal-light)", marginBottom: "0.4rem" }}>Email</label>
              <input type="email" value={form.email} onChange={e => update("email", e.target.value)} placeholder="you@example.com" className="input-field" />
            </div>

            <div>
              <label style={{ display: "block", fontSize: "0.82rem", fontWeight: 600, fontFamily: "'DM Sans', sans-serif", color: "var(--charcoal-light)", marginBottom: "0.4rem" }}>Password</label>
              <div style={{ position: "relative" }}>
                <input type={showPw ? "text" : "password"} value={form.password} onChange={e => update("password", e.target.value)} placeholder="Min. 6 characters" className="input-field" style={{ paddingRight: "2.8rem" }} />
                <button type="button" onClick={() => setShowPw(!showPw)} style={{ position: "absolute", right: "0.85rem", top: "50%", transform: "translateY(-50%)", background: "none", border: "none", cursor: "pointer", color: "var(--muted)" }}>
                  {showPw ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
              {pwStrength && (
                <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", marginTop: "0.5rem" }}>
                  <div style={{ flex: 1, height: 3, borderRadius: 2, background: "var(--cream-dark)" }}>
                    <div style={{ height: "100%", borderRadius: 2, background: strengthColor, width: pwStrength === "strong" ? "100%" : pwStrength === "medium" ? "66%" : "33%", transition: "width 0.3s, background 0.3s" }} />
                  </div>
                  <span style={{ fontSize: "0.72rem", color: strengthColor, fontFamily: "'DM Sans', sans-serif", fontWeight: 600, textTransform: "capitalize" }}>{pwStrength}</span>
                </div>
              )}
            </div>
            {error && <p style={{ color: "var(--error)", fontSize: "0.82rem", fontFamily: "'DM Sans', sans-serif", background: "#fdf0f0", padding: "0.6rem 0.9rem", borderRadius: 8 }}>{error}</p>}

            <p style={{ fontSize: "0.77rem", color: "var(--muted)", fontFamily: "'DM Sans', sans-serif", lineHeight: 1.6 }}>
              By creating an account, you agree to our <a href="#" style={{ color: "var(--sage-dark)" }}>Terms of Service</a> and <a href="#" style={{ color: "var(--sage-dark)" }}>Privacy Policy</a>.
            </p>

            <button type="submit" className="btn-primary" disabled={loading} style={{ justifyContent: "center", padding: "0.9rem", fontSize: "0.95rem", marginTop: "0.25rem", opacity: loading ? 0.75 : 1 }}>
              {loading ? "Creating account…" : <><span>Create Account</span> <ArrowRight size={16} /></>}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
