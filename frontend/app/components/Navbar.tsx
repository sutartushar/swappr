"use client";
import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Search, Heart, ArrowLeftRight, User, Menu, X, Leaf } from "lucide-react";
import { useApp } from "../context/AppContext";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchVal, setSearchVal] = useState("");
  const { user, favourites, swaps } = useApp();
  const pathname = usePathname();
  const pendingSwaps = swaps.filter(s => s.status === "pending").length;

  return (
    <nav style={{
      background: "rgba(247,243,237,0.95)",
      backdropFilter: "blur(12px)",
      borderBottom: "1px solid #ede7dc",
      position: "sticky",
      top: 0,
      zIndex: 100,
    }}>
      <div style={{ maxWidth: 1280, margin: "0 auto", padding: "0 1.5rem" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "1rem", height: 68 }}>
          {/* Logo */}
          <Link href="/" style={{ textDecoration: "none", display: "flex", alignItems: "center", gap: "0.4rem", flexShrink: 0 }}>
            <div style={{ width: 32, height: 32, background: "var(--sage)", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <Leaf size={16} color="white" />
            </div>
            <span style={{ fontFamily: "'Playfair Display', serif", fontSize: "1.3rem", fontWeight: 600, color: "var(--charcoal)" }}>
              Swappr
            </span>
          </Link>

          {/* Search Bar */}
          <div style={{ flex: 1, maxWidth: 480, position: "relative", display: "flex", alignItems: "center" }} className="search-hide">
            <Search size={16} style={{ position: "absolute", left: "0.9rem", color: "var(--muted)", pointerEvents: "none" }} />
            <input
              value={searchVal}
              onChange={e => setSearchVal(e.target.value)}
              placeholder="Search items, brands, sizes…"
              style={{
                width: "100%",
                padding: "0.55rem 1rem 0.55rem 2.4rem",
                border: "1.5px solid var(--cream-dark)",
                borderRadius: 100,
                fontFamily: "'DM Sans', sans-serif",
                fontSize: "0.875rem",
                background: "white",
                color: "var(--charcoal)",
                outline: "none",
              }}
              onFocus={e => (e.target.style.borderColor = "var(--sage)")}
              onBlur={e => (e.target.style.borderColor = "var(--cream-dark)")}
            />
          </div>

          {/* Nav Actions */}
          <div style={{ display: "flex", alignItems: "center", gap: "0.25rem", marginLeft: "auto" }} className="nav-actions">
            <Link href="/favourites" style={{ textDecoration: "none" }}>
              <button style={{
                position: "relative",
                background: "none",
                border: "none",
                cursor: "pointer",
                padding: "0.5rem",
                borderRadius: "50%",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: pathname === "/favourites" ? "var(--sage-dark)" : "var(--charcoal-light)",
                transition: "background 0.2s",
              }}
              onMouseEnter={e => (e.currentTarget.style.background = "#ede7dc")}
              onMouseLeave={e => (e.currentTarget.style.background = "none")}
              title="Favourites">
                <Heart size={20} fill={favourites.length > 0 ? "var(--sage)" : "none"} color={favourites.length > 0 ? "var(--sage)" : "currentColor"} />
                {favourites.length > 0 && (
                  <span style={{
                    position: "absolute", top: 2, right: 2,
                    background: "var(--sage)", color: "white",
                    fontSize: "0.6rem", width: 14, height: 14,
                    borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center",
                    fontWeight: 600,
                  }}>{favourites.length}</span>
                )}
              </button>
            </Link>

            <Link href="/swaps" style={{ textDecoration: "none" }}>
              <button style={{
                position: "relative",
                background: "none",
                border: "none",
                cursor: "pointer",
                padding: "0.5rem",
                borderRadius: "50%",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: pathname === "/swaps" ? "var(--sage-dark)" : "var(--charcoal-light)",
                transition: "background 0.2s",
              }}
              onMouseEnter={e => (e.currentTarget.style.background = "#ede7dc")}
              onMouseLeave={e => (e.currentTarget.style.background = "none")}
              title="Swaps">
                <ArrowLeftRight size={20} />
                {pendingSwaps > 0 && (
                  <span style={{
                    position: "absolute", top: 2, right: 2,
                    background: "#e67e22", color: "white",
                    fontSize: "0.6rem", width: 14, height: 14,
                    borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center",
                    fontWeight: 600,
                  }}>{pendingSwaps}</span>
                )}
              </button>
            </Link>

            {user ? (
              <Link href="/profile" style={{ textDecoration: "none" }}>
                <div style={{
                  width: 34, height: 34, borderRadius: "50%",
                  background: "var(--sage)",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  color: "white", fontWeight: 600, fontSize: "0.8rem",
                  cursor: "pointer", border: "2px solid transparent",
                  transition: "border-color 0.2s",
                }}
                onMouseEnter={e => (e.currentTarget.style.borderColor = "var(--sage-dark)")}
                onMouseLeave={e => (e.currentTarget.style.borderColor = "transparent")}
                title="Profile">
                  {user.name.split(" ").map(n => n[0]).join("").toUpperCase()}
                </div>
              </Link>
            ) : (
              <div style={{ display: "flex", gap: "0.5rem" }}>
                <Link href="/login">
                  <button className="btn-outline" style={{ padding: "0.45rem 1rem", fontSize: "0.83rem" }}>Login</button>
                </Link>
                <Link href="/register">
                  <button className="btn-primary" style={{ padding: "0.45rem 1rem", fontSize: "0.83rem" }}>Register</button>
                </Link>
              </div>
            )}
          </div>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            style={{ background: "none", border: "none", cursor: "pointer", padding: "0.4rem", display: "none" }}
            className="mobile-menu-btn"
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div style={{
          background: "var(--cream)",
          borderTop: "1px solid var(--cream-dark)",
          padding: "1rem 1.5rem",
        }}>
          <div style={{ position: "relative", marginBottom: "1rem" }}>
            <Search size={16} style={{ position: "absolute", left: "0.9rem", top: "50%", transform: "translateY(-50%)", color: "var(--muted)" }} />
            <input placeholder="Search items…" style={{
              width: "100%", padding: "0.6rem 1rem 0.6rem 2.4rem",
              border: "1.5px solid var(--cream-dark)", borderRadius: 100,
              fontFamily: "'DM Sans', sans-serif", fontSize: "0.875rem",
              background: "white", outline: "none",
            }} />
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
            {[
              { href: "/", label: "Browse" },
              { href: "/favourites", label: `Favourites (${favourites.length})` },
              { href: "/swaps", label: `Swaps${pendingSwaps > 0 ? ` (${pendingSwaps} pending)` : ""}` },
              { href: "/chat", label: "Chat" },
            ].map(link => (
              <Link key={link.href} href={link.href} onClick={() => setMenuOpen(false)}
                style={{ textDecoration: "none", padding: "0.6rem 0", color: "var(--charcoal)", fontFamily: "'DM Sans', sans-serif", borderBottom: "1px solid var(--cream-dark)" }}>
                {link.label}
              </Link>
            ))}
            {!user && (
              <div style={{ display: "flex", gap: "0.75rem", marginTop: "0.5rem" }}>
                <Link href="/login" style={{ flex: 1 }} onClick={() => setMenuOpen(false)}>
                  <button className="btn-outline" style={{ width: "100%", justifyContent: "center" }}>Login</button>
                </Link>
                <Link href="/register" style={{ flex: 1 }} onClick={() => setMenuOpen(false)}>
                  <button className="btn-primary" style={{ width: "100%", justifyContent: "center" }}>Register</button>
                </Link>
              </div>
            )}
          </div>
        </div>
      )}

      <style>{`
        @media (max-width: 768px) {
          .search-hide { display: none !important; }
          .nav-actions { display: none !important; }
          .mobile-menu-btn { display: flex !important; }
        }
      `}</style>
    </nav>
  );
}
