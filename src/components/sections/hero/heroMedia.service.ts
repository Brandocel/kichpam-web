import { HeroSlideItem, HeroSlidesResponse } from "./hero.types";

const API_BASE = process.env.NEXT_PUBLIC_API_URL;

export async function getActiveHeroSlides(
  signal?: AbortSignal
): Promise<HeroSlideItem[]> {
  if (!API_BASE) throw new Error("NEXT_PUBLIC_API_URL is not defined");

  const res = await fetch(`${API_BASE}/hero/slides?isActive=true`, {
    signal,
    cache: "no-store",
  });

  if (!res.ok) {
    throw new Error(`Hero slides request failed: ${res.status}`);
  }

  const json = (await res.json()) as HeroSlidesResponse;

  if (!json.success) {
    throw new Error(json.message || "Hero slides API error");
  }

  // Ordena por "order" (1,2,3...) como tu backend lo manda
  return [...json.data]
    .filter((x) => x.isActive && x.media?.isActive)
    .sort((a, b) => (a.order ?? 0) - (b.order ?? 0));
}

export function toAbsoluteMediaUrl(relativeUrl: string) {
  if (!API_BASE) return relativeUrl;
  // Si ya viene absoluta, no la dupliques
  if (/^https?:\/\//i.test(relativeUrl)) return relativeUrl;
  return `${API_BASE}${relativeUrl}`;
}
