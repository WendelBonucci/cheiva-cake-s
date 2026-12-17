export default function robots() {
  return {
    rules: { userAgent: "*", allow: "/", disallow: ["/admin", "/user"] },
    sitemap: "https://cheiva-cake-s.vercel.app/sitemap.xml",
  };
}
