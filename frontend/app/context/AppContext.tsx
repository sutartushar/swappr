"use client";
import React, { createContext, useContext, useState, ReactNode } from "react";
import axios from "axios";

export interface Item {
  id: number;
  title: string;
  brand: string;
  size: string;
  condition: "New" | "Like New" | "Good" | "Fair";
  category: string;
  owner: string;
  ownerAvatar: string;
  image: string;
  description: string;
  tags: string[];
  liked?: boolean;
}

export interface Swap {
  id: number;
  item: Item;
  withUser: string;
  theirItem: string;
  status: "pending" | "accepted" | "declined";
  date: string;
  initiatedByMe: boolean;
}

export interface Message {
  id: number;
  from: string;
  avatar: string;
  text: string;
  time: string;
  unread: boolean;
}

interface AuthResponse {
  token: string;
  user: { name: string; email: string };
}

interface AppContextType {
  registerUser: (
    name: string,
    email: string,
    password: string
  ) => Promise<AuthResponse>;
  loginUser: (
    email: string,
    password: string
  ) => Promise<AuthResponse>;
  user: { name: string; email: string } | null;
  setUser: (u: { name: string; email: string } | null) => void;
  favourites: number[];
  toggleFavourite: (id: number) => void;
  swaps: Swap[];
  updateSwap: (id: number, status: "accepted" | "declined") => void;
  items: Item[];
  selectedItem: Item | null;
  setSelectedItem: (item: Item | null) => void;
}

const sampleItems: Item[] = [
  { id: 1, title: "Vintage Linen Blazer", brand: "Zara", size: "M", condition: "Like New", category: "Tops", owner: "Maya R.", ownerAvatar: "MR", image: "https://images.unsplash.com/photo-1594938298603-c8148c4b7b4a?w=400&h=500&fit=crop", description: "A beautiful oatmeal linen blazer, barely worn. Perfect for summer events. Minor lint, otherwise pristine.", tags: ["linen", "blazer", "summer"], liked: false },
  { id: 2, title: "Floral Midi Dress", brand: "& Other Stories", size: "S", condition: "Good", category: "Dresses", owner: "Priya S.", ownerAvatar: "PS", image: "https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?w=400&h=500&fit=crop", description: "Gorgeous floral midi dress with ditsy print. Worn twice. Has pockets!", tags: ["floral", "midi", "summer"], liked: false },
  { id: 3, title: "Wide Leg Trousers", brand: "COS", size: "L", condition: "Like New", category: "Bottoms", owner: "Ananya K.", ownerAvatar: "AK", image: "https://images.unsplash.com/photo-1594938374182-a55955d8e5d6?w=400&h=500&fit=crop", description: "Slate grey wide leg trousers in a heavy crepe fabric. Timeless silhouette.", tags: ["trousers", "minimal", "work"], liked: false },
  { id: 4, title: "Cashmere Crew Neck", brand: "Uniqlo", size: "M", condition: "Good", category: "Tops", owner: "Leila M.", ownerAvatar: "LM", image: "https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=400&h=500&fit=crop", description: "Sage green cashmere-blend crew neck. Super soft. Light pilling at elbows.", tags: ["cashmere", "knitwear", "cozy"], liked: false },
  { id: 5, title: "Leather Shoulder Bag", brand: "Mango", size: "OS", condition: "Like New", category: "Accessories", owner: "Sofia B.", ownerAvatar: "SB", image: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=400&h=500&fit=crop", description: "Tan leather shoulder bag with gold hardware. Clean interior. One small scuff.", tags: ["leather", "bag", "tan"], liked: false },
  { id: 6, title: "Linen Shirt Dress", brand: "Arket", size: "S", condition: "New", category: "Dresses", owner: "Nia J.", ownerAvatar: "NJ", image: "https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?w=400&h=500&fit=crop", description: "Never worn. Tags still attached. Crisp white linen shirt dress, knee length.", tags: ["linen", "white", "dress"], liked: false },
  { id: 7, title: "Ribbed Knit Set", brand: "Weekday", size: "XS", condition: "Good", category: "Sets", owner: "Tara O.", ownerAvatar: "TO", image: "https://images.unsplash.com/photo-1589465885857-44edb59bbff2?w=400&h=500&fit=crop", description: "Terracotta ribbed knit co-ord set. Top and wide-leg trousers. Cozy and stylish.", tags: ["knit", "set", "terracotta"], liked: false },
  { id: 8, title: "Suede Loafers", brand: "Vagabond", size: "38", condition: "Fair", category: "Shoes", owner: "Hannah C.", ownerAvatar: "HC", image: "https://images.unsplash.com/photo-1516478177764-9fe5bd7e9717?w=400&h=500&fit=crop", description: "Camel suede loafers with slight wear on soles. Still plenty of life!", tags: ["loafers", "suede", "shoes"], liked: false },
];

const sampleSwaps: Swap[] = [
  { id: 1, item: sampleItems[0], withUser: "Priya S.", theirItem: "Floral Midi Dress", status: "pending", date: "2025-05-01", initiatedByMe: false },
  { id: 2, item: sampleItems[2], withUser: "Ananya K.", theirItem: "Wide Leg Trousers", status: "accepted", date: "2025-04-28", initiatedByMe: true },
  { id: 3, item: sampleItems[4], withUser: "Sofia B.", theirItem: "Leather Shoulder Bag", status: "declined", date: "2025-04-22", initiatedByMe: true },
  { id: 4, item: sampleItems[6], withUser: "Tara O.", theirItem: "Ribbed Knit Set", status: "pending", date: "2025-05-03", initiatedByMe: false },
];

const AppContext = createContext<AppContextType | null>(null);

export function AppProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<{ name: string; email: string } | null>(null);
  const [favourites, setFavourites] = useState<number[]>([]);
  const [swaps, setSwaps] = useState<Swap[]>(sampleSwaps);
  const [items] = useState<Item[]>(sampleItems);
  const [selectedItem, setSelectedItem] = useState<Item | null>(null);

  const toggleFavourite = (id: number) => {
    setFavourites(prev => prev.includes(id) ? prev.filter(f => f !== id) : [...prev, id]);
  };

  const updateSwap = (id: number, status: "accepted" | "declined") => {
    setSwaps(prev => prev.map(s => s.id === id ? { ...s, status } : s));
  };

  //*register user
  const registerUser = async (
    name: string,
    email: string,
    password: string
  ): Promise<AuthResponse> => {
    try {
      const response = await axios.post(
        "http://localhost:5000/api/auth/register",
        {
          name,
          email,
          password,
        }
      );

      // save token
      localStorage.setItem("token", response.data.token);

      // save user in state
      setUser(response.data.user);
      console.log(response.data);
      return response.data;
    } catch (error) {
      console.error(error);
      throw error;
    }
  };

  //! login user
  const loginUser = async (
    email: string,
    password: string
  ): Promise<AuthResponse> => {
    try {
      const response = await axios.post(
        "http://localhost:5000/api/auth/login",
        {
          email,
          password,
        }
      );

      localStorage.setItem("token", response.data.token);

      setUser(response.data.user);

      return response.data;
    } catch (error: unknown) {
      if (axios.isAxiosError(error)) {
        throw error.response?.data || { message: "Something went wrong" };
      }
      throw {
        message: "Something went wrong",
      };
    }
  };


  return (
    <AppContext.Provider value={{ loginUser, registerUser, user, setUser, favourites, toggleFavourite, swaps, updateSwap, items, selectedItem, setSelectedItem }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useApp must be used within AppProvider");
  return ctx;
}
