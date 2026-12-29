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

export function Screenshot(props: {
  name: string;
  alt: string;
  sizes: string;
  priority?: boolean;
}) {
  return (
    <div className="shot">
      <Picture {...props} widths={[640, 1080, 1600]} width={1600} height={800} />
    </div>
  );
}
