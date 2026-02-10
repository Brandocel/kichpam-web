"use client";

import Image from "next/image";
import { Container } from "@/components/common/Container";
import { useHeroSlider } from "./useHeroSlider";

function ChevronLeftIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" {...props}>
      <path
        d="M15 19L8 12l7-7"
        stroke="currentColor"
        strokeWidth="2.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function ChevronRightIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" {...props}>
      <path
        d="M9 5l7 7-7 7"
        stroke="currentColor"
        strokeWidth="2.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function Hero() {
  const {
    currentSrc,
    isRemote,
    activeIndex,
    count,
    next,
    prev,
    goTo,
  } = useHeroSlider({
    placeholderSrc: "/images/hero/hero-kichpam-xunaan-cenote.webp",
    // preferredOriginalName: "hero-kichpam-xunaan-cenote3.webp",
  });

  return (
    <section className="relative w-screen overflow-hidden">
      <div className="relative min-h-screen w-full">
        <Image
          src={currentSrc}
          alt="Cenote en la Riviera Maya"
          fill
          priority
          sizes="100vw"
          className="object-cover"
          style={{ objectPosition: "50% 25%" }}
          unoptimized={isRemote} // ✅ evita el error con localhost del API
        />

        {/* Flechas semi-transparente tipo figma */}
        <button
          type="button"
          aria-label="Anterior"
          onClick={prev}
          className="absolute left-6 top-1/2 z-20 -translate-y-1/2 text-white/35 transition hover:text-white/55 active:scale-95"
        >
          <ChevronLeftIcon className="h-20 w-20" />
        </button>

        <button
          type="button"
          aria-label="Siguiente"
          onClick={next}
          className="absolute right-6 top-1/2 z-20 -translate-y-1/2 text-white/35 transition hover:text-white/55 active:scale-95"
        >
          <ChevronRightIcon className="h-20 w-20" />
        </button>

        {/* Texto */}
        <div className="relative z-10 flex min-h-screen items-center">
          <Container>
            <div className="mx-auto max-w-[920px] px-4 text-center text-white">
              <h1 className="font-[700] text-[98px] leading-[116px] tracking-[0]">
                El lugar <br /> de los sueños
              </h1>

              <p className="mx-auto mt-6 max-w-[585px] font-[400] text-[32px] leading-[1.16]">
                Un refugio donde la naturaleza y la familia se unen en perfecta
                armonía
              </p>
            </div>
          </Container>
        </div>

        {/* Dots */}
        <div className="absolute bottom-6 left-1/2 z-20 flex -translate-x-1/2 items-center gap-2">
          {Array.from({ length: Math.max(count, 5) }).map((_, i) => {
            const isActive = i === activeIndex;
            return (
              <button
                key={i}
                type="button"
                aria-label={`Ir al slide ${i + 1}`}
                onClick={() => goTo(i)}
                className={`h-2 w-2 rounded-full transition ${
                  isActive ? "bg-white" : "bg-white/55 hover:bg-white/75"
                }`}
              />
            );
          })}
        </div>
      </div>
    </section>
  );
}
