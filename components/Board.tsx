"use client";

import { useCallback, useEffect, useState } from "react";
import type { Block } from "@/data/types";
import Banner from "./Banner";
import Footer from "./Footer";
import SessionPanel from "./SessionPanel";
import VideoModal from "./VideoModal";

/** A training block's board: banner, session tabs, the active session and the footer. */
export default function Board({ block }: { block: Block }) {
  const { sessions } = block;
  const [cur, setCur] = useState(sessions[0].id);
  const [video, setVideo] = useState<string | null>(null);
  const closeVideo = useCallback(() => setVideo(null), []);
  const active = sessions.find((s) => s.id === cur) ?? sessions[0];

  // Open the session named in the URL hash (e.g. #gym from the landing page).
  useEffect(() => {
    const fromHash = () => {
      const id = decodeURIComponent(window.location.hash.slice(1));
      if (sessions.some((s) => s.id === id)) setCur(id);
    };
    fromHash();
    window.addEventListener("hashchange", fromHash);
    return () => window.removeEventListener("hashchange", fromHash);
  }, [sessions]);

  // Keyboard: 1-9 jump to a session, ←/→ cycle (off while the video is open).
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (video) return;
      const t = e.target as HTMLElement;
      if (t.closest?.("input,select,textarea,[contenteditable]")) return;
      const n = parseInt(e.key, 10);
      if (n >= 1 && n <= 9 && sessions[n - 1]) setCur(sessions[n - 1].id);
      if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
        const i = sessions.findIndex((s) => s.id === cur);
        const step = e.key === "ArrowRight" ? 1 : sessions.length - 1;
        setCur(sessions[(i + step) % sessions.length].id);
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [sessions, cur, video]);

  return (
    <>
      <Banner
        tagline={`Block ${block.number} · ${block.name}`}
        chips={{ focus: active.focus }}
        backLink
      />

      <nav role="tablist">
        {sessions.map((s) => (
          <button
            key={s.id}
            className="tab"
            role="tab"
            aria-selected={s.id === active.id}
            style={s.alignRight ? { marginLeft: "auto" } : undefined}
            onClick={() => setCur(s.id)}
          >
            {s.tabShort ? (
              <>
                <span className="tab-full">{s.tab}</span>
                <span className="tab-short">{s.tabShort}</span>
              </>
            ) : (
              s.tab
            )}{" "}
            <i>{s.tabSub}</i>
          </button>
        ))}
      </nav>

      <main>
        {sessions.map((s) => (
          <SessionPanel key={s.id} session={s} active={s.id === active.id} onPlayVideo={setVideo} />
        ))}
      </main>

      <Footer note={active.foot} />
      <VideoModal videoId={video} onClose={closeVideo} />
    </>
  );
}
