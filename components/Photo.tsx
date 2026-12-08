export const wideWidths = [640, 1280, 1920, 2400];
export const cardWidths = [640, 1200, 1800];

type PhotoProps = {
  name: string;
  alt: string;
  sizes: string;
  widths?: number[];
  className?: string;
};

export function Photo({ name, alt, sizes, widths = wideWidths, className }: PhotoProps) {
  const set = (ext: string) => widths.map((width) => `/media/u23/${name}-${width}.${ext} ${width}w`).join(", ");
  const fallback = widths[Math.min(1, widths.length - 1)];

  return (
    <picture className={className}>
      <source type="image/avif" srcSet={set("avif")} sizes={sizes} />
      <source type="image/webp" srcSet={set("webp")} sizes={sizes} />
      <img src={`/media/u23/${name}-${fallback}.jpg`} srcSet={set("jpg")} sizes={sizes} alt={alt} decoding="async" />
    </picture>
  );
}
