"use client";

import type { PackageItem } from "./packages.types";

function formatMXNFromCents(cents: number) {
  const n = (cents ?? 0) / 100;

  // Queremos exactamente "$149.00" como en tu diseño
  const amount = `$${n.toFixed(2)}`;
  return { amount, currency: "MXN" };
}

export function PackageCard({
  item,
  imageUrl,
  onReserve,
}: {
  item: PackageItem;
  imageUrl?: string;
  onReserve?: (code: string) => void;
}) {
  const t = item.translation;
  const name = t?.name ?? item.code;

  const includes = t?.includes ?? [];
  const notes = t?.notes ?? [];

  const adultMin = item.ageRules?.adultMin ?? 12;
  const price = formatMXNFromCents(item.adultPriceMXN);

  return (
    <article
      className="
        w-[360px]
        overflow-hidden
        rounded-2xl
        bg-white
        shadow-[0_16px_28px_rgba(0,0,0,0.35)]
      "
    >
      {/* Imagen */}
      <div className="relative h-[230px] w-full overflow-hidden bg-gray-100">
        {imageUrl ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={imageUrl}
            alt={name}
            className="h-full w-full object-cover"
            loading="lazy"
          />
        ) : (
          <div className="h-full w-full bg-gradient-to-br from-fuchsia-200 via-purple-200 to-indigo-200" />
        )}
      </div>

      {/* Contenido */}
      <div className="flex min-h-[380px] flex-col px-8 pb-6 pt-5">
        {/* Título */}
        <h3
          className="
            text-center
            text-[28px]
            font-black
            leading-[1.05]
            tracking-[-0.02em]
            text-[#C028B9]
          "
          style={{ fontFamily: "Be Vietnam Pro, system-ui, sans-serif" }}
        >
          {name}
        </h3>

        {/* Lista (bullets como en captura) */}
        <ul
          className="
            mt-4
            list-disc
            space-y-[6px]
            pl-5
            text-[13px]
            leading-[18px]
            text-black
          "
          style={{ fontFamily: "Be Vietnam Pro, system-ui, sans-serif" }}
        >
          {includes.map((x, idx) => (
            <li key={idx}>{x}</li>
          ))}
        </ul>

        {/* Nota / disclaimer (pequeño, abajo antes de la edad, como tu diseño) */}
        <div
          className="mt-auto pt-6 text-[11px] leading-[14px] text-black/65"
          style={{ fontFamily: "Be Vietnam Pro, system-ui, sans-serif" }}
        >
          {notes?.[0] ?? ""}
        </div>

        {/* Edad */}
        <div
          className="mt-4 text-[11px] text-black"
          style={{ fontFamily: "Be Vietnam Pro, system-ui, sans-serif" }}
        >
          Adulto (+{adultMin} Años)
        </div>

        {/* Precio EXACTO como captura */}
        <div className="mt-1 flex items-end gap-2">
          <div
            className="text-[40px] font-bold leading-none text-[#C028B9]"
            style={{ fontFamily: "Poppins, system-ui, sans-serif" }}
          >
            {price.amount}
          </div>

          <div
            className="pb-[6px] text-[14px] font-bold leading-none text-[#C028B9]"
            style={{ fontFamily: "Poppins, system-ui, sans-serif" }}
          >
            {price.currency}
          </div>
        </div>

        {/* Botón como captura */}
        <button
          type="button"
          onClick={() => onReserve?.(item.code)}
          className="
            mt-4
            h-[40px]
            w-full
            rounded-lg
            bg-[#C028B9]
            text-[13px]
            font-bold
            text-white
            shadow-[0_10px_18px_rgba(192,40,185,0.35)]
            transition
            hover:brightness-110
            active:scale-[0.99]
          "
          style={{ fontFamily: "Be Vietnam Pro, system-ui, sans-serif" }}
        >
          RESERVA AHORA
        </button>
      </div>
    </article>
  );
}
