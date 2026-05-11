"use client";
import { useState } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { useApp } from "../context/AppContext";
import { ArrowLeftRight, Check, X, Clock, CheckCircle, XCircle } from "lucide-react";

type Tab = "all" | "pending" | "accepted" | "declined";

export default function SwapsPage() {
  const { swaps, updateSwap } = useApp();
  const [activeTab, setActiveTab] = useState<Tab>("all");

  const pending = swaps.filter(s => s.status === "pending");
  const accepted = swaps.filter(s => s.status === "accepted");
  const declined = swaps.filter(s => s.status === "declined");

  const displayed = activeTab === "all" ? swaps
    : activeTab === "pending" ? pending
    : activeTab === "accepted" ? accepted
    : declined;

  const statusConfig = {
    pending: { color: "#e67e22", bg: "#fef3e2", icon: Clock, label: "Pending" },
    accepted: { color: "#27ae60", bg: "#eafaf1", icon: CheckCircle, label: "Accepted" },
    declined: { color: "#c0392b", bg: "#fdf0f0", icon: XCircle, label: "Declined" },
  };

  const tabs: { key: Tab; label: string; count: number }[] = [
    { key: "all", label: "All Swaps", count: swaps.length },
    { key: "pending", label: "Pending", count: pending.length },
    { key: "accepted", label: "Accepted", count: accepted.length },
    { key: "declined", label: "Declined", count: declined.length },
  ];

  return (
    <>
      <Navbar />
      <main style={{ minHeight: "80vh" }}>
        {/* Header */}
        <div style={{ background: "linear-gradient(135deg, #e8f0e9, #f7f3ed)", padding: "3rem 1.5rem 2rem" }}>
          <div style={{ maxWidth: 900, margin: "0 auto" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "0.75rem", marginBottom: "0.5rem" }}>
              <div style={{ width: 40, height: 40, background: "var(--sage)", borderRadius: 10, display: "flex", alignItems: "center", justifyContent: "center" }}>
                <ArrowLeftRight size={20} color="white" />
              </div>
              <h1 style={{ fontFamily: "'Playfair Display', serif", fontSize: "2rem", color: "var(--charcoal)" }}>My Swaps</h1>
            </div>
            <p style={{ fontFamily: "'DM Sans', sans-serif", color: "var(--muted)", fontSize: "0.9rem" }}>Manage your incoming and outgoing swap proposals</p>

            {/* Stats row */}
            <div style={{ display: "flex", gap: "1rem", marginTop: "1.5rem", flexWrap: "wrap" }}>
              {[
                { label: "Pending", value: pending.length, color: "#e67e22", bg: "#fef3e2" },
                { label: "Accepted", value: accepted.length, color: "#27ae60", bg: "#eafaf1" },
                { label: "Declined", value: declined.length, color: "#c0392b", bg: "#fdf0f0" },
              ].map(stat => (
                <div key={stat.label} style={{ background: stat.bg, borderRadius: 12, padding: "0.75rem 1.25rem", display: "flex", alignItems: "center", gap: "0.5rem" }}>
                  <span style={{ fontFamily: "'Playfair Display', serif", fontSize: "1.5rem", color: stat.color, fontWeight: 700 }}>{stat.value}</span>
                  <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.82rem", color: stat.color, fontWeight: 500 }}>{stat.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div style={{ maxWidth: 900, margin: "0 auto", padding: "2rem 1.5rem" }}>
          {/* Tabs */}
          <div style={{ display: "flex", gap: "0.4rem", marginBottom: "2rem", background: "white", padding: "0.35rem", borderRadius: 100, border: "1px solid var(--cream-dark)", width: "fit-content", flexWrap: "wrap" }}>
            {tabs.map(tab => (
              <button
                key={tab.key}
                onClick={() => setActiveTab(tab.key)}
                style={{
                  padding: "0.45rem 1rem",
                  borderRadius: 100,
                  border: "none",
                  background: activeTab === tab.key ? "var(--sage)" : "transparent",
                  color: activeTab === tab.key ? "white" : "var(--charcoal-light)",
                  fontFamily: "'DM Sans', sans-serif",
                  fontSize: "0.83rem",
                  fontWeight: 500,
                  cursor: "pointer",
                  transition: "all 0.2s",
                  display: "flex",
                  alignItems: "center",
                  gap: "0.35rem",
                }}
              >
                {tab.label}
                {tab.count > 0 && (
                  <span style={{
                    background: activeTab === tab.key ? "rgba(255,255,255,0.3)" : "var(--cream-dark)",
                    borderRadius: 100,
                    padding: "0.1rem 0.45rem",
                    fontSize: "0.72rem",
                    fontWeight: 600,
                  }}>{tab.count}</span>
                )}
              </button>
            ))}
          </div>

          {/* Swap Cards */}
          <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
            {displayed.length === 0 && (
              <div style={{ textAlign: "center", padding: "4rem 2rem", color: "var(--muted)", fontFamily: "'DM Sans', sans-serif" }}>
                <ArrowLeftRight size={40} style={{ margin: "0 auto 1rem", opacity: 0.3 }} />
                <p>No swaps in this category.</p>
              </div>
            )}

            {displayed.map(swap => {
              const cfg = statusConfig[swap.status];
              const StatusIcon = cfg.icon;

              return (
                <div key={swap.id} style={{ background: "white", borderRadius: 18, overflow: "hidden", border: "1px solid var(--cream-dark)", transition: "box-shadow 0.2s" }}
                  onMouseEnter={e => (e.currentTarget.style.boxShadow = "0 8px 24px rgba(0,0,0,0.07)")}
                  onMouseLeave={e => (e.currentTarget.style.boxShadow = "none")}>
                  <div style={{ display: "grid", gridTemplateColumns: "auto 1fr auto", gap: "1.25rem", padding: "1.25rem", alignItems: "center" }}>
                    {/* Item image */}
                    <div style={{ width: 80, height: 80, borderRadius: 12, overflow: "hidden", flexShrink: 0 }}>
                      <img src={swap.item.image} alt={swap.item.title} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                    </div>

                    {/* Info */}
                    <div>
                      <div style={{ display: "flex", alignItems: "center", gap: "0.6rem", marginBottom: "0.3rem", flexWrap: "wrap" }}>
                        <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: "1rem", color: "var(--charcoal)" }}>{swap.item.title}</h3>
                        <span style={{ background: cfg.bg, color: cfg.color, padding: "0.15rem 0.6rem", borderRadius: 100, fontSize: "0.72rem", fontFamily: "'DM Sans', sans-serif", fontWeight: 600, display: "inline-flex", alignItems: "center", gap: "0.25rem" }}>
                          <StatusIcon size={10} /> {cfg.label}
                        </span>
                      </div>
                      <p style={{ fontSize: "0.82rem", color: "var(--muted)", fontFamily: "'DM Sans', sans-serif", marginBottom: "0.3rem" }}>
                        {swap.initiatedByMe ? "You proposed to" : "Proposed by"} <strong style={{ color: "var(--charcoal-light)" }}>{swap.withUser}</strong>
                      </p>
                      <p style={{ fontSize: "0.8rem", color: "var(--charcoal-light)", fontFamily: "'DM Sans', sans-serif" }}>
                        For: <span style={{ background: "var(--cream-dark)", padding: "0.1rem 0.5rem", borderRadius: 6 }}>{swap.theirItem}</span>
                      </p>
                      <p style={{ fontSize: "0.73rem", color: "var(--muted)", fontFamily: "'DM Sans', sans-serif", marginTop: "0.3rem" }}>{swap.date}</p>
                    </div>

                    {/* Actions */}
                    <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem", flexShrink: 0 }}>
                      {swap.status === "pending" && !swap.initiatedByMe && (
                        <>
                          <button
                            onClick={() => updateSwap(swap.id, "accepted")}
                            style={{ display: "flex", alignItems: "center", gap: "0.35rem", padding: "0.5rem 1rem", background: "#eafaf1", color: "#27ae60", border: "1.5px solid #27ae60", borderRadius: 100, fontFamily: "'DM Sans', sans-serif", fontSize: "0.8rem", fontWeight: 600, cursor: "pointer", transition: "all 0.2s" }}
                            onMouseEnter={e => { e.currentTarget.style.background = "#27ae60"; e.currentTarget.style.color = "white"; }}
                            onMouseLeave={e => { e.currentTarget.style.background = "#eafaf1"; e.currentTarget.style.color = "#27ae60"; }}
                          >
                            <Check size={14} /> Accept
                          </button>
                          <button
                            onClick={() => updateSwap(swap.id, "declined")}
                            style={{ display: "flex", alignItems: "center", gap: "0.35rem", padding: "0.5rem 1rem", background: "#fdf0f0", color: "#c0392b", border: "1.5px solid #c0392b", borderRadius: 100, fontFamily: "'DM Sans', sans-serif", fontSize: "0.8rem", fontWeight: 600, cursor: "pointer", transition: "all 0.2s" }}
                            onMouseEnter={e => { e.currentTarget.style.background = "#c0392b"; e.currentTarget.style.color = "white"; }}
                            onMouseLeave={e => { e.currentTarget.style.background = "#fdf0f0"; e.currentTarget.style.color = "#c0392b"; }}
                          >
                            <X size={14} /> Decline
                          </button>
                        </>
                      )}
                      {swap.status === "pending" && swap.initiatedByMe && (
                        <span style={{ fontSize: "0.78rem", color: "#e67e22", fontFamily: "'DM Sans', sans-serif", fontWeight: 500 }}>Awaiting response</span>
                      )}
                      {swap.status !== "pending" && (
                        <span style={{ fontSize: "0.78rem", color: cfg.color, fontFamily: "'DM Sans', sans-serif", fontWeight: 500 }}>
                          {swap.status === "accepted" ? "Swap confirmed ✓" : "Swap declined"}
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </main>
      <Footer />

      <style>{`
        @media (max-width: 600px) {
          div[style*="gridTemplateColumns: auto 1fr auto"] { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </>
  );
}
