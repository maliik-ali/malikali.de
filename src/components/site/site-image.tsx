import images from "@/content/images.json";

type Entry = { width: number; height: number; widths: number[] };
type Props = React.ComponentProps<"img"> & { src: string; alt: string; /** Shown width, as in the `sizes` attribute */ sizes: string };

/**
 * Image from Supabase Storage, served as small WebP files from our own domain (see scripts/optimize-images.mjs).
 * The browser picks the width it needs. An image that was not optimized yet loads from its original address.
 */
export function SiteImage({ src, alt, sizes, ...rest }: Props) {
  const id = src.split("/").pop()!.split(".")[0];
  const image = (images as Record<string, Entry>)[id];
  // eslint-disable-next-line @next/next/no-img-element
  if (!image) return <img src={src} alt={alt} {...rest} />;
  const url = (w: number) => `/images/site/${id}-${w}.webp`;
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      width={image.width}
      height={image.height}
      {...rest}
      alt={alt}
      sizes={sizes}
      srcSet={image.widths.map((w) => `${url(w)} ${w}w`).join(", ")}
      src={url(image.widths.find((w) => w >= 800) ?? image.widths.at(-1)!)}
    />
  );
}
