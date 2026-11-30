"use client";

import { useEffect, useState } from "react";
import styles from "./InnerPages.module.css";

export default function SoundToggle() {
  const [muted, setMuted] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let savedMute = false;
    try { savedMute = localStorage.getItem("assistmyday-sound-muted") === "true"; } catch {}
    document.querySelectorAll<HTMLAudioElement>("audio[data-site-audio]").forEach(audio => {
      audio.muted = savedMute;
    });
    setMuted(savedMute);
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;
    try { localStorage.setItem("assistmyday-sound-muted", String(muted)); } catch {}
    const applyMute = () => {
      document.querySelectorAll<HTMLAudioElement>("audio[data-site-audio]").forEach(audio => {
        audio.muted = muted;
      });
    };
    applyMute();
    const observer = new MutationObserver(applyMute);
    observer.observe(document.body, { childList: true, subtree: true });
    return () => observer.disconnect();
  }, [muted, ready]);

  return (
    <button type="button" className={styles.soundToggle} disabled={!ready}
      aria-label={muted ? "Unmute website sound" : "Mute website sound"}
      aria-pressed={muted} onClick={() => setMuted(value => !value)}>
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
        <path d="M11 4 5 9H2v6h3l6 5Z" />
        {muted ? <path d="m16 9 6 6m0-6-6 6" /> : <><path d="M15 8a6 6 0 0 1 0 8" /><path d="M18 5a10 10 0 0 1 0 14" /></>}
      </svg>
      <span>{muted ? "UNMUTE" : "MUTE"}</span>
    </button>
  );
}
