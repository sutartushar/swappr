"use client";
import { useState } from "react";
import { ArrowRight, Recycle, Leaf, Users, Sparkles } from "lucide-react";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import ItemCard from "./components/ItemCard";
import ItemModal from "./components/ItemModal";
import { useApp } from "./context/AppContext";
import Link from "next/link";
import Image from "next/image";

const categories = ["All", "Dresses", "Tops", "Bottoms", "Accessories", "Shoes", "Sets"];

const testimonials = [
  { name: "Zara M.", avatar: "ZM", text: "I've done 12 swaps and my wardrobe has completely transformed. Zero guilt, all style!", location: "London" },
  { name: "Priya K.", avatar: "PK", text: "Found my dream linen blazer here. The community is so warm and honest.", location: "Mumbai" },
  { name: "Sofia L.", avatar: "SL", text: "Addictive in the best way. I refresh my wardrobe every month without spending a penny.", location: "Barcelona" },
];

const stats = [
  { icon: Recycle, value: "24K+", label: "Swaps completed" },
  { icon: Leaf, value: "8 tonnes", label: "Waste diverted" },
  { icon: Users, value: "12K+", label: "Active swappers" },
];

export default function HomePage() {
  const [activeCategory, setActiveCategory] = useState("All");
  const { items } = useApp();
  const filtered = activeCategory === "All" ? items : items.filter(i => i.category === activeCategory);

  return (
    <>
      <Navbar />
      <main>
        {/* Hero */}
        <section style={{ background: "linear-gradient(135deg, #e8f0e9 0%, #f7f3ed 50%, #f0e8dc 100%)", padding: "5rem 1.5rem", position: "relative", overflow: "hidden" }}>
          <div style={{ position: "absolute", top: -60, right: -60, width: 300, height: 300, borderRadius: "50%", background: "rgba(122,158,126,0.12)", pointerEvents: "none" }} />
          <div style={{ position: "absolute", bottom: -80, left: -40, width: 240, height: 240, borderRadius: "50%", background: "rgba(139,111,71,0.08)", pointerEvents: "none" }} />
          <div style={{ maxWidth: 1280, margin: "0 auto", display: "grid", gridTemplateColumns: "1fr 1fr", gap: "3rem", alignItems: "center" }}>
            <div>
              <div style={{ display: "inline-flex", alignItems: "center", gap: "0.4rem", background: "#e8f0e9", color: "var(--sage-dark)", borderRadius: 100, padding: "0.35rem 1rem", fontSize: "0.8rem", fontFamily: "'DM Sans', sans-serif", fontWeight: 500, marginBottom: "1.5rem" }}>
                <Sparkles size={13} /> Sustainable fashion starts here
              </div>
              <h1 style={{ fontSize: "clamp(2.2rem, 5vw, 3.5rem)", fontFamily: "'Playfair Display', serif", color: "var(--charcoal)", lineHeight: 1.15, marginBottom: "1.25rem" }}>
                Swap clothes.<br /><em style={{ color: "var(--sage-dark)" }}>Swap stories.</em><br />Save the planet.
              </h1>
              <p style={{ fontSize: "1rem", color: "var(--charcoal-light)", lineHeight: 1.75, fontFamily: "'DM Sans', sans-serif", marginBottom: "2rem", maxWidth: 440 }}>
                Give your wardrobe a refresh without spending a cent. Trade pieces you no longer wear for ones you&apos;ll truly love.
              </p>
              <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap" }}>
                <button className="btn-primary" style={{ fontSize: "0.95rem", padding: "0.8rem 1.8rem" }}>Start Swapping <ArrowRight size={16} /></button>
                <Link href="/register"><button className="btn-outline" style={{ fontSize: "0.95rem", padding: "0.8rem 1.8rem" }}>Join for Free</button></Link>
              </div>
              <div style={{ display: "flex", gap: "2rem", marginTop: "2.5rem", flexWrap: "wrap" }}>
                {stats.map(({ icon: Icon, value, label }) => (
                  <div key={label} style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
                    <div style={{ width: 34, height: 34, background: "var(--sage)", borderRadius: 8, display: "flex", alignItems: "center", justifyContent: "center" }}><Icon size={16} color="white" /></div>
                    <div>
                      <p style={{ fontFamily: "'Playfair Display', serif", fontWeight: 600, fontSize: "1rem", color: "var(--charcoal)", lineHeight: 1 }}>{value}</p>
                      <p style={{ fontSize: "0.72rem", color: "var(--muted)", fontFamily: "'DM Sans', sans-serif" }}>{label}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div style={{ maxWidth: 500, width: "100%", marginLeft: "auto", borderRadius: 20, overflow: "hidden", boxShadow: "0 18px 40px rgba(0,0,0,0.15)", position: "relative", aspectRatio: "4 / 5", animation: "fadeUp 0.6s ease both" }}>
              <Image
                src="/hero.jpg"
                alt="Hero fashion look"
                fill
                priority
                sizes="(max-width: 768px) 100vw, 500px"
                style={{ objectFit: "cover" }}
              />
            </div>
          </div>
          <style>{`@media(max-width:768px){section>div{grid-template-columns:1fr!important}section>div>div:last-child{display:none!important}}`}</style>
        </section>

        {/* Browse */}
        <section style={{ padding: "4rem 1.5rem", maxWidth: 1280, margin: "0 auto" }}>
          <div style={{ marginBottom: "2rem" }}>
            <p style={{ fontSize: "0.75rem", color: "var(--muted)", textTransform: "uppercase", letterSpacing: "0.1em", fontFamily: "'DM Sans', sans-serif", marginBottom: "0.4rem" }}>Discover</p>
            <h2 style={{ fontSize: "clamp(1.6rem, 3vw, 2.2rem)", fontFamily: "'Playfair Display', serif", color: "var(--charcoal)" }}>Latest pieces to swap</h2>
          </div>
          <div style={{ display: "flex", gap: "0.5rem", marginBottom: "2rem", flexWrap: "wrap" }}>
            {categories.map(cat => (
              <button key={cat} onClick={() => setActiveCategory(cat)} style={{ padding: "0.45rem 1.1rem", borderRadius: 100, border: "1.5px solid", borderColor: activeCategory === cat ? "var(--sage)" : "var(--cream-dark)", background: activeCategory === cat ? "var(--sage)" : "white", color: activeCategory === cat ? "white" : "var(--charcoal-light)", fontFamily: "'DM Sans', sans-serif", fontSize: "0.83rem", fontWeight: 500, cursor: "pointer", transition: "all 0.2s" }}>{cat}</button>
            ))}
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))", gap: "1.25rem" }}>
            {filtered.map(item => <ItemCard key={item.id} item={item} />)}
          </div>
        </section>

        {/* How It Works */}
        <section style={{ background: "white", padding: "4rem 1.5rem" }}>
          <div style={{ maxWidth: 1280, margin: "0 auto" }}>
            <div style={{ textAlign: "center", marginBottom: "3rem" }}>
              <p style={{ fontSize: "0.75rem", color: "var(--muted)", textTransform: "uppercase", letterSpacing: "0.1em", fontFamily: "'DM Sans', sans-serif", marginBottom: "0.5rem" }}>Simple & Sustainable</p>
              <h2 style={{ fontSize: "clamp(1.6rem, 3vw, 2.2rem)", fontFamily: "'Playfair Display', serif", color: "var(--charcoal)" }}>How Swappr works</h2>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: "2rem" }}>
              {[{ step: "01", title: "List your piece", desc: "Photo, condition, size. Takes 60 seconds." }, { step: "02", title: "Browse & discover", desc: "Find something you love from our community." }, { step: "03", title: "Propose a swap", desc: "Offer one of your items in exchange." }, { step: "04", title: "Swap & enjoy", desc: "Agree on the trade, ship it, done!" }].map(({ step, title, desc }) => (
                <div key={step} style={{ textAlign: "center", padding: "1.5rem 1rem" }}>
                  <div style={{ width: 52, height: 52, borderRadius: "50%", background: "linear-gradient(135deg, var(--sage-light), var(--sage))", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 1rem", color: "white", fontFamily: "'Playfair Display', serif", fontWeight: 700, fontSize: "1rem" }}>{step}</div>
                  <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: "1.1rem", color: "var(--charcoal)", marginBottom: "0.5rem" }}>{title}</h3>
                  <p style={{ fontSize: "0.875rem", color: "var(--muted)", fontFamily: "'DM Sans', sans-serif", lineHeight: 1.6 }}>{desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Testimonials */}
        <section style={{ padding: "4rem 1.5rem", background: "linear-gradient(135deg, #e8f0e9 0%, #f7f3ed 100%)" }}>
          <div style={{ maxWidth: 1280, margin: "0 auto" }}>
            <div style={{ textAlign: "center", marginBottom: "3rem" }}>
              <p style={{ fontSize: "0.75rem", color: "var(--muted)", textTransform: "uppercase", letterSpacing: "0.1em", fontFamily: "'DM Sans', sans-serif", marginBottom: "0.5rem" }}>Community love</p>
              <h2 style={{ fontSize: "clamp(1.6rem, 3vw, 2.2rem)", fontFamily: "'Playfair Display', serif", color: "var(--charcoal)" }}>What swappers say</h2>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: "1.5rem" }}>
              {testimonials.map(({ name, avatar, text, location }) => (
                <div key={name} style={{ background: "white", borderRadius: 20, padding: "2rem", boxShadow: "0 4px 20px rgba(0,0,0,0.05)", border: "1px solid rgba(255,255,255,0.8)" }}>
                  <div style={{ display: "flex", gap: "0.25rem", marginBottom: "1rem" }}>
                    {[...Array(5)].map((_, i) => <span key={i} style={{ color: "#f39c12", fontSize: "0.9rem" }}>★</span>)}
                  </div>
                  <p style={{ fontSize: "0.9rem", color: "var(--charcoal-light)", lineHeight: 1.7, fontFamily: "'DM Sans', sans-serif", marginBottom: "1.25rem", fontStyle: "italic" }}>&ldquo;{text}&rdquo;</p>
                  <div style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
                    <div style={{ width: 40, height: 40, borderRadius: "50%", background: "var(--sage)", display: "flex", alignItems: "center", justifyContent: "center", color: "white", fontWeight: 700, fontSize: "0.8rem" }}>{avatar}</div>
                    <div>
                      <p style={{ fontWeight: 600, fontSize: "0.875rem", fontFamily: "'DM Sans', sans-serif", color: "var(--charcoal)" }}>{name}</p>
                      <p style={{ fontSize: "0.75rem", color: "var(--muted)", fontFamily: "'DM Sans', sans-serif" }}>{location}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Banner */}
        <section style={{ background: "var(--charcoal)", padding: "4rem 1.5rem", textAlign: "center" }}>
          <div style={{ maxWidth: 600, margin: "0 auto" }}>
            <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(1.8rem, 4vw, 2.6rem)", color: "white", marginBottom: "1rem" }}>
              Ready to swap <em style={{ color: "var(--sage-light)" }}>something beautiful</em>?
            </h2>
            <p style={{ color: "#aaa", fontFamily: "'DM Sans', sans-serif", fontSize: "0.95rem", lineHeight: 1.7, marginBottom: "2rem" }}>Join thousands of conscious fashionistas giving clothes a second life.</p>
            <Link href="/register"><button className="btn-primary" style={{ fontSize: "1rem", padding: "0.9rem 2.2rem" }}>Create Free Account <ArrowRight size={16} /></button></Link>
          </div>
        </section>
      </main>
      <Footer />
      <ItemModal />
    </>
  );
}
