import type { ApiResponse, Lang, PackageItem } from "./packages.types";

export const API_URL =
  process.env.NEXT_PUBLIC_API_URL?.replace(/\/$/, "") || "http://localhost:3000";

export function toAbsoluteUrl(path: string) {
  if (!path) return path;
  // si ya viene absoluta, la dejamos
  if (/^https?:\/\//i.test(path)) return path;
  // si viene "/uploads/.."
  if (path.startsWith("/")) return `${API_URL}${path}`;
  // fallback
  return `${API_URL}/${path}`;
}

export async function fetchPackages(lang: Lang = "es"): Promise<PackageItem[]> {
  const res = await fetch(`${API_URL}/packages?lang=${lang}`, {
    cache: "no-store",
  });

  if (!res.ok) {
    throw new Error(`Error al cargar paquetes (${res.status})`);
  }

  const json = (await res.json()) as ApiResponse<PackageItem[]>;
  return json.data ?? [];
}
