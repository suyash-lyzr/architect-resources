import { defineConfig, type Plugin } from "vite";
import react from "@vitejs/plugin-react";

function tellaThumbProxy(): Plugin {
  return {
    name: "tella-thumb-proxy",
    configureServer(server) {
      server.middlewares.use("/api/tella-thumb", async (req, res) => {
        try {
          const url = new URL(req.url ?? "", "http://localhost");
          const slug = url.searchParams.get("slug") ?? "";
          if (!/^[a-z0-9-]+$/i.test(slug)) {
            res.statusCode = 400;
            res.end("invalid slug");
            return;
          }
          const upstream = await fetch(`https://www.tella.tv/video/${slug}`, {
            headers: {
              "User-Agent":
                "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36",
            },
          });
          const html = await upstream.text();
          const match =
            html.match(
              /<meta[^>]+property=["']og:image["'][^>]+content=["']([^"']+)["']/i,
            ) ??
            html.match(
              /<meta[^>]+content=["']([^"']+)["'][^>]+property=["']og:image["']/i,
            );
          const ogUrl = match?.[1]?.replace(/&amp;/g, "&");
          if (!ogUrl) {
            res.statusCode = 404;
            res.end("no og image");
            return;
          }
          res.statusCode = 302;
          res.setHeader("Location", ogUrl);
          res.setHeader("Cache-Control", "public, max-age=3600");
          res.end();
        } catch {
          res.statusCode = 500;
          res.end("fetch failed");
        }
      });
    },
  };
}

export default defineConfig({
  plugins: [react(), tellaThumbProxy()],
  server: { port: 5174 },
});
