"use client";

import { useEffect, useState } from "react";
import {
  toAbsoluteMediaUrl,
} from "./heroMedia.service";

type UseHeroImageOptions = {
  placeholderSrc: string;
  preferredOriginalName?: string;
};

export function useHeroImage({
  placeholderSrc,
  preferredOriginalName,
}: UseHeroImageOptions) {
  const [src, setSrc] = useState<string>(placeholderSrc);
  const [isRemote, setIsRemote] = useState(false);

  useEffect(() => {
    const controller = new AbortController();

    async function loadHeroImage() {
      try {
        const images = await getActiveHeroImages(controller.signal);

        if (!images.length) return;

        let chosen =
          preferredOriginalName
            ? images.find(
                (img) =>
                  img.originalName === preferredOriginalName
              )
            : undefined;

        if (!chosen) {
          chosen = getNewestImage(images);
        }

        if (!chosen?.url) return;

        setSrc(toAbsoluteMediaUrl(chosen.url));
        setIsRemote(true);
      } catch {
        // fallback: placeholder local
        setSrc(placeholderSrc);
        setIsRemote(false);
      }
    }

    loadHeroImage();

    return () => controller.abort();
  }, [placeholderSrc, preferredOriginalName]);

  return { src, isRemote };
}
type HeroImage = {
  originalName: string;
  url: string;
  createdAt: string;
};

async function getActiveHeroImages(signal: AbortSignal): Promise<HeroImage[]> {
  // Replace this with the actual implementation to fetch hero images
  return [
    { originalName: "image1.jpg", url: "/images/image1.jpg", createdAt: "2023-01-01" },
    { originalName: "image2.jpg", url: "/images/image2.jpg", createdAt: "2023-02-01" },
  ];
}

function getNewestImage(images: HeroImage[]): HeroImage | undefined {
  throw new Error("Function not implemented.");
}

