import Link from "next/link";
import { notFound } from "next/navigation";
import { Detail } from "@/components/Catalog";
import { catalog } from "@/services/Product/Product";

type Props = { params: Promise<{ id: string }> };
async function find({ params }: Props) {
  const { id } = await params;
  return (await catalog()).items.find((p) => p.id === id);
}
export async function generateMetadata(props: Props) {
  const p = await find(props);
  return p
    ? {
        title: p.nome,
        description: p.descricao,
        openGraph: {
          title: p.nome,
          images: p.imagem ? [`/doces/${p.imagem}.webp`] : [],
        },
      }
    : { title: "Produto indisponível", robots: { index: false } };
}
export default async function Page(props: Props) {
  const p = await find(props);
  if (p) return <Detail p={p} />;
  if (!(await catalog()).offline) notFound();
  return (
    <section className="wrap section">
      <h1>Produto temporariamente indisponível</h1>
      <Link href="/contato">Consultar disponibilidade</Link>
    </section>
  );
}
