"use client";

import Image from "next/image";
import { Play } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { track } from "./analytics";

type VideoProps = { id: string; title: string; videoId?: string; vimeoId?: string };

const vimeo = "https://player.vimeo.com";

let api: Promise<void> | undefined;

function loadPlayerAPI() {
  if (window.YT?.Player) return Promise.resolve();
  api ??= new Promise<void>((resolve, reject) => {
    const w = window as Window & { onYouTubeIframeAPIReady?: () => void };
    w.onYouTubeIframeAPIReady = resolve;
    const script = document.createElement("script");
    script.src = "https://www.youtube.com/iframe_api";
    script.onerror = () => {
      api = undefined;
      reject();
    };
    document.head.appendChild(script);
  });
  return api;
}

export function Video({ id, videoId, vimeoId, title }: VideoProps) {
  const [playing, setPlaying] = useState(false);
  const container = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = container.current;
    if (!playing || !root) return;
    const page = new URL(window.location.href);
    const src = new URL(vimeoId ? `${vimeo}/video/${vimeoId}` : `https://www.youtube-nocookie.com/embed/${videoId}`);
    src.search = new URLSearchParams(
      vimeoId ? { autoplay: "1", dnt: "1" } : { autoplay: "1", enablejsapi: "1", origin: page.origin },
    ).toString();

    // The embed still works when the optional player API is blocked.
    const frame = document.createElement("iframe");
    frame.title = title;
    frame.allow = "autoplay; encrypted-media; picture-in-picture";
    frame.referrerPolicy = "strict-origin-when-cross-origin";
    frame.allowFullscreen = true;
    frame.src = src.href;
    root.appendChild(frame);

    let player: YT.Player | undefined;
    let disposed = false;
    let started = false;
    let completed = false;

    function record(event: "playing" | "ended") {
      if (disposed) return;
      if (event === "playing" && !started) {
        started = true;
        track("video_started", id, page);
      }
      if (event === "ended" && started && !completed) {
        completed = true;
        track("video_completed", id, page);
      }
    }

    if (vimeoId) {
      // Vimeo reports playback with postMessage, so its player library isn't needed.
      const onMessage = ({ origin, source, data }: MessageEvent) => {
        if (origin !== vimeo || source !== frame.contentWindow) return;
        let event: unknown;
        try {
          event = (typeof data === "string" ? JSON.parse(data) : data)?.event;
        } catch {
          return;
        }
        if (event === "ready") {
          for (const value of ["play", "ended"]) {
            frame.contentWindow?.postMessage(JSON.stringify({ method: "addEventListener", value }), vimeo);
          }
        }
        if (event === "play") record("playing");
        if (event === "ended") record("ended");
      };
      window.addEventListener("message", onMessage);
      return () => {
        disposed = true;
        window.removeEventListener("message", onMessage);
        frame.remove();
      };
    }

    function onState(state: YT.PlayerState) {
      if (state === YT.PlayerState.PLAYING) record("playing");
      if (state === YT.PlayerState.ENDED) record("ended");
    }

    loadPlayerAPI().then(() => {
      if (disposed) return;
      player = new YT.Player(frame, {
        events: {
          onReady: ({ target }) => onState(target.getPlayerState()),
          onStateChange: ({ data }) => onState(data),
        },
      });
    }).catch(() => {
      // Keep the privacy-enhanced iframe usable without player events.
    });

    return () => {
      disposed = true;
      player?.destroy();
      frame.remove();
    };
  }, [id, playing, title, videoId, vimeoId]);

  return (
    <div className="video" ref={container}>
      {!playing && (
        <button type="button" onClick={() => setPlaying(true)} aria-label={`Play ${title}`}>
          <Image
            src={`/images/resources/${id}.png`}
            alt=""
            loading="eager"
            fill
            sizes="(max-width: 1024px) 88vw, 920px"
          />
          <span><Play fill="currentColor" size={21} /></span>
        </button>
      )}
    </div>
  );
}
