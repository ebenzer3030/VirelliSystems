// Still 3D illustrations. Source: tools/illustrations/scenes.mjs
export default function Illustration({
  name,
  alt,
  width = 1080,
  height = 760,
  className = "",
}: {
  name: string;
  alt: string;
  width?: number;
  height?: number;
  className?: string;
}) {
  return (
    // Already sized and compressed, so next/image would add nothing.
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={`/illustrations/${name}.webp`}
      alt={alt}
      width={width}
      height={height}
      loading="lazy"
      decoding="async"
      className={`h-auto w-full ${className}`}
    />
  );
}
