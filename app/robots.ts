import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
    },
    sitemap: "https://ahsankhizar.me/sitemap.xml",
    host: "https://ahsankhizar.me",
  };
}
