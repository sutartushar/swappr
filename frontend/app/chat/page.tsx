"use client";
import { useState, useRef, useEffect } from "react";
import Navbar from "../components/Navbar";
import { Send, Search } from "lucide-react";

interface ChatMessage {
  id: number;
  text: string;
  from: "me" | "them";
  time: string;
}

interface Conversation {
  id: number;
  user: string;
  avatar: string;
  lastMessage: string;
  time: string;
  unread: number;
  messages: ChatMessage[];
}

const initConversations: Conversation[] = [
  {
    id: 1, user: "Priya S.", avatar: "PS", lastMessage: "I love your linen blazer! Would you consider swapping for my floral dress?", time: "2m ago", unread: 2,
    messages: [
      { id: 1, text: "Hi! I spotted your Zara linen blazer and I absolutely love it 😍", from: "them", time: "10:30" },
      { id: 2, text: "I have a gorgeous floral midi dress from & Other Stories that might interest you!", from: "them", time: "10:31" },
      { id: 3, text: "I love your linen blazer! Would you consider swapping for my floral dress?", from: "them", time: "10:32" },
    ]
  },
  {
    id: 2, user: "Tara O.", avatar: "TO", lastMessage: "Done! I'll ship it out tomorrow morning 📦", time: "1h ago", unread: 0,
    messages: [
      { id: 1, text: "Hey! Your ribbed knit set caught my eye. Is it still available?", from: "me", time: "9:00" },
      { id: 2, text: "Yes it is! I'd love to swap it. What do you have?", from: "them", time: "9:15" },
      { id: 3, text: "I have a cashmere crew neck in sage green, size M. Interested?", from: "me", time: "9:20" },
      { id: 4, text: "Perfect! Let's do it. I'll accept the swap request now.", from: "them", time: "9:35" },
      { id: 5, text: "Done! I'll ship it out tomorrow morning 📦", from: "them", time: "9:36" },
    ]
  },
  {
    id: 3, user: "Ananya K.", avatar: "AK", lastMessage: "Size L fits me perfectly, I think we're a match!", time: "Yesterday", unread: 0,
    messages: [
      { id: 1, text: "Hi Ananya! I was looking at your wide leg trousers.", from: "me", time: "Yesterday" },
      { id: 2, text: "Oh lovely! Are you a size L?", from: "them", time: "Yesterday" },
      { id: 3, text: "I am! Size L fits me perfectly, I think we're a match!", from: "them", time: "Yesterday" },
    ]
  },
];

export default function ChatPage() {
  const [conversations, setConversations] = useState<Conversation[]>(initConversations);
  const [activeId, setActiveId] = useState<number | null>(null);
  const [input, setInput] = useState("");
  const [search, setSearch] = useState("");
  const bottomRef = useRef<HTMLDivElement>(null);

  const active = conversations.find(c => c.id === activeId);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [active?.messages.length]);

  const sendMessage = () => {
    if (!input.trim() || !activeId) return;
    // TODO: Replace with real API call — POST /api/chat/messages { conversationId, text }
    const now = new Date();
    const time = `${now.getHours()}:${String(now.getMinutes()).padStart(2, "0")}`;
    setConversations(prev => prev.map(c =>
      c.id === activeId
        ? { ...c, messages: [...c.messages, { id: Date.now(), text: input.trim(), from: "me", time }], lastMessage: input.trim(), time: "Just now" }
        : c
    ));
    setInput("");
  };

  const handleSelect = (id: number) => {
    setActiveId(id);
    setConversations(prev => prev.map(c => c.id === id ? { ...c, unread: 0 } : c));
  };

  const filtered = conversations.filter(c => c.user.toLowerCase().includes(search.toLowerCase()));

  return (
    <>
      <Navbar />
      <div style={{ height: "calc(100vh - 68px)", display: "flex", background: "var(--cream)", overflow: "hidden" }}>
        {/* Sidebar */}
        <div style={{ width: 320, borderRight: "1px solid var(--cream-dark)", background: "white", display: "flex", flexDirection: "column", flexShrink: 0 }}>
          <div style={{ padding: "1.25rem", borderBottom: "1px solid var(--cream-dark)" }}>
            <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "1.3rem", color: "var(--charcoal)", marginBottom: "0.8rem" }}>Messages</h2>
            <div style={{ position: "relative" }}>
              <Search size={14} style={{ position: "absolute", left: "0.8rem", top: "50%", transform: "translateY(-50%)", color: "var(--muted)" }} />
              <input
                value={search}
                onChange={e => setSearch(e.target.value)}
                placeholder="Search conversations…"
                style={{ width: "100%", padding: "0.55rem 0.9rem 0.55rem 2.2rem", border: "1.5px solid var(--cream-dark)", borderRadius: 100, fontFamily: "'DM Sans', sans-serif", fontSize: "0.83rem", outline: "none", background: "var(--cream)" }}
                onFocus={e => (e.target.style.borderColor = "var(--sage)")}
                onBlur={e => (e.target.style.borderColor = "var(--cream-dark)")}
              />
            </div>
          </div>

          <div style={{ overflowY: "auto", flex: 1 }}>
            {filtered.map(conv => (
              <div
                key={conv.id}
                onClick={() => handleSelect(conv.id)}
                style={{
                  display: "flex", gap: "0.9rem", padding: "1rem 1.25rem", cursor: "pointer", alignItems: "center",
                  background: activeId === conv.id ? "#e8f0e9" : "white",
                  borderBottom: "1px solid var(--cream-dark)",
                  transition: "background 0.15s",
                }}
                onMouseEnter={e => { if (activeId !== conv.id) (e.currentTarget.style.background = "var(--cream)"); }}
                onMouseLeave={e => { if (activeId !== conv.id) (e.currentTarget.style.background = "white"); }}
              >
                <div style={{ width: 44, height: 44, borderRadius: "50%", background: "linear-gradient(135deg, var(--sage-light), var(--sage))", display: "flex", alignItems: "center", justifyContent: "center", color: "white", fontWeight: 700, fontSize: "0.8rem", flexShrink: 0 }}>{conv.avatar}</div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "0.2rem" }}>
                    <span style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 600, fontSize: "0.875rem", color: "var(--charcoal)" }}>{conv.user}</span>
                    <span style={{ fontSize: "0.7rem", color: "var(--muted)", fontFamily: "'DM Sans', sans-serif", flexShrink: 0 }}>{conv.time}</span>
                  </div>
                  <p style={{ fontSize: "0.78rem", color: "var(--muted)", fontFamily: "'DM Sans', sans-serif", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{conv.lastMessage}</p>
                </div>
                {conv.unread > 0 && (
                  <span style={{ width: 18, height: 18, background: "var(--sage)", borderRadius: "50%", fontSize: "0.65rem", color: "white", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 700, flexShrink: 0 }}>{conv.unread}</span>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Chat area */}
        <div style={{ flex: 1, display: "flex", flexDirection: "column", overflow: "hidden" }}>
          {!active ? (
            <div style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center", flexDirection: "column", gap: "1rem", color: "var(--muted)" }}>
              <Send size={40} style={{ opacity: 0.2 }} />
              <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.9rem" }}>Select a conversation to start chatting</p>
            </div>
          ) : (
            <>
              {/* Chat header */}
              <div style={{ padding: "1rem 1.5rem", background: "white", borderBottom: "1px solid var(--cream-dark)", display: "flex", alignItems: "center", gap: "0.75rem" }}>
                <div style={{ width: 38, height: 38, borderRadius: "50%", background: "linear-gradient(135deg, var(--sage-light), var(--sage))", display: "flex", alignItems: "center", justifyContent: "center", color: "white", fontWeight: 700, fontSize: "0.78rem" }}>{active.avatar}</div>
                <div>
                  <p style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 600, color: "var(--charcoal)", fontSize: "0.9rem" }}>{active.user}</p>
                  <p style={{ fontSize: "0.72rem", color: "var(--sage)", fontFamily: "'DM Sans', sans-serif" }}>● Online</p>
                </div>
              </div>

              {/* Messages */}
              <div style={{ flex: 1, overflowY: "auto", padding: "1.5rem", display: "flex", flexDirection: "column", gap: "0.75rem" }}>
                {active.messages.map(msg => (
                  <div key={msg.id} style={{ display: "flex", justifyContent: msg.from === "me" ? "flex-end" : "flex-start" }}>
                    <div style={{
                      maxWidth: "68%",
                      padding: "0.7rem 1rem",
                      borderRadius: msg.from === "me" ? "18px 18px 4px 18px" : "18px 18px 18px 4px",
                      background: msg.from === "me" ? "var(--sage)" : "white",
                      color: msg.from === "me" ? "white" : "var(--charcoal)",
                      fontFamily: "'DM Sans', sans-serif",
                      fontSize: "0.875rem",
                      lineHeight: 1.5,
                      boxShadow: "0 2px 8px rgba(0,0,0,0.06)",
                      border: msg.from === "me" ? "none" : "1px solid var(--cream-dark)",
                    }}>
                      <p>{msg.text}</p>
                      <p style={{ fontSize: "0.65rem", opacity: 0.65, marginTop: "0.3rem", textAlign: msg.from === "me" ? "right" : "left" }}>{msg.time}</p>
                    </div>
                  </div>
                ))}
                <div ref={bottomRef} />
              </div>

              {/* Input */}
              <div style={{ padding: "1rem 1.5rem", background: "white", borderTop: "1px solid var(--cream-dark)", display: "flex", gap: "0.75rem", alignItems: "center" }}>
                <input
                  value={input}
                  onChange={e => setInput(e.target.value)}
                  onKeyDown={e => e.key === "Enter" && sendMessage()}
                  placeholder="Type a message…"
                  style={{ flex: 1, padding: "0.7rem 1.1rem", border: "1.5px solid var(--cream-dark)", borderRadius: 100, fontFamily: "'DM Sans', sans-serif", fontSize: "0.875rem", outline: "none", background: "var(--cream)" }}
                  onFocus={e => (e.target.style.borderColor = "var(--sage)")}
                  onBlur={e => (e.target.style.borderColor = "var(--cream-dark)")}
                />
                <button
                  onClick={sendMessage}
                  style={{ width: 42, height: 42, borderRadius: "50%", background: "var(--sage)", border: "none", display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", transition: "background 0.2s", flexShrink: 0 }}
                  onMouseEnter={e => (e.currentTarget.style.background = "var(--sage-dark)")}
                  onMouseLeave={e => (e.currentTarget.style.background = "var(--sage)")}
                >
                  <Send size={16} color="white" />
                </button>
              </div>
            </>
          )}
        </div>
      </div>
      <style>{`
        @media (max-width: 640px) {
          div[style*="width: 320px"] { width: 100% !important; }
          div[style*="flex: 1"][style*="flexDirection: column"][style*="overflow: hidden"] { display: ${activeId ? "flex" : "none"} !important; }
        }
      `}</style>
    </>
  );
}
