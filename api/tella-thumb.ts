export const config = { runtime: "edge" };

export default async function handler(request: Request): Promise<Response> {
  const url = new URL(request.url);
  const slug = url.searchParams.get("slug") ?? "";

  if (!/^[a-z0-9-]+$/i.test(slug)) {
    return new Response("invalid slug", { status: 400 });
  }

  try {
    const upstream = await fetch(`https://www.tella.tv/video/${slug}`, {
      headers: {
        "User-Agent":
          "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36",
      },
    });

    if (!upstream.ok) {
      return new Response("upstream failed", { status: 502 });
    }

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
      return new Response("no og image", { status: 404 });
    }

    return new Response(null, {
      status: 302,
      headers: {
        Location: ogUrl,
        "Cache-Control": "public, max-age=3600, s-maxage=3600",
      },
    });
  } catch {
    return new Response("fetch failed", { status: 500 });
  }
}
