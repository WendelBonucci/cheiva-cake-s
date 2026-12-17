import { Catalog } from "@/components/Catalog";
export const metadata = { title: "Cardápio de bolos e sobremesas" };
export default async function Page({
  searchParams,
}: {
  searchParams: Promise<{ buscar?: string }>;
}) {
  return <Catalog focus={(await searchParams).buscar === "1"} />;
}
