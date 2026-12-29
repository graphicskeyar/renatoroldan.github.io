export function assetUrl(path) {
  if (!path?.startsWith("/")) return path;
  const encoded = path.split("/").map(encodeURIComponent).join("/");
  return `${process.env.NEXT_PUBLIC_BASE_PATH || ""}${encoded}`;
}

export function siteUrl(path = "/") {
  const base = process.env.SITE_URL;
  return base ? `${base.replace(/\/+$/, "")}${path}` : undefined;
}
