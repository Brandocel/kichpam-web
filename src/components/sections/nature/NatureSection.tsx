"use client";

import { useEffect, useMemo, useRef, useState } from "react";

declare global {
  interface Window {
    YT: any;
  }
}

type NatureSectionProps = {
  title?: string;
  subtitle?: string;
  youtubeUrl?: string;
};

function extractYouTubeId(url: string) {
  const patterns = [
    /v=([a-zA-Z0-9_-]{6,})/,
    /youtu\.be\/([a-zA-Z0-9_-]{6,})/,
    /embed\/([a-zA-Z0-9_-]{6,})/,
  ];
  for (const p of patterns) {
    const m = url.match(p);
    if (m?.[1]) return m[1];
  }
  return url;
}

export function NatureSection({
  title = "Naturaleza",
  subtitle = "Explora la belleza de los cenotes y la naturaleza en Yucatán",
  youtubeUrl = "https://www.youtube.com/watch?v=YyKepsrSpk8",
}: NatureSectionProps) {
  const videoId = useMemo(() => extractYouTubeId(youtubeUrl), [youtubeUrl]);
  const containerId = useMemo(() => `yt-player-${videoId}`, [videoId]);

  const playerRef = useRef<any>(null);
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;

    let cancelled = false;

    const ensureScript = () => {
      const src = "https://www.youtube.com/iframe_api";
      const exists = document.querySelector(`script[src="${src}"]`);
      if (!exists) {
        const s = document.createElement("script");
        s.src = src;
        s.async = true;
        document.body.appendChild(s);
      }
    };

    const initPlayer = () => {
      if (cancelled) return;
      if (!window.YT || !window.YT.Player) return;

      if (playerRef.current?.destroy) {
        playerRef.current.destroy();
        playerRef.current = null;
      }

      playerRef.current = new window.YT.Player(containerId, {
        videoId,
        playerVars: {
          autoplay: 1,
          mute: 1,
          controls: 0,
          rel: 0,
          modestbranding: 1,
          iv_load_policy: 3,
          fs: 0,
          playsinline: 1,
          disablekb: 1,
          enablejsapi: 1,
        },
        events: {
          onReady: (e: any) => {
            if (cancelled) return;
            setIsReady(true);
            try {
              e?.target?.mute?.();
              e?.target?.playVideo?.();
            } catch {}
          },
          onStateChange: (e: any) => {
            if (e?.data === 0) {
              try {
                e?.target?.seekTo?.(0, true);
                e?.target?.playVideo?.();
              } catch {}
            }
          },
          onError: (e: any) => {
            console.error("YT Player error:", e?.data);
          },
        },
      });
    };

    ensureScript();

    const t = setInterval(() => {
      if (cancelled) return;
      if (window.YT && window.YT.Player) {
        clearInterval(t);
        initPlayer();
      }
    }, 50);

    return () => {
      cancelled = true;
      clearInterval(t);
      if (playerRef.current?.destroy) playerRef.current.destroy();
      playerRef.current = null;
    };
  }, [containerId, videoId]);

  return (
    <section className="relative w-full overflow-hidden">
      <div className="relative w-full bg-[#0a6571]">
        {/* ✅ Capa sólida para eliminar cualquier degradado arriba */}
        <div className="pointer-events-none absolute inset-0 z-[0] bg-[#0a6571]" />

        {/* ✅ Textura SVG (sobre el color sólido) */}
        <div
          className="pointer-events-none absolute inset-0 z-[1] opacity-[0.60]"
          style={{
            backgroundImage: "url('/logo/texturaKXXK.svg')",
            backgroundRepeat: "no-repeat",
            backgroundPosition: "center",
            backgroundSize: "cover",
          }}
        />

        <div className="relative z-10 mx-auto max-w-[1440px] px-6 pt-6 pb-12">
          <div className="text-center font-bevietnam">
            <h2
              className="text-white font-semibold"
              style={{
                fontSize: "96px",
                lineHeight: "148%",
                letterSpacing: "-0.01em",
              }}
            >
              {title}
            </h2>

            <p
              className="text-white font-semibold -mt-3"
              style={{
                fontSize: "26px",
                lineHeight: "148%",
                letterSpacing: "-0.01em",
              }}
            >
              {subtitle}
            </p>
          </div>

          <div className="mt-6 flex justify-center">
            <div className="relative w-full max-w-[1320px] overflow-hidden rounded-none shadow-[0_25px_55px_rgba(0,0,0,0.30)] bg-black">
              <div className="relative h-[520px] w-full">
                <div id={containerId} className="absolute inset-0 h-full w-full" />

                {/* ✅ (esto NO es degradado del fondo, es para tapar el watermark) */}
                <div
                  className="pointer-events-none absolute bottom-0 left-0 z-[5] h-[90px] w-[120px]"
                  style={{
                    background:
                      "linear-gradient(to right, rgba(0,0,0,0.92) 0%, rgba(0,0,0,0.55) 55%, rgba(0,0,0,0) 100%)",
                  }}
                />

                {!isReady && (
                  <div className="absolute inset-0 grid place-items-center">
                    <div className="h-[42px] w-[42px] animate-spin rounded-full border-2 border-white/30 border-t-white/80" />
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
