import { projects } from "@/data/projects";
import { siteUrl } from "@/lib/site";

export default function sitemap() {
  if (!siteUrl()) return [];

  return ["/", ...projects.map(({ slug }) => `/works/${slug}/`)].map((path) => ({
    url: siteUrl(path),
  }));
}
