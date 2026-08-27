import { useEffect } from "react";

const BRAND = "CV Fafirus Jaya Berkah";
const DEFAULT_IMAGE =
  "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&h=630&q=85";

export type SeoProps = {
  title: string;
  description: string;
  path: string;
  image?: string;
  noIndex?: boolean;
  schema?: Record<string, unknown> | Record<string, unknown>[];
};

function upsertMeta(selector: string, attributes: Record<string, string>) {
  let element = document.head.querySelector<HTMLMetaElement>(selector);
  if (!element) {
    element = document.createElement("meta");
    document.head.appendChild(element);
  }
  Object.entries(attributes).forEach(([name, value]) => element!.setAttribute(name, value));
}

export function Seo({ title, description, path, image = DEFAULT_IMAGE, noIndex = false, schema }: SeoProps) {
  useEffect(() => {
    const configuredUrl = import.meta.env.VITE_SITE_URL?.replace(/\/$/, "");
    const siteUrl = configuredUrl || window.location.origin;
    const canonicalUrl = `${siteUrl}${path === "/" ? "" : path}`;
    const fullTitle = title.includes(BRAND) ? title : `${title} | ${BRAND}`;

    document.title = fullTitle;
    document.documentElement.lang = "id";

    upsertMeta('meta[name="description"]', { name: "description", content: description });
    upsertMeta('meta[name="robots"]', {
      name: "robots",
      content: noIndex ? "noindex, nofollow" : "index, follow, max-image-preview:large",
    });
    upsertMeta('meta[property="og:type"]', { property: "og:type", content: "website" });
    upsertMeta('meta[property="og:locale"]', { property: "og:locale", content: "id_ID" });
    upsertMeta('meta[property="og:site_name"]', { property: "og:site_name", content: BRAND });
    upsertMeta('meta[property="og:title"]', { property: "og:title", content: fullTitle });
    upsertMeta('meta[property="og:description"]', { property: "og:description", content: description });
    upsertMeta('meta[property="og:url"]', { property: "og:url", content: canonicalUrl });
    upsertMeta('meta[property="og:image"]', { property: "og:image", content: image });
    upsertMeta('meta[property="og:image:alt"]', { property: "og:image:alt", content: title });
    upsertMeta('meta[name="twitter:card"]', { name: "twitter:card", content: "summary_large_image" });
    upsertMeta('meta[name="twitter:title"]', { name: "twitter:title", content: fullTitle });
    upsertMeta('meta[name="twitter:description"]', { name: "twitter:description", content: description });
    upsertMeta('meta[name="twitter:image"]', { name: "twitter:image", content: image });

    let canonical = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement("link");
      canonical.rel = "canonical";
      document.head.appendChild(canonical);
    }
    canonical.href = canonicalUrl;

    const scriptId = "page-structured-data";
    document.getElementById(scriptId)?.remove();
    if (schema && !noIndex) {
      const script = document.createElement("script");
      script.id = scriptId;
      script.type = "application/ld+json";
      script.textContent = JSON.stringify(schema);
      document.head.appendChild(script);
    }
  }, [description, image, noIndex, path, schema, title]);

  return null;
}

export const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: BRAND,
  description: "Jasa arsitektur, desain interior, renovasi, lansekap, dan presentasi VR interior.",
  email: "cv.fafirusjayaberkah@gmail.com",
  areaServed: ["Bandung", "Jabodetabek"],
  knowsAbout: ["Arsitektur", "Desain Interior", "Renovasi", "Lansekap", "VR Interior"],
};

export function breadcrumbSchema(items: { name: string; path: string }[]) {
  const siteUrl = (import.meta.env.VITE_SITE_URL || window.location.origin).replace(/\/$/, "");
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: `${siteUrl}${item.path === "/" ? "" : item.path}`,
    })),
  };
}
