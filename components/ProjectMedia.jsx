import imageSizes from "@/data/image-sizes.json";
import { assetUrl } from "@/lib/site";
import ProjectThumb from "./ProjectThumb";

const PLACEHOLDER_RATIOS = ["aspect-[3/4]", "aspect-square", "aspect-[4/5]", "aspect-[2/3]", "aspect-[5/4]"];
const GRID_SIZES = "(min-width: 1200px) 360px, (min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw";

export default function ProjectMedia({
  src,
  alt,
  tone = 5,
  className = "",
  priority = false,
  fill = true,
  fit = "cover",
  sizes = GRID_SIZES,
}) {
  if (!src) {
    const ratio = fill ? "" : PLACEHOLDER_RATIOS[tone % PLACEHOLDER_RATIOS.length];
    return <ProjectThumb tone={tone} className={`${ratio} ${className}`} />;
  }

  const [width, height, ...variants] = imageSizes[src] || [];
  const srcSet = variants.length
    ? [...variants.map(([path, pixels]) => `${assetUrl(path)} ${pixels}w`), `${assetUrl(src)} ${width}w`].join(", ")
    : undefined;
  // Static responsive candidates come from public files instead of an image server.
  /* eslint-disable @next/next/no-img-element */
  const image = (
    <img
      src={assetUrl(src)}
      srcSet={srcSet}
      sizes={srcSet ? sizes : undefined}
      alt={alt}
      width={width}
      height={height}
      loading={priority ? "eager" : "lazy"}
      fetchpriority={priority ? "high" : undefined}
      decoding="async"
      className={fill ? "absolute inset-0 h-full w-full" : `h-auto w-full ${className}`}
      style={fill ? { objectFit: fit } : undefined}
    />
  );
  /* eslint-enable @next/next/no-img-element */

  return fill ? <div className={`relative ${className}`}>{image}</div> : image;
}
