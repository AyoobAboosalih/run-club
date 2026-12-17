"use client";

import { useEffect } from "react";

interface Props {
  videoId: string | null;
  onClose: () => void;
}

/** YouTube demo player. Closes on Esc, the ✕ button or a click on the backdrop. */
export default function VideoModal({ videoId, onClose }: Props) {
  useEffect(() => {
    if (!videoId) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [videoId, onClose]);

  return (
    <div className="video-modal" hidden={!videoId}>
      <div className="video-modal-backdrop" onClick={onClose} />
      <div className="video-modal-body">
        <button className="video-modal-close" onClick={onClose} aria-label="Close">
          ✕
        </button>
        <div className="video-modal-frame">
          {videoId && (
            <iframe
              src={`https://www.youtube.com/embed/${videoId}?autoplay=1&rel=0`}
              title="Exercise demo"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          )}
        </div>
      </div>
    </div>
  );
}
