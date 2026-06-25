"use client";

import React, { useEffect, useRef, useState } from "react";
import { Voice } from "@/lib/tts/types";

interface Props {
  label: string;
  value: Voice;
  onChange: (v: Voice) => void;
}

export default function VoicePicker({ label, value, onChange }: Props) {
  const [options, setOptions] = useState<Voice[]>([]);
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(false);
  const [previewing, setPreviewing] = useState(false);
  const [err, setErr] = useState<string | null>(null);
  const debounce = useRef<ReturnType<typeof setTimeout> | null>(null);

  async function load(q: string) {
    setLoading(true);
    try {
      const res = await fetch(`/api/voices?q=${encodeURIComponent(q)}`);
      const data = await res.json();
      const merged: Voice[] = [];
      const seen = new Set<string>();
      for (const v of [...(data.catalog || []), ...(data.results || [])]) {
        if (!seen.has(v.id)) {
          seen.add(v.id);
          merged.push(v);
        }
      }
      setOptions(merged);
    } catch {
      setOptions([]);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    load("");
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  function onSearch(q: string) {
    setQuery(q);
    if (debounce.current) clearTimeout(debounce.current);
    debounce.current = setTimeout(() => load(q), 350);
  }

  function onSelect(id: string) {
    const v = options.find((o) => o.id === id);
    if (v) onChange(v);
  }

  async function preview() {
    setPreviewing(true);
    setErr(null);
    try {
      const text =
        value.lang === "ru" ? "Привет! Это тест голоса." : "Hello! This is a voice test.";
      const res = await fetch("/api/tts", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text, voice: value }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Ошибка озвучки");
      const audio = new Audio(data.audioDataUri);
      await audio.play();
    } catch (e) {
      setErr(e instanceof Error ? e.message : String(e));
    } finally {
      setPreviewing(false);
    }
  }

  return (
    <div className="voice-picker">
      <label style={{ fontSize: 12, color: "var(--muted)" }}>{label}</label>
      <div className="voice-current">
        <span style={{ fontSize: 20 }}>{value.emoji}</span>
        <strong>{value.label}</strong>
        {value.requiresLatin && <span className="badge">транслит</span>}
        <span className="badge">{value.lang.toUpperCase()}</span>
      </div>

      <input
        className="input"
        placeholder="Поиск голоса…"
        value={query}
        onChange={(e) => onSearch(e.target.value)}
      />

      <select
        value={options.some((o) => o.id === value.id) ? value.id : ""}
        onChange={(e) => onSelect(e.target.value)}
      >
        {!options.some((o) => o.id === value.id) && (
          <option value="">{value.label} (выбран)</option>
        )}
        {options.map((o) => (
          <option key={o.id} value={o.id}>
            {o.emoji} {o.label}
            {o.category ? ` — ${o.category}` : ""}
          </option>
        ))}
      </select>

      <div className="row">
        <button className="btn btn-sm" onClick={preview} disabled={previewing}>
          {previewing ? <span className="spinner" /> : "▶ Прослушать"}
        </button>
        {loading && <span className="badge">загрузка…</span>}
      </div>
      {err && <div className="error">{err}</div>}
    </div>
  );
}
