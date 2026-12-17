import { cache } from "react";
import { normalize, type Product, saved } from "@/lib/catalog";

type Field = {
  stringValue?: string;
  doubleValue?: number;
  integerValue?: string;
  booleanValue?: boolean;
};
type Doc = { name: string; fields: Record<string, Field> };
export const catalog = cache(async () => {
  const project = process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID;
  const key = process.env.NEXT_PUBLIC_FIREBASE_API_KEY;
  const fallback = { items: saved, offline: true };
  if (!project || !key) return fallback;
  try {
    const items: Product[] = [];
    let token = "";
    do {
      const query = new URLSearchParams({
        key,
        pageSize: "100",
        pageToken: token,
      });
      const res = await fetch(
        "https://firestore.googleapis.com/v1/projects/" +
          project +
          "/databases/(default)/documents/produtos?" +
          query,
        { cache: "no-store", signal: AbortSignal.timeout(3500) },
      );
      if (!res.ok) {
        console.warn("Cardápio de referência", res.status);
        return fallback;
      }
      const result = (await res.json()) as {
        documents?: Doc[];
        nextPageToken?: string;
      };
      for (const doc of result.documents || []) {
        const data = Object.fromEntries(
          Object.entries(doc.fields || {}).map(([k, v]) => [
            k,
            v.stringValue ?? v.doubleValue ?? v.integerValue ?? v.booleanValue,
          ]),
        );
        const product = normalize(doc.name.split("/").pop() || "", data);
        if (product) items.push(product);
      }
      token = result.nextPageToken || "";
    } while (token);
    return { items, offline: false };
  } catch {
    return fallback;
  }
});
