"use client";

import { usePackages } from "./usePackages";
import { PackageCard } from "./PackageCard";
import { toAbsoluteUrl } from "./packages.service";

export function PackagesSection() {
  const { items, loading, error, hasItems } = usePackages("es");

  return (
    <section className="relative overflow-hidden">
      <div className="relative bg-gradient-to-b from-[#a93bb1] via-[#5a2a8a] to-[#0a6571]">
        {/* Franja superior */}
        <div
          className="
            pointer-events-none absolute inset-x-0 top-0
            h-[140px] sm:h-[160px] md:h-[180px]
            bg-[url('/images/hero/hero-kichpam-xunaan-line.png')]
            bg-repeat-x bg-top bg-contain
            opacity-100
          "
        />

        {/* Contenido */}
        <div className="relative mx-auto max-w-[1440px] px-6 pt-14 pb-8">
          <h2 className="text-center text-4xl font-extrabold text-white drop-shadow">
            Elije tu paquete
          </h2>

          <div className="mt-8">
            {loading && (
              <div className="text-center text-white/90">
                Cargando paquetes...
              </div>
            )}

            {error && (
              <div className="mx-auto max-w-[700px] rounded-xl bg-white/10 p-4 text-center text-white">
                Ocurrió un error: <span className="font-bold">{error}</span>
              </div>
            )}

            {!loading && !error && !hasItems && (
              <div className="text-center text-white/90">
                No hay paquetes disponibles por ahora.
              </div>
            )}

            {!loading && !error && hasItems && (
              <div
                className="
                  mt-8
                  grid
                  justify-center
                  gap-10
                  md:grid-cols-2
                  xl:grid-cols-3
                "
              >
                {items.map((p, idx) => (
                  <PackageCard
                    key={p.id}
                    item={p}
                    imageUrl={
                      p.image?.url
                        ? toAbsoluteUrl(p.image.url)
                        : getPackageImageByCode(p.code, idx)
                    }
                    onReserve={(code) => console.log("Reservar:", code)}
                  />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

function getPackageImageByCode(code: string, idx: number) {
  const fallbacks = [
    "/images/paquete1.jpg",
    "/images/paquete2.jpg",
    "/images/paquete3.jpg",
  ];
  return fallbacks[idx % fallbacks.length];
}
