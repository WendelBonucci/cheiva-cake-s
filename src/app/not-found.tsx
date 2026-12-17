import Link from "next/link";
export default function Missing() {
  return (
    <section className="wrap section">
      <h1>Página não encontrada</h1>
      <Link href="/produtos">Voltar ao cardápio</Link>
    </section>
  );
}
