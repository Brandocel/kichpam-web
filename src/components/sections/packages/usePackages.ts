"use client";

import { useEffect, useMemo, useState } from "react";
import type { Lang, PackageItem } from "./packages.types";
import { fetchPackages } from "./packages.service";

export function usePackages(lang: Lang = "es") {
  const [items, setItems] = useState<PackageItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let alive = true;
    setLoading(true);
    setError(null);

    fetchPackages(lang)
      .then((data) => {
        if (!alive) return;
        setItems(data.filter((p) => p.isActive));
      })
      .catch((e) => {
        if (!alive) return;
        setError(e?.message ?? "Error desconocido");
      })
      .finally(() => {
        if (!alive) return;
        setLoading(false);
      });

    return () => {
      alive = false;
    };
  }, [lang]);

  const hasItems = useMemo(() => items.length > 0, [items]);

  return { items, loading, error, hasItems };
}
