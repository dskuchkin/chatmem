"use client";

import React, { useMemo, useState } from "react";
import dynamic from "next/dynamic";
import VoicePicker from "@/components/VoicePicker";
import { Voice } from "@/lib/tts/types";
import { FAKEYOU_VOICES, MOCK_VOICES } from "@/lib/tts/voices";
import {
  ChatProject,
  ChatTheme,
  DEFAULT_OPTIONS,
  Message,
  Side,
  VoicedMessage,
} from "@/lib/types";
import { buildChatVideoProps } from "@/lib/timeline";
import { estimateSpeechSeconds } from "@/lib/estimate";

const Preview = dynamic(() => import("@/components/Preview"), { ssr: false });

const uid = () => Math.random().toString(36).slice(2, 9);

const findOr = (list: Voice[], id: string, fallback: Voice) =>
  list.find((v) => v.id === id) || fallback;

const defaultRight = findOr(FAKEYOU_VOICES, "fy-spongebob", MOCK_VOICES[0]);
const defaultLeft = findOr(FAKEYOU_VOICES, "fy-illidan", MOCK_VOICES[1]);

const initialMessages: Message[] = [
  { id: uid(), side: "left", text: "Ты где? Я тебя жду уже час 😤" },
  { id: uid(), side: "right", text: "Дома сижу, а что?" },
  { id: uid(), side: "left", text: "Мы же договорились встретиться!" },
  { id: uid(), side: "right", text: "Ой... я забыл 🤡" },
];

export default function Home() {
  const [leftName, setLeftName] = useState("Иллидан");
  const [rightName, setRightName] = useState("Спанч Боб");
  const [leftVoice, setLeftVoice] = useState<Voice>(defaultLeft);
  const [rightVoice, setRightVoice] = useState<Voice>(defaultRight);
  const [leftAvatar, setLeftAvatar] = useState<string | undefined>(undefined);
  const [theme, setTheme] = useState<ChatTheme>("dark");
  const [showTyping, setShowTyping] = useState(true);
  const [messages, setMessages] = useState<Message[]>(initialMessages);

  const [generating, setGenerating] = useState(false);
  const [resultUrl, setResultUrl] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const project: ChatProject = useMemo(
    () => ({
      left: { name: leftName, voice: leftVoice, avatarColor: "#c0563f", avatarUrl: leftAvatar },
      right: { name: rightName, voice: rightVoice, avatarColor: "#3a8a6e" },
      theme,
      messages,
      options: { ...DEFAULT_OPTIONS, showTyping },
    }),
    [leftName, rightName, leftVoice, rightVoice, leftAvatar, theme, messages, showTyping],
  );

  // Preview uses estimated durations (no audio) so it updates instantly.
  const previewProps = useMemo(() => {
    const voiced: VoicedMessage[] = messages.map((m) => ({
      ...m,
      audioUrl: null,
      durationSeconds: estimateSpeechSeconds(m.text),
    }));
    return buildChatVideoProps(project, voiced);
  }, [project, messages]);

  function updateMessage(id: string, patch: Partial<Message>) {
    setMessages((ms) => ms.map((m) => (m.id === id ? { ...m, ...patch } : m)));
  }
  function removeMessage(id: string) {
    setMessages((ms) => ms.filter((m) => m.id !== id));
  }
  function addMessage(side: Side) {
    setMessages((ms) => [...ms, { id: uid(), side, text: "" }]);
  }
  function move(id: string, dir: -1 | 1) {
    setMessages((ms) => {
      const i = ms.findIndex((m) => m.id === id);
      const j = i + dir;
      if (i < 0 || j < 0 || j >= ms.length) return ms;
      const copy = [...ms];
      [copy[i], copy[j]] = [copy[j], copy[i]];
      return copy;
    });
  }

  function onAvatarFile(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => setLeftAvatar(reader.result as string);
    reader.readAsDataURL(file);
  }

  async function handleGenerate() {
    setGenerating(true);
    setError(null);
    setResultUrl(null);
    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ project }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Ошибка генерации");
      setResultUrl(data.url);
    } catch (e) {
      setError(e instanceof Error ? e.message : String(e));
    } finally {
      setGenerating(false);
    }
  }

  return (
    <div className="app">
      <h1>🎬 ChatMem</h1>
      <p className="subtitle">
        Генератор мем-видео переписок в стиле Telegram с озвучкой — для Reels (1080×1920)
      </p>

      <div className="layout">
        {/* ---- LEFT: editor ---- */}
        <div>
          <div className="panel">
            <h2>Участники</h2>
            <div className="row">
              <div className="field">
                <label>Имя собеседника (в шапке)</label>
                <input
                  className="input"
                  value={leftName}
                  onChange={(e) => setLeftName(e.target.value)}
                />
              </div>
              <div className="field">
                <label>Имя «нас»</label>
                <input
                  className="input"
                  value={rightName}
                  onChange={(e) => setRightName(e.target.value)}
                />
              </div>
            </div>
            <div className="row" style={{ marginTop: 12 }}>
              <div className="field">
                <label>Аватар собеседника</label>
                <input type="file" accept="image/*" onChange={onAvatarFile} />
              </div>
            </div>
          </div>

          <div className="panel">
            <h2>Голоса</h2>
            <div className="row" style={{ alignItems: "flex-start", gap: 24 }}>
              <div style={{ flex: 1 }}>
                <VoicePicker label="🟦 Собеседник (слева)" value={leftVoice} onChange={setLeftVoice} />
              </div>
              <div style={{ flex: 1 }}>
                <VoicePicker label="🟩 Мы (справа)" value={rightVoice} onChange={setRightVoice} />
              </div>
            </div>
          </div>

          <div className="panel">
            <h2>Оформление</h2>
            <div className="row">
              <div className="field" style={{ maxWidth: 200 }}>
                <label>Тема</label>
                <select value={theme} onChange={(e) => setTheme(e.target.value as ChatTheme)}>
                  <option value="dark">Тёмная</option>
                  <option value="light">Светлая</option>
                </select>
              </div>
              <label className="pill" onClick={() => setShowTyping((v) => !v)}>
                <input type="checkbox" checked={showTyping} readOnly /> «печатает…»
              </label>
            </div>
          </div>

          <div className="panel">
            <h2>Сообщения</h2>
            {messages.map((m, idx) => (
              <div className="msg" key={m.id}>
                <div className="side-toggle">
                  <span
                    className={`pill ${m.side === "left" ? "active-left" : ""}`}
                    onClick={() => updateMessage(m.id, { side: "left" })}
                  >
                    Собеседник
                  </span>
                  <span
                    className={`pill ${m.side === "right" ? "active-right" : ""}`}
                    onClick={() => updateMessage(m.id, { side: "right" })}
                  >
                    Мы
                  </span>
                </div>
                <textarea
                  className="textarea"
                  value={m.text}
                  placeholder="Текст сообщения…"
                  onChange={(e) => updateMessage(m.id, { text: e.target.value })}
                />
                <div className="msg-controls">
                  <button className="btn btn-sm" onClick={() => move(m.id, -1)} disabled={idx === 0}>
                    ↑
                  </button>
                  <button
                    className="btn btn-sm"
                    onClick={() => move(m.id, 1)}
                    disabled={idx === messages.length - 1}
                  >
                    ↓
                  </button>
                  <button className="btn btn-sm btn-danger" onClick={() => removeMessage(m.id)}>
                    ✕
                  </button>
                </div>
              </div>
            ))}
            <div className="row" style={{ marginTop: 10 }}>
              <button className="btn" onClick={() => addMessage("left")}>
                + Собеседник
              </button>
              <button className="btn" onClick={() => addMessage("right")}>
                + Мы
              </button>
            </div>
          </div>
        </div>

        {/* ---- RIGHT: preview + generate ---- */}
        <div className="preview-wrap">
          <div className="panel">
            <h2>Превью</h2>
            <Preview props={previewProps} />
            <p className="hint">
              Превью показывает вёрстку и тайминги (длительность оценочная, без звука). Реальная
              озвучка добавляется при генерации.
            </p>
          </div>

          <div className="panel">
            <button
              className="btn btn-primary"
              style={{ width: "100%" }}
              onClick={handleGenerate}
              disabled={generating || messages.length === 0}
            >
              {generating ? (
                <>
                  <span className="spinner" /> Генерация…
                </>
              ) : (
                "🎥 Сгенерировать видео"
              )}
            </button>
            {error && <div className="error">{error}</div>}
            {resultUrl && (
              <div className="result">
                <video src={resultUrl} controls />
                <a className="btn" style={{ display: "block", textAlign: "center", marginTop: 8 }} href={resultUrl} download>
                  ⬇ Скачать mp4
                </a>
              </div>
            )}
            <p className="hint">
              Генерация озвучивает каждое сообщение и рендерит вертикальное видео. На бесплатной
              очереди FakeYou это может занять время.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
