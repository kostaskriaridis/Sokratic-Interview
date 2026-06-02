"use client";

import { useState } from "react";

const SERVER_URL =
  process.env.NEXT_PUBLIC_SERVER_URL ?? "http://localhost:4000";

export default function CreatePresentation() {
  const [title, setTitle] = useState("");
  const [markdown, setMarkdown] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleCreate() {
    if (!title.trim() || loading) return;

    setLoading(true);
    setError("");
    setMarkdown("");

    try {
      const res = await fetch(`${SERVER_URL}/create`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title }),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.error ?? `Server responded with ${res.status}`);
        return;
      }

      setMarkdown(data.markdown ?? "");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Request failed");
    } finally {
      setLoading(false);
    }
  }

  return (
    <section style={{ marginTop: "2rem" }}>
      <h2>Создать презентацию</h2>

      <div style={{ display: "flex", gap: "0.5rem", maxWidth: "640px" }}>
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleCreate()}
          placeholder="Тема презентации"
          disabled={loading}
          style={{
            flex: 1,
            padding: "0.5rem 0.75rem",
            fontSize: "1rem",
            border: "1px solid #ccc",
            borderRadius: "8px",
          }}
        />
        <button
          onClick={handleCreate}
          disabled={loading || !title.trim()}
          style={{
            padding: "0.5rem 1rem",
            fontSize: "1rem",
            border: "none",
            borderRadius: "8px",
            background: loading || !title.trim() ? "#999" : "#0070f3",
            color: "#fff",
            cursor: loading || !title.trim() ? "default" : "pointer",
          }}
        >
          {loading ? "Создаём…" : "Создать"}
        </button>
      </div>

      {error && (
        <p style={{ color: "#c00", marginTop: "1rem" }}>Ошибка: {error}</p>
      )}

      {markdown && (
        <pre
          style={{
            background: "#f4f4f4",
            padding: "1rem",
            borderRadius: "8px",
            overflowX: "auto",
            marginTop: "1rem",
            whiteSpace: "pre-wrap",
          }}
        >
          {markdown}
        </pre>
      )}
    </section>
  );
}
