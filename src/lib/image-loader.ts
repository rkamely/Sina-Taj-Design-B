import type { ImageLoaderProps } from "next/image";

const fullBleed = new Set([
  "photo-1613490493576-7fde63acd811",
  "photo-1600566753190-17f0baa2a6c3",
]);

export default function imageLoader({src, width}: ImageLoaderProps) {
  const size = width <= 640 ? 640 : width <= 1080 ? 1080 :
    fullBleed.has(src) ? (width <= 1920 ? 1920 : 2560) : 1440;
  return `/photos/${src}-${size}.webp`;
}
