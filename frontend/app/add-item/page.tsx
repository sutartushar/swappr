"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { Upload, X } from "lucide-react";

export default function AddItemPage() {
  const router = useRouter();
  const [form, setForm] = useState({
    title: "",
    brand: "",
    size: "",
    category: "",
    condition: "Good",
    image: "",
    description: "",
  });
  const [preview, setPreview] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  const update = (key: keyof typeof form, value: string) => {
    setForm((prev) => ({ ...prev, [key]: value }));
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      // Validate file type
      if (!file.type.startsWith("image/")) {
        alert("Please upload an image file");
        return;
      }

      // Create preview
      const reader = new FileReader();
      reader.onloadend = () => {
        const base64 = reader.result as string;
        setPreview(base64);
        update("image", base64);
      };
      reader.readAsDataURL(file);
    }
  };

  const removeImage = () => {
    setPreview(null);
    update("image", "");
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);

    // Placeholder until backend product API is connected.
    setTimeout(() => {
      setSaving(false);
      router.push("/profile");
    }, 400);
  };

  return (
    <>
      <Navbar />
      <main
        style={{
          minHeight: "80vh",
          background: "var(--cream)",
          padding: "2rem 1rem",
        }}
      >
        <div
          style={{
            maxWidth: 720,
            margin: "0 auto",
            background: "white",
            border: "1px solid var(--cream-dark)",
            borderRadius: 16,
            padding: "1.25rem",
          }}
        >
          <h1
            style={{
              fontFamily: "'Playfair Display', serif",
              color: "var(--charcoal)",
              marginBottom: "0.25rem",
            }}
          >
            Add Product
          </h1>
          <p
            style={{
              fontFamily: "'DM Sans', sans-serif",
              color: "var(--muted)",
              fontSize: "0.9rem",
              marginBottom: "1.25rem",
            }}
          >
            Add the details of the item you want to swap.
          </p>

          <form
            onSubmit={handleSubmit}
            style={{ display: "grid", gap: "0.9rem" }}
          >
            <input
              className="input-field"
              placeholder="Title"
              value={form.title}
              onChange={(e) => update("title", e.target.value)}
              required
            />
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: "0.75rem",
              }}
            >
              <input
                className="input-field"
                placeholder="Brand"
                value={form.brand}
                onChange={(e) => update("brand", e.target.value)}
                required
              />
              <input
                className="input-field"
                placeholder="Size"
                value={form.size}
                onChange={(e) => update("size", e.target.value)}
                required
              />
            </div>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: "0.75rem",
              }}
            >
              <input
                className="input-field"
                placeholder="Category"
                value={form.category}
                onChange={(e) => update("category", e.target.value)}
                required
              />
              <select
                className="input-field"
                value={form.condition}
                onChange={(e) => update("condition", e.target.value)}
              >
                <option>New</option>
                <option>Like New</option>
                <option>Good</option>
                <option>Fair</option>
              </select>
            </div>

            {/* Image Upload Section */}
            <div
              style={{
                border: "2px dashed var(--cream-dark)",
                borderRadius: 12,
                padding: "2rem 1rem",
                textAlign: "center",
                background: "var(--cream)",
                position: "relative",
              }}
            >
              {preview ? (
                <div style={{ position: "relative" }}>
                  <img
                    src={preview}
                    alt="Preview"
                    style={{
                      maxWidth: "100%",
                      maxHeight: 300,
                      borderRadius: 8,
                      marginBottom: "1rem",
                    }}
                  />
                  <button
                    type="button"
                    onClick={removeImage}
                    style={{
                      position: "absolute",
                      top: "0.5rem",
                      right: "0.5rem",
                      background: "var(--error)",
                      color: "white",
                      border: "none",
                      borderRadius: "50%",
                      width: 32,
                      height: 32,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      cursor: "pointer",
                      fontSize: "0.75rem",
                    }}
                  >
                    <X size={16} />
                  </button>
                  <p
                    style={{
                      fontFamily: "'DM Sans', sans-serif",
                      fontSize: "0.85rem",
                      color: "var(--muted)",
                      marginTop: "0.5rem",
                    }}
                  >
                    Click below to change image
                  </p>
                </div>
              ) : (
                <div>
                  <Upload
                    size={28}
                    style={{
                      color: "var(--sage)",
                      margin: "0 auto 0.5rem",
                      display: "block",
                    }}
                  />
                  <p
                    style={{
                      fontFamily: "'Playfair Display', serif",
                      fontSize: "1rem",
                      color: "var(--charcoal)",
                      margin: "0.5rem 0 0.25rem",
                    }}
                  >
                    Upload Product Image
                  </p>
                  <p
                    style={{
                      fontFamily: "'DM Sans', sans-serif",
                      fontSize: "0.85rem",
                      color: "var(--muted)",
                    }}
                  >
                    Click to browse or drag and drop
                  </p>
                </div>
              )}
              <input
                type="file"
                accept="image/*"
                onChange={handleImageUpload}
                required={!preview}
                style={{
                  position: "absolute",
                  top: 0,
                  left: 0,
                  width: "100%",
                  height: "100%",
                  opacity: 0,
                  cursor: "pointer",
                }}
              />
            </div>

            <textarea
              className="input-field"
              placeholder="Description"
              value={form.description}
              onChange={(e) => update("description", e.target.value)}
              rows={4}
              required
            />

            <div
              style={{
                display: "flex",
                gap: "0.75rem",
                justifyContent: "flex-end",
              }}
            >
              <button
                type="button"
                className="btn-outline"
                onClick={() => router.push("/profile")}
              >
                Cancel
              </button>
              <button type="submit" className="btn-primary" disabled={saving}>
                {saving ? "Saving..." : "Save Item"}
              </button>
            </div>
          </form>
        </div>
      </main>
      <Footer />
    </>
  );
}
