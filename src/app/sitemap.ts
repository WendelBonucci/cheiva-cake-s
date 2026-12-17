export const dynamic = "force-dynamic";

import { catalog } from "@/services/Product/Product";
export default async function sitemap() {
  return [
    "",
    "/contato",
    "/produtos",
    "/privacidade",
    ...(await catalog()).items.map(
      (p) => `/produtos/${encodeURIComponent(p.id)}`,
    ),
  ].map((page) => ({ url: `https://cheiva-cake-s.vercel.app${page}` }));
}
