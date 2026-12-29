import React from "react";

interface PictureProps {
  /** Path in /public without width or extension: "/images/founder-evidence" */
  src: string;
  /** Widths generated for this image, smallest first */
  widths: number[];
  width: number;
  height: number;
  sizes: string;
  alt: string;
  className?: string;
  priority?: boolean;
}

// The site is a static export, so there is no image server: each picture ships as
// pre-sized AVIF and WebP files and the browser takes the smallest one it needs.
export function Picture({ src, widths, width, height, sizes, alt, className, priority = false }: PictureProps) {
  const srcSet = (format: "avif" | "webp") => widths.map((w) => `${src}-${w}.${format} ${w}w`).join(", ");

  return (
    <picture className="contents">
      <source type="image/avif" srcSet={srcSet("avif")} sizes={sizes} />
      <img
        src={`${src}-${widths[widths.length - 1]}.webp`}
        srcSet={srcSet("webp")}
        sizes={sizes}
        width={width}
        height={height}
        alt={alt}
        loading={priority ? "eager" : "lazy"}
        decoding="async"
        className={className}
      />
    </picture>
  );
}

export function Logo({ width, className = "", priority }: { width: number; className?: string; priority?: boolean }) {
  return (
    <Picture
      src="/logo/logo-emblem-named"
      widths={[160, 320]}
      width={width}
      height={Math.round((width * 334) / 384)}
      sizes={`${width}px`}
      alt=""
      priority={priority}
      className={className}
    />
  );
}
