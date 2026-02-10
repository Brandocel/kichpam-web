"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { getActiveHeroSlides, toAbsoluteMediaUrl } from "./heroMedia.service";
import type { HeroSlideItem } from "./hero.types";

export function useHeroSlider({
  placeholderSrc,
  intervalMs = 6000,
}: {
  placeholderSrc: string;
  intervalMs?: number;
}) {
  const [slides, setSlides] = useState<HeroSlideItem[]>([]);
  const [activeIndex, setActiveIndex] = useState(0);
  const [loading, setLoading] = useState(true);

  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    const controller = new AbortController();

    (async () => {
      try {
        setLoading(true);
        const data = await getActiveHeroSlides(controller.signal);
        setSlides(data);
        setActiveIndex(0);
      } catch (e) {
        // si falla, solo deja placeholder
        console.error(e);
        setSlides([]);
        setActiveIndex(0);
      } finally {
        setLoading(false);
      }
    })();

    return () => controller.abort();
  }, []);

  const count = slides.length;

  const currentSlide = useMemo(() => {
    if (!count) return null;
    return slides[Math.min(activeIndex, count - 1)];
  }, [slides, activeIndex, count]);

  const currentSrc = useMemo(() => {
    if (!currentSlide?.media?.url) return placeholderSrc;
    return toAbsoluteMediaUrl(currentSlide.media.url);
  }, [currentSlide, placeholderSrc]);

  // Para que tu Hero siga usando `unoptimized={isRemote}`
  const isRemote = useMemo(() => /^https?:\/\//i.test(currentSrc), [currentSrc]);

  const next = () => {
    if (!count) return;
    setActiveIndex((i) => (i + 1) % count);
  };

  const prev = () => {
    if (!count) return;
    setActiveIndex((i) => (i - 1 + count) % count);
  };

  const goTo = (index: number) => {
    if (!count) return;
    const safe = Math.max(0, Math.min(index, count - 1));
    setActiveIndex(safe);
  };

  // Auto-play
  useEffect(() => {
    if (!count) return;

    if (timerRef.current) window.clearInterval(timerRef.current);

    timerRef.current = window.setInterval(() => {
      setActiveIndex((i) => (i + 1) % count);
    }, intervalMs);

    return () => {
      if (timerRef.current) window.clearInterval(timerRef.current);
      timerRef.current = null;
    };
  }, [count, intervalMs]);

  return {
    slides,
    currentSlide,
    currentSrc,
    isRemote,
    activeIndex,
    count,
    loading,
    next,
    prev,
    goTo,
  };
}
