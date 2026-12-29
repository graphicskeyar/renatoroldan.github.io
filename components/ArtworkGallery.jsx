import ProjectMedia from "./ProjectMedia";
import Reveal from "./Reveal";

export default function ArtworkGallery({ artworks, fullWidth = false }) {
  return (
    <div className={`mt-10 grid gap-6 ${fullWidth ? "" : "sm:grid-cols-2 lg:grid-cols-3"}`}>
      {artworks.map((artwork) => (
        <Reveal key={artwork.image} variant="media">
          <figure className={fullWidth ? "overflow-hidden rounded-card border border-line bg-haze" : undefined}>
            <ProjectMedia
              src={artwork.image}
              alt={artwork.alt}
              fit="contain"
              fill={!fullWidth}
              sizes={fullWidth ? "(min-width: 1200px) 1120px, 100vw" : undefined}
              className={fullWidth ? "" : "aspect-square overflow-hidden rounded-card bg-haze"}
            />
            {artwork.title && (
              <figcaption className="mt-4 font-display text-base font-bold">
                {artwork.title}
              </figcaption>
            )}
          </figure>
        </Reveal>
      ))}
    </div>
  );
}
