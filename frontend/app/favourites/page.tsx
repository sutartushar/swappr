"use client";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import ItemCard from "../components/ItemCard";
import ItemModal from "../components/ItemModal";
import { useApp } from "../context/AppContext";
import { Heart } from "lucide-react";
import Link from "next/link";

export default function FavouritesPage() {
  const { items, favourites } = useApp();
  const likedItems = items.filter(i => favourites.includes(i.id));

  return (
    <>
      <Navbar />
      <main style={{ minHeight: "80vh" }}>
        <div style={{ background: "linear-gradient(135deg, #fdf0f0, #f7f3ed)", padding: "3rem 1.5rem 2rem" }}>
          <div style={{ maxWidth: 1280, margin: "0 auto" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "0.75rem", marginBottom: "0.4rem" }}>
              <div style={{ width: 40, height: 40, background: "#e74c3c", borderRadius: 10, display: "flex", alignItems: "center", justifyContent: "center" }}>
                <Heart size={20} color="white" fill="white" />
              </div>
              <h1 style={{ fontFamily: "'Playfair Display', serif", fontSize: "2rem", color: "var(--charcoal)" }}>My Favourites</h1>
            </div>
            <p style={{ fontFamily: "'DM Sans', sans-serif", color: "var(--muted)", fontSize: "0.9rem" }}>
              {likedItems.length} {likedItems.length === 1 ? "item" : "items"} saved
            </p>
          </div>
        </div>

        <div style={{ maxWidth: 1280, margin: "0 auto", padding: "2.5rem 1.5rem" }}>
          {likedItems.length === 0 ? (
            <div style={{ textAlign: "center", padding: "5rem 2rem" }}>
              <Heart size={52} style={{ margin: "0 auto 1.25rem", color: "var(--cream-dark)", display: "block" }} />
              <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "1.5rem", color: "var(--charcoal)", marginBottom: "0.75rem" }}>No favourites yet</h2>
              <p style={{ fontFamily: "'DM Sans', sans-serif", color: "var(--muted)", fontSize: "0.9rem", marginBottom: "1.5rem" }}>
                Tap the heart on any item to save it here for later.
              </p>
              <Link href="/">
                <button className="btn-primary">Browse items</button>
              </Link>
            </div>
          ) : (
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))", gap: "1.25rem" }}>
              {likedItems.map(item => <ItemCard key={item.id} item={item} />)}
            </div>
          )}
        </div>
      </main>
      <Footer />
      <ItemModal />
    </>
  );
}
