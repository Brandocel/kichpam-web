"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

type ExperienceItem = {
  title: string;
  image: string;
  alt: string;
  video: string;
};

const ITEMS: ExperienceItem[] = [
  {
    title: "Cenotes",
    image: "/images/experiences/cenotes.jpg",
    video: "/images/experiences/cenotes.mp4",
    alt: "Cenotes",
  },
  {
    title: "Talleres",
    image: "/images/experiences/talleres.jpg",
    video: "/images/experiences/talleres.mp4",
    alt: "Talleres",
  },
  {
    title: "Gastronomía",
    image: "/images/experiences/gastronomia.jpg",
    video: "/images/experiences/gastronomia.mp4",
    alt: "Gastronomía",
  },
  {
    title: "Flora y Fauna",
    image: "/images/experiences/flora-fauna.jpg",
    video: "/images/experiences/flora-fauna.mp4",
    alt: "Flora y Fauna",
  },
];

type CardStatus = "idle" | "ready";

export function ExperiencesSection() {
  const [activeTitle, setActiveTitle] = useState<string | null>(null);
  const [statusByTitle, setStatusByTitle] = useState<Record<string, CardStatus>>(
    () => Object.fromEntries(ITEMS.map((i) => [i.title, "idle"]))
  );

  const [isMobile, setIsMobile] = useState(false);
  const videoRefs = useRef<Record<string, HTMLVideoElement | null>>({});

  useEffect(() => {
    if (typeof window === "undefined") return;

    const mq = window.matchMedia("(hover: none) and (pointer: coarse)");
    const apply = () => setIsMobile(mq.matches);

    apply();
    mq.addEventListener?.("change", apply);
    return () => mq.removeEventListener?.("change", apply);
  }, []);

  const setStatus = (title: string, next: CardStatus) => {
    setStatusByTitle((prev) => ({ ...prev, [title]: next }));
  };

  const pauseOthers = (keepTitle: string) => {
    ITEMS.forEach((it) => {
      if (it.title === keepTitle) return;
      const v = videoRefs.current[it.title];
      if (!v) return;
      if (!v.paused) v.pause();
    });
  };

  const play = async (title: string) => {
    setActiveTitle(title);
    pauseOthers(title);

    if (statusByTitle[title] === "idle") setStatus(title, "ready");

    const v = videoRefs.current[title];
    if (!v) return;

    v.muted = true;
    v.playsInline = true;

    try {
      if (v.readyState < 2) v.load();
      const p = v.play();
      if (p && typeof p.catch === "function") await p.catch(() => {});
    } catch {}
  };

  const pause = (title: string) => {
    const v = videoRefs.current[title];
    if (!v) return;
    v.pause(); // no reinicia
    setActiveTitle(null);
  };

  // Desktop hover
  const onEnter = (title: string) => {
    if (isMobile) return;
    void play(title);
  };
  const onLeave = (title: string) => {
    if (isMobile) return;
    pause(title);
  };

  // Mobile tap
  const onTap = (title: string) => {
    if (!isMobile) return;
    const v = videoRefs.current[title];
    if (!v) return;

    if (!v.paused) pause(title);
    else void play(title);
  };

  return (
    <section className="relative w-full overflow-hidden">
      <div className="relative w-full bg-[#d7d0c6]">
        {/* Textura fondo */}
        <div
          className="pointer-events-none absolute inset-0 z-0 opacity-[0.28]"
          style={{
            backgroundImage: "url('/images/experiences/textura.png')",
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        />
        <div className="pointer-events-none absolute inset-0 z-[1] bg-white/10" />

        <div className="relative z-10 mx-auto max-w-[1440px] px-6 py-16">
          <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
            {ITEMS.map((item) => {
              const status = statusByTitle[item.title] ?? "idle";
              const showImage = status === "idle";

              // playing real (si es el activo Y el video NO está pausado)
              const v = videoRefs.current[item.title];
              const isPlaying = activeTitle === item.title && v && !v.paused;

              // Mascara:
              // - Si NO está reproduciendo -> cubre casi toda la altura
              // - Si está reproduciendo -> baja a tu degradado normal
              const maskHeight = isPlaying ? "h-[38%]" : "h-[200%]";

              return (
                <div
                  key={item.title}
                  onMouseEnter={() => onEnter(item.title)}
                  onMouseLeave={() => onLeave(item.title)}
                  onClick={() => onTap(item.title)}
                  className={`
                    group relative isolate w-full overflow-hidden
                    rounded-none
                    shadow-[0_18px_35px_rgba(0,0,0,0.18)]
                    transition-transform duration-300
                    bg-transparent
                    ${activeTitle === item.title ? "scale-[1.03]" : "hover:-translate-y-1"}
                    ${isMobile ? "cursor-pointer" : ""}
                  `}
                  role={isMobile ? "button" : undefined}
                  aria-label={isMobile ? `Reproducir/Pausar ${item.title}` : undefined}
                >
                  <div className="relative aspect-[2/3] w-full">
                    {/* VIDEO siempre montado (preload real) */}
                    <div className="absolute inset-0">
                      <video
                        ref={(el) => {
                          videoRefs.current[item.title] = el;
                        }}
                        className="h-full w-full object-cover"
                        src={item.video}
                        playsInline
                        muted
                        loop
                        preload="auto"
                      />
                    </div>

                    {/* IMAGEN solo al inicio */}
                    {showImage && (
                      <>
                        <Image
                          src={item.image}
                          alt={item.alt}
                          fill
                          className="object-cover"
                          sizes="(max-width: 1024px) 100vw, 460px"
                        />
                        <div className="pointer-events-none absolute inset-0 bg-black/10" />
                      </>
                    )}

                    {/* MÁSCARA MORADA (CUBRE ALTURA) */}
                    <div
                      className={`
                        pointer-events-none absolute inset-x-0 bottom-0
                        ${maskHeight}
                        transition-all duration-500 ease-out
                        bg-gradient-to-t
                        from-[#4b2a78]/90
                        via-[#4b2a78]/40
                        to-transparent
                      `}
                    />

                    {/* ✅ TÍTULO CENTRADO + TIPOGRAFÍA MÁS PEQUEÑA */}
                    <div className="pointer-events-none absolute inset-x-0 bottom-0 px-5 pb-5 flex justify-center">
                      <h3
                        className="
                          text-center
                          text-[28px] sm:text-[30px]
                          leading-[1]
                          font-extrabold tracking-[-0.02em]
                          text-white
                          drop-shadow-[0_6px_18px_rgba(0,0,0,0.35)]
                        "
                      >
                        {item.title}
                      </h3>
                    </div>

                    {/* Hint mobile (sin icono play) */}
                    {isMobile && (
                      <div className="pointer-events-none absolute top-4 right-4 rounded-full bg-black/30 px-3 py-1 text-[12px] text-white/90">
                        Toca
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>

          <p className="mt-10 max-w-[1200px] text-[18px] leading-[1.7] text-[#483289]">
            Ubicado a 30 minutos de Valladolid, 2 horas de Mérida y Cancún, entre
            imponentes y místicos cenotes de aguas cristalinas con matices de
            colores, como el Cenote Ki’ichpam Xunáan, Cenote YunChen y Cenote
            Xkokay. Podrás disfrutar de un equilibrio entre el contacto con la
            madre naturaleza y la amplia gama de servicios y entretenimiento que
            el parque natural tiene para ofrecerte. Este destino es ideal para
            explorar los hermosos cenotes en Yucatán, los impresionantes cenotes
            en Valladolid, y los fascinantes cenotes en Quintana Roo.
          </p>
        </div>
      </div>
    </section>
  );
}
