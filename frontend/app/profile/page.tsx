"use client";
import { useState } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { useApp } from "../context/AppContext";
import {
  Edit2,
  LogOut,
  Package,
  Heart,
  ArrowLeftRight,
  Star,
  Settings,
} from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import Image from "next/image";

export default function ProfilePage() {
  const { user, setUser, favourites, swaps, items } = useApp();
  const router = useRouter();

  if (!user) {
    return (
      <>
        <Navbar />
        <div
          style={{
            minHeight: "70vh",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            flexDirection: "column",
            gap: "1.5rem",
            padding: "2rem",
          }}
        >
          <div
            style={{
              width: 64,
              height: 64,
              background: "var(--cream-dark)",
              borderRadius: "50%",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <Settings size={28} color="var(--muted)" />
          </div>
          <h2
            style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: "1.5rem",
              color: "var(--charcoal)",
            }}
          >
            Sign in to view your profile
          </h2>
          <div style={{ display: "flex", gap: "1rem" , paddingTop: "1rem"}}>
            <Link href="/login">
              <button className="btn-primary">Sign In</button>
            </Link>
            <Link href="/register">
              <button className="btn-outline">Create Account</button>
            </Link>
          </div>
        </div>
        <Footer />
      </>
    );
  }

  const initials = user.name
    .split(" ")
    .map((n: string) => n[0])
    .join("")
    .toUpperCase();
  const acceptedSwaps = swaps.filter((s) => s.status === "accepted").length;

  const handleLogout = () => {
    setUser(null);
    router.push("/");
  };

  const reviews = [
    {
      from: "Priya S.",
      rating: 5,
      text: "Super quick to respond, item was exactly as described. Would swap again!",
      item: "Vintage Linen Blazer",
    },
    {
      from: "Tara O.",
      rating: 5,
      text: "Lovely person to swap with. The cashmere sweater is gorgeous!",
      item: "Cashmere Crew Neck",
    },
    {
      from: "Maya R.",
      rating: 4,
      text: "Great communication, item arrived well-packaged.",
      item: "Wide Leg Trousers",
    },
  ];

  return (
    <>
      <Navbar />
      <main style={{ minHeight: "80vh" }}>
        {/* Profile Header */}
        <div
          style={{
            background: "linear-gradient(135deg, #e8f0e9, #f7f3ed, #f0e8dc)",
            padding: "3rem 1.5rem",
          }}
        >
          <div style={{ maxWidth: 900, margin: "0 auto" }}>
            <div
              style={{
                display: "flex",
                alignItems: "flex-start",
                gap: "1.5rem",
                flexWrap: "wrap",
              }}
            >
              <div
                style={{
                  width: 88,
                  height: 88,
                  borderRadius: "50%",
                  background:
                    "linear-gradient(135deg, var(--sage-light), var(--sage-dark))",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  color: "white",
                  fontFamily: "'Playfair Display', serif",
                  fontSize: "2rem",
                  fontWeight: 600,
                  flexShrink: 0,
                  boxShadow: "0 8px 24px rgba(0,0,0,0.12)",
                }}
              >
                {initials}
              </div>
              <div style={{ flex: 1 }}>
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "0.75rem",
                    marginBottom: "0.3rem",
                    flexWrap: "wrap",
                  }}
                >
                  <h1
                    style={{
                      fontFamily: "'Playfair Display', serif",
                      fontSize: "1.75rem",
                      color: "var(--charcoal)",
                    }}
                  >
                    {user.name}
                  </h1>
                  <button
                    style={{
                      background: "white",
                      border: "1.5px solid var(--cream-dark)",
                      borderRadius: 100,
                      padding: "0.25rem 0.75rem",
                      fontSize: "0.78rem",
                      fontFamily: "'DM Sans', sans-serif",
                      cursor: "pointer",
                      color: "var(--charcoal-light)",
                      display: "flex",
                      alignItems: "center",
                      gap: "0.3rem",
                    }}
                  >
                    <Edit2 size={11} /> Edit
                  </button>
                </div>
                <p
                  style={{
                    fontFamily: "'DM Sans', sans-serif",
                    fontSize: "0.85rem",
                    color: "var(--muted)",
                    marginBottom: "1rem",
                  }}
                >
                  {user.email}
                </p>

                <div
                  style={{
                    display: "flex",
                    gap: "1.5rem",
                    flexWrap: "wrap",
                    marginTop: "1.5rem",
                  }}
                >
                  {[
                    {
                      icon: Package,
                      value: items.slice(0, 3).length,
                      label: "Listings",
                    },
                    {
                      icon: ArrowLeftRight,
                      value: acceptedSwaps,
                      label: "Swaps",
                    },
                    { icon: Heart, value: favourites.length, label: "Saved" },
                    { icon: Star, value: "4.9", label: "Rating" },
                  ].map(({ icon: Icon, value, label }) => (
                    <div
                      key={label}
                      style={{
                        textAlign: "center",
                        background: "white",
                        borderRadius: 12,
                        padding: "1rem 1.5rem",
                        boxShadow: "0 2px 12px rgba(0,0,0,0.05)",
                      }}
                    >
                      <Icon
                        size={16}
                        style={{
                          color: "var(--sage)",
                          margin: "0 auto 0.3rem",
                          display: "block",
                        }}
                      />
                      <p
                        style={{
                          fontFamily: "'Playfair Display', serif",
                          fontWeight: 700,
                          fontSize: "1.1rem",
                          color: "var(--charcoal)",
                        }}
                      >
                        {value}
                      </p>
                      <p
                        style={{
                          fontSize: "0.72rem",
                          color: "var(--muted)",
                          fontFamily: "'DM Sans', sans-serif",
                        }}
                      >
                        {label}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <button
                onClick={handleLogout}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "0.4rem",
                  background: "white",
                  border: "1.5px solid var(--cream-dark)",
                  borderRadius: 100,
                  padding: "0.5rem 1rem",
                  fontFamily: "'DM Sans', sans-serif",
                  fontSize: "0.82rem",
                  cursor: "pointer",
                  color: "var(--charcoal-light)",
                  transition: "all 0.2s",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = "var(--error)";
                  e.currentTarget.style.color = "var(--error)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = "var(--cream-dark)";
                  e.currentTarget.style.color = "var(--charcoal-light)";
                }}
              >
                <LogOut size={14} /> Sign Out
              </button>
            </div>
          </div>
        </div>

        <div
          style={{ maxWidth: 900, margin: "0 auto", padding: "3rem 1.5rem" }}
        >
          {/* Listings */}
          <div>
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                marginBottom: "2rem",
              }}
            >
              <h2
                style={{
                  fontFamily: "'Playfair Display', serif",
                  fontSize: "1.1rem",
                  color: "var(--charcoal)",
                  fontWeight: 600,
                }}
              >
                Your Listed Items
              </h2>
              <button
                className="btn-primary"
                style={{ padding: "0.6rem 1.25rem", fontSize: "0.82rem" }}
                onClick={() => router.push("/add-item")}
              >
                + Add Item
              </button>
            </div>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fill, minmax(160px, 1fr))",
                gap: "1.5rem",
              }}
            >
              {items.slice(0, 4).map((item) => (
                <div
                  key={item.id}
                  style={{
                    background: "white",
                    borderRadius: 14,
                    overflow: "hidden",
                    border: "1px solid var(--cream-dark)",
                  }}
                >
                  <div style={{ aspectRatio: "3/4", position: "relative" }}>
                    <Image
                      src={item.image}
                      alt={item.title}
                      fill
                      style={{ objectFit: "cover" }}
                    />
                  </div>
                  <div style={{ padding: "0.75rem" }}>
                    <p
                      style={{
                        fontFamily: "'Playfair Display', serif",
                        fontSize: "0.82rem",
                        color: "var(--charcoal)",
                        marginBottom: "0.5rem",
                      }}
                    >
                      {item.title}
                    </p>
                    <span
                      style={{
                        background: "#e8f0e9",
                        color: "var(--sage-dark)",
                        padding: "0.1rem 0.5rem",
                        borderRadius: 100,
                        fontSize: "0.68rem",
                        fontFamily: "'DM Sans', sans-serif",
                      }}
                    >
                      Active
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
