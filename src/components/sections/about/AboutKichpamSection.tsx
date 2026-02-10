"use client";

import Image from "next/image";

export function AboutKichpamSection() {
  // 👇 Cambia este valor al que necesites
  const OFFSET = 120;

  return (
    <section className="relative w-full overflow-hidden">
      <div className="relative w-full bg-[#0a6571]">
        {/* ✅ Textura base */}
        <div
          className="pointer-events-none absolute inset-0 z-0 opacity-[0.16]"
          style={{
            backgroundImage: "url('/logo/texturaKXXK.svg')",
            backgroundRepeat: "repeat",
            backgroundSize: "1200px 1200px",
            backgroundPosition: "center",
          }}
        />

        {/* ✅ Textura extra */}
        <div
          className="pointer-events-none absolute inset-0 z-[1] opacity-[0.22]"
          style={{
            backgroundImage: "url('/logo/texturaKXXK.svg')",
            backgroundRepeat: "repeat",
            backgroundSize: "1200px 1200px",
            backgroundPosition: "center",
          }}
        />

        {/* ✅ Degradado superior para borrar la línea/corte */}
        <div
          className="pointer-events-none absolute left-0 right-0 top-0 z-[2] h-[220px]"
          style={{
            background:
              "linear-gradient(to bottom, rgba(10,101,113,1) 0%, rgba(10,101,113,0.92) 45%, rgba(10,101,113,0) 100%)",
          }}
        />

        {/* ✅ Franja morada inferior */}
        <div
          className="
            pointer-events-none absolute bottom-0 left-0 right-0
            z-10 h-[180px]
            bg-[url('/images/hero/hero-kichpam-xunaan-line.png')]
            bg-repeat-x bg-left bg-contain
          "
        />

        {/* ✅ Contenido */}
        <div className="relative z-20 mx-auto max-w-[1440px] px-6 pt-0 pb-[180px]">
          {/* ✅ Compensación: -mt (layout) + translate-y (visual) */}
          <div
            className={`relative z-30 -mt-[${OFFSET}px] translate-y-[${OFFSET}px]`}
          >
            <Image
              src="/images/hero/Frame%2040099.png"
              alt="Kiichpam Xunáan"
              width={1440}
              height={620}
              priority
              className="h-auto w-full select-none"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
