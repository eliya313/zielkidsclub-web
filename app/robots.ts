import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/api/", "/masuk", "/guru", "/orang-tua", "/owner"],
      },
      {
        // Crawler AI diizinkan membaca halaman publik (GEO/AEO),
        // tetap tanpa akses ke portal dan API.
        userAgent: [
          "GPTBot",
          "OAI-SearchBot",
          "ChatGPT-User",
          "ClaudeBot",
          "Claude-Web",
          "PerplexityBot",
          "Google-Extended",
          "CCBot",
        ],
        allow: "/",
        disallow: ["/api/", "/masuk", "/guru", "/orang-tua", "/owner"],
      },
    ],
    sitemap: "https://zielkidsclub.com/sitemap.xml",
  };
}
