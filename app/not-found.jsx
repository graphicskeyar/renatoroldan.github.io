import { assetUrl } from "@/lib/site";

export default function NotFound() {
  return (
    <div className="pt-40 pb-24 max-w-container mx-auto px-6 md:px-10 text-center">
      <h1 className="font-display font-extrabold text-3xl mb-4">Page not found</h1>
      <p className="text-muted mb-8">
        The page you&apos;re looking for doesn&apos;t exist or has moved.
      </p>
      <a
        href={assetUrl("/")}
        className="inline-flex px-6 py-3 rounded-card bg-ink text-paper text-sm font-semibold"
      >
        Back to Home
      </a>
    </div>
  );
}
