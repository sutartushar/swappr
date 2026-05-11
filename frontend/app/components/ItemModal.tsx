"use client";
import { X, Heart, ArrowLeftRight, Tag, Ruler, Star } from "lucide-react";
import { useApp } from "../context/AppContext";
import { useRouter } from "next/navigation";

const conditionColor = { "New": "#27ae60", "Like New": "#2980b9", "Good": "#8b6f47", "Fair": "#9a9a8e" };

export default function ItemModal() {
  const { selectedItem, setSelectedItem, toggleFavourite, favourites } = useApp();
  const router = useRouter();

  if (!selectedItem) return null;

  const isLiked = favourites.includes(selectedItem.id);

  return (
    <div
      onClick={() => setSelectedItem(null)}
      style={{
        position: "fixed", inset: 0,
        background: "rgba(0,0,0,0.55)",
        backdropFilter: "blur(4px)",
        zIndex: 200,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "1rem",
        animation: "fadeIn 0.2s ease",
      }}
    >
      <div
        onClick={e => e.stopPropagation()}
        style={{
          background: "var(--cream)",
          borderRadius: 24,
          overflow: "hidden",
          maxWidth: 840,
          width: "100%",
          maxHeight: "92vh",
          overflowY: "auto",
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          animation: "fadeUp 0.3s ease",
          boxShadow: "0 32px 80px rgba(0,0,0,0.2)",
        }}
      >
        {/* Image */}
        <div style={{ position: "relative", minHeight: 400 }}>
          <img
            src={selectedItem.image}
            alt={selectedItem.title}
            style={{ width: "100%", height: "100%", objectFit: "cover" }}
          />
          <button
            onClick={() => { toggleFavourite(selectedItem.id); }}
            style={{
              position: "absolute", top: 14, left: 14,
              background: "rgba(255,255,255,0.92)", border: "none",
              borderRadius: "50%", width: 38, height: 38,
              display: "flex", alignItems: "center", justifyContent: "center",
              cursor: "pointer",
            }}>
            <Heart size={17} fill={isLiked ? "#e74c3c" : "none"} color={isLiked ? "#e74c3c" : "#555"} />
          </button>
        </div>

        {/* Details */}
        <div style={{ padding: "2rem", display: "flex", flexDirection: "column", gap: "1.2rem" }}>
          {/* Close */}
          <div style={{ display: "flex", justifyContent: "flex-end" }}>
            <button onClick={() => setSelectedItem(null)} style={{
              background: "var(--cream-dark)", border: "none", borderRadius: "50%",
              width: 34, height: 34, display: "flex", alignItems: "center", justifyContent: "center",
              cursor: "pointer", color: "var(--charcoal-light)",
            }}>
              <X size={16} />
            </button>
          </div>

          {/* Brand & Title */}
          <div>
            <p style={{ fontSize: "0.75rem", color: "var(--muted)", textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: "0.3rem", fontFamily: "'DM Sans', sans-serif" }}>
              {selectedItem.brand}
            </p>
            <h2 style={{ fontSize: "1.5rem", fontFamily: "'Playfair Display', serif", color: "var(--charcoal)", lineHeight: 1.25, marginBottom: "0.8rem" }}>
              {selectedItem.title}
            </h2>

            {/* Meta chips */}
            <div style={{ display: "flex", gap: "0.5rem", flexWrap: "wrap" }}>
              <span style={{ display: "inline-flex", alignItems: "center", gap: "0.3rem", background: "white", border: "1px solid var(--cream-dark)", borderRadius: 100, padding: "0.25rem 0.7rem", fontSize: "0.78rem", fontFamily: "'DM Sans', sans-serif", color: "var(--charcoal-light)" }}>
                <Ruler size={12} /> Size {selectedItem.size}
              </span>
              <span style={{ display: "inline-flex", alignItems: "center", gap: "0.3rem", background: "white", border: "1px solid var(--cream-dark)", borderRadius: 100, padding: "0.25rem 0.7rem", fontSize: "0.78rem", fontFamily: "'DM Sans', sans-serif", color: conditionColor[selectedItem.condition] }}>
                <Star size={12} fill={conditionColor[selectedItem.condition]} color={conditionColor[selectedItem.condition]} /> {selectedItem.condition}
              </span>
              <span style={{ display: "inline-flex", alignItems: "center", gap: "0.3rem", background: "white", border: "1px solid var(--cream-dark)", borderRadius: 100, padding: "0.25rem 0.7rem", fontSize: "0.78rem", fontFamily: "'DM Sans', sans-serif", color: "var(--charcoal-light)" }}>
                <Tag size={12} /> {selectedItem.category}
              </span>
            </div>
          </div>

          {/* Description */}
          <div>
            <h4 style={{ fontSize: "0.85rem", fontWeight: 600, color: "var(--charcoal)", marginBottom: "0.4rem", fontFamily: "'DM Sans', sans-serif" }}>About this item</h4>
            <p style={{ fontSize: "0.875rem", color: "var(--charcoal-light)", lineHeight: 1.65, fontFamily: "'DM Sans', sans-serif" }}>
              {selectedItem.description}
            </p>
          </div>

          {/* Tags */}
          <div style={{ display: "flex", gap: "0.4rem", flexWrap: "wrap" }}>
            {selectedItem.tags.map(tag => (
              <span key={tag} style={{
                background: "#e8f0e9", color: "var(--sage-dark)",
                padding: "0.2rem 0.7rem", borderRadius: 100,
                fontSize: "0.75rem", fontFamily: "'DM Sans', sans-serif",
              }}>
                #{tag}
              </span>
            ))}
          </div>

          {/* Owner */}
          <div style={{ display: "flex", alignItems: "center", gap: "0.75rem", padding: "0.85rem 1rem", background: "white", borderRadius: 14, border: "1px solid var(--cream-dark)" }}>
            <div style={{
              width: 40, height: 40, borderRadius: "50%",
              background: "linear-gradient(135deg, var(--sage-light), var(--sage))",
              display: "flex", alignItems: "center", justifyContent: "center",
              color: "white", fontWeight: 700, fontSize: "0.85rem",
            }}>{selectedItem.ownerAvatar}</div>
            <div>
              <p style={{ fontSize: "0.75rem", color: "var(--muted)", fontFamily: "'DM Sans', sans-serif" }}>Listed by</p>
              <p style={{ fontWeight: 600, color: "var(--charcoal)", fontFamily: "'DM Sans', sans-serif", fontSize: "0.9rem" }}>{selectedItem.owner}</p>
            </div>
          </div>

          {/* CTA */}
          <div style={{ display: "flex", gap: "0.75rem", marginTop: "auto" }}>
            <button
              onClick={() => { setSelectedItem(null); router.push("/swaps"); }}
              className="btn-primary"
              style={{ flex: 1, justifyContent: "center", padding: "0.8rem 1rem" }}
            >
              <ArrowLeftRight size={16} /> Propose Swap
            </button>
            <button
              onClick={() => { setSelectedItem(null); router.push("/chat"); }}
              className="btn-outline"
              style={{ padding: "0.8rem 1rem" }}
            >
              Chat
            </button>
          </div>
          <p style={{ fontSize: "0.72rem", color: "var(--muted)", textAlign: "center", fontFamily: "'DM Sans', sans-serif" }}>
            {/* TODO: Connect to swap proposal API */}
            No money changes hands — just swap!
          </p>
        </div>

        <style>{`
          @media (max-width: 600px) {
            div[style*="gridTemplateColumns"] { grid-template-columns: 1fr !important; }
          }
        `}</style>
      </div>
    </div>
  );
}
