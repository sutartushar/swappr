"use client";
import { Heart, Star } from "lucide-react";
import { useApp, Item } from "../context/AppContext";

const conditionColor = {
  "New": "#27ae60",
  "Like New": "#2980b9",
  "Good": "#8b6f47",
  "Fair": "#9a9a8e",
};

export default function ItemCard({ item }: { item: Item }) {
  const { toggleFavourite, favourites, setSelectedItem } = useApp();
  const isLiked = favourites.includes(item.id);

  return (
    <div
      onClick={() => setSelectedItem(item)}
      style={{
        background: "white",
        borderRadius: 18,
        overflow: "hidden",
        cursor: "pointer",
        border: "1px solid #f0ece5",
        transition: "transform 0.25s ease, box-shadow 0.25s ease",
        position: "relative",
      }}
      onMouseEnter={e => {
        (e.currentTarget as HTMLDivElement).style.transform = "translateY(-5px)";
        (e.currentTarget as HTMLDivElement).style.boxShadow = "0 16px 40px rgba(0,0,0,0.1)";
      }}
      onMouseLeave={e => {
        (e.currentTarget as HTMLDivElement).style.transform = "translateY(0)";
        (e.currentTarget as HTMLDivElement).style.boxShadow = "none";
      }}
    >
      {/* Image */}
      <div style={{ position: "relative", aspectRatio: "3/4", overflow: "hidden" }}>
        <img
          src={item.image}
          alt={item.title}
          style={{ width: "100%", height: "100%", objectFit: "cover", transition: "transform 0.4s ease" }}
          onMouseEnter={e => (e.currentTarget.style.transform = "scale(1.04)")}
          onMouseLeave={e => (e.currentTarget.style.transform = "scale(1)")}
        />
        {/* Favourite button */}
        <button
          onClick={e => { e.stopPropagation(); toggleFavourite(item.id); }}
          style={{
            position: "absolute", top: 10, right: 10,
            background: "rgba(255,255,255,0.9)",
            backdropFilter: "blur(4px)",
            border: "none", borderRadius: "50%",
            width: 34, height: 34,
            display: "flex", alignItems: "center", justifyContent: "center",
            cursor: "pointer",
            transition: "transform 0.15s ease",
          }}
          onMouseEnter={e => (e.currentTarget.style.transform = "scale(1.15)")}
          onMouseLeave={e => (e.currentTarget.style.transform = "scale(1)")}
        >
          <Heart size={15} fill={isLiked ? "#e74c3c" : "none"} color={isLiked ? "#e74c3c" : "#666"} />
        </button>
        {/* Condition badge */}
        <div style={{
          position: "absolute", bottom: 10, left: 10,
          background: "rgba(255,255,255,0.92)",
          backdropFilter: "blur(4px)",
          borderRadius: 100,
          padding: "0.2rem 0.65rem",
          fontSize: "0.7rem",
          fontWeight: 600,
          fontFamily: "'DM Sans', sans-serif",
          color: conditionColor[item.condition],
          display: "flex", alignItems: "center", gap: "0.25rem",
        }}>
          <Star size={9} fill={conditionColor[item.condition]} color={conditionColor[item.condition]} />
          {item.condition}
        </div>
      </div>

      {/* Info */}
      <div style={{ padding: "0.9rem 1rem 1rem" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "0.3rem" }}>
          <div>
            <p style={{ fontSize: "0.7rem", color: "var(--muted)", fontFamily: "'DM Sans', sans-serif", textTransform: "uppercase", letterSpacing: "0.05em" }}>{item.brand}</p>
            <h3 style={{ fontSize: "0.95rem", fontWeight: 600, color: "var(--charcoal)", fontFamily: "'Playfair Display', serif", lineHeight: 1.3 }}>{item.title}</h3>
          </div>
          <span style={{
            background: "var(--cream-dark)",
            color: "var(--charcoal-light)",
            padding: "0.15rem 0.5rem",
            borderRadius: 6,
            fontSize: "0.75rem",
            fontFamily: "'DM Sans', sans-serif",
            fontWeight: 500,
            flexShrink: 0,
          }}>{item.size}</span>
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: "0.4rem", marginTop: "0.5rem" }}>
          <div style={{
            width: 22, height: 22, borderRadius: "50%",
            background: "var(--sage-light)",
            display: "flex", alignItems: "center", justifyContent: "center",
            fontSize: "0.6rem", fontWeight: 700, color: "white",
            flexShrink: 0,
          }}>
            {item.ownerAvatar}
          </div>
          <span style={{ fontSize: "0.78rem", color: "var(--muted)", fontFamily: "'DM Sans', sans-serif" }}>{item.owner}</span>
        </div>
      </div>
    </div>
  );
}
