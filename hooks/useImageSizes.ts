"use client";

import { useEffect, useState } from "react";

export interface ImageSize {
  width: number;
  height: number;
}

function measure(src: string) {
  return new Promise<ImageSize | undefined>((resolve) => {
    const img = new window.Image();
    img.onload = () => resolve({ width: img.width, height: img.height });
    img.onerror = () => resolve(undefined);
    img.src = src;
  });
}

export function useImageSizes(sources: string[]) {
  const [sizes, setSizes] = useState<(ImageSize | undefined)[]>([]);
  const key = sources.join("|");

  useEffect(() => {
    let cancelled = false;
    Promise.all(key.split("|").map(measure)).then((result) => {
      if (!cancelled) setSizes(result);
    });
    return () => {
      cancelled = true;
    };
  }, [key]);

  return sizes;
}
