import type { CSSProperties } from "react";

import type { PhotoData } from "@/data/site";
import { reveal } from "@/reveal";

type PictureProps = {
  name: string;
  alt: string;
  widths: number[];
  width: number;
  height: number;
  sizes: string;
  priority?: boolean;
};

const srcSet = (name: string, widths: number[], type: string) =>
  widths.map((w) => `/images/${name}-${w}.${type} ${w}w`).join(", ");

export function Picture({ name, alt, widths, width, height, sizes, priority }: PictureProps) {
  return (
    <picture>
      <source type="image/avif" srcSet={srcSet(name, widths, "avif")} sizes={sizes} />
      <img
        src={`/images/${name}-${widths[widths.length - 1]}.webp`}
        srcSet={srcSet(name, widths, "webp")}
        sizes={sizes}
        alt={alt}
        width={width}
        height={height}
        loading={priority ? "eager" : "lazy"}
        fetchPriority={priority ? "high" : "auto"}
        decoding="async"
      />
    </picture>
  );
}

type ScreenshotProps = {
  name: string;
  alt: string;
  sizes: string;
  priority?: boolean;
  /** Shared by the home page and case study, so the image travels between them. */
  transitionName?: string;
};

export function Screenshot({ transitionName, ...props }: ScreenshotProps) {
  return (
    <div className="shot" style={{ viewTransitionName: transitionName }}>
      <Picture {...props} widths={[640, 1080, 1600]} width={1600} height={800} />
    </div>
  );
}

export function Photo({ photo, sizes }: { photo: PhotoData; sizes: string }) {
  const { caption, focus, ...image } = photo;
  return (
    <figure ref={reveal} className="photo">
      <div className="photo-frame" style={{ "--focus": focus } as CSSProperties}>
        <Picture {...image} sizes={sizes} />
      </div>
      <figcaption>{caption}</figcaption>
    </figure>
  );
}
