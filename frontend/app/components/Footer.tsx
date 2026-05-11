import Link from "next/link";
import { Leaf, Globe, Share2 } from "lucide-react";

export default function Footer() {
  return (
    <footer style={{ background: "var(--charcoal)", color: "white", padding: "3rem 1.5rem 2rem" }}>
      <div style={{ maxWidth: 1280, margin: "0 auto" }}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: "2.5rem", marginBottom: "2.5rem" }}>
          {/* Brand */}
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", marginBottom: "1rem" }}>
              <div style={{ width: 32, height: 32, background: "var(--sage)", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center" }}>
                <Leaf size={16} color="white" />
              </div>
              <span style={{ fontFamily: "'Playfair Display', serif", fontSize: "1.3rem" }}>Swappr</span>
            </div>
            <p style={{ fontSize: "0.85rem", color: "#aaa", lineHeight: 1.7, fontFamily: "'DM Sans', sans-serif" }}>
              Fashion that lives longer. Swap clothes you love for pieces you&apos;ll cherish even more.
            </p>
            <div style={{ display: "flex", gap: "0.75rem", marginTop: "1rem" }}>
              {[Globe, Share2].map((Icon, i) => (
                <button key={i} style={{ background: "rgba(255,255,255,0.08)", border: "none", borderRadius: "50%", width: 36, height: 36, display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", color: "#ccc", transition: "background 0.2s" }}
                  onMouseEnter={e => (e.currentTarget.style.background = "rgba(255,255,255,0.16)")}
                  onMouseLeave={e => (e.currentTarget.style.background = "rgba(255,255,255,0.08)")}>
                  <Icon size={16} />
                </button>
              ))}
            </div>
          </div>

          {/* Browse */}
          <div>
            <h5 style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 600, marginBottom: "1rem", fontSize: "0.85rem", textTransform: "uppercase", letterSpacing: "0.08em", color: "#ccc" }}>Browse</h5>
            {["Dresses", "Tops", "Bottoms", "Accessories", "Shoes", "Sets"].map(cat => (
              <div key={cat} style={{ marginBottom: "0.5rem" }}>
                <Link href="/" style={{ textDecoration: "none", color: "#999", fontSize: "0.875rem", fontFamily: "'DM Sans', sans-serif", transition: "color 0.2s" }}
                  onMouseEnter={e => ((e.target as HTMLElement).style.color = "white")}
                  onMouseLeave={e => ((e.target as HTMLElement).style.color = "#999")}>
                  {cat}
                </Link>
              </div>
            ))}
          </div>

          {/* Company */}
          <div>
            <h5 style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 600, marginBottom: "1rem", fontSize: "0.85rem", textTransform: "uppercase", letterSpacing: "0.08em", color: "#ccc" }}>Company</h5>
            {["About Us", "How It Works", "Sustainability", "Blog", "Careers"].map(item => (
              <div key={item} style={{ marginBottom: "0.5rem" }}>
                <Link href="/" style={{ textDecoration: "none", color: "#999", fontSize: "0.875rem", fontFamily: "'DM Sans', sans-serif" }}>{item}</Link>
              </div>
            ))}
          </div>

          {/* Support */}
          <div>
            <h5 style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 600, marginBottom: "1rem", fontSize: "0.85rem", textTransform: "uppercase", letterSpacing: "0.08em", color: "#ccc" }}>Support</h5>
            {["Help Centre", "Safety Tips", "Privacy Policy", "Terms of Service", "Contact Us"].map(item => (
              <div key={item} style={{ marginBottom: "0.5rem" }}>
                <Link href="/" style={{ textDecoration: "none", color: "#999", fontSize: "0.875rem", fontFamily: "'DM Sans', sans-serif" }}>{item}</Link>
              </div>
            ))}
          </div>
        </div>

        <div style={{ borderTop: "1px solid rgba(255,255,255,0.08)", paddingTop: "1.5rem", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "1rem" }}>
          <p style={{ fontSize: "0.8rem", color: "#666", fontFamily: "'DM Sans', sans-serif" }}>© 2025 Swappr. Made with 🌿 for the planet.</p>
          <div style={{ display: "flex", gap: "0.4rem", alignItems: "center" }}>
            <span style={{ background: "var(--sage)", color: "white", padding: "0.2rem 0.7rem", borderRadius: 100, fontSize: "0.72rem", fontFamily: "'DM Sans', sans-serif" }}>
              🌍 Carbon neutral
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
