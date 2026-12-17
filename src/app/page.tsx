import Image from "next/image";
import Link from "next/link";
import { Catalog, Hero } from "@/components/Catalog";
export default function Home() {
  return (
    <>
      <Hero />
      <Catalog home />
      <section className="wrap section split" id="sobre">
        <Image
          src="/doces/cheiva.webp"
          alt="Cheiva apresentando um bolo personalizado"
          width={480}
          height={500}
        />
        <div>
          <div className="kicker">Nossa história</div>
          <h2>Da nossa cozinha para a sua festa</h2>
          <p>
            Em 2021, a Cheiva Cake’s começou a preparar bolos personalizados no
            Ceará. Cada encomenda começa com uma conversa sobre a festa, os
            sabores e a decoração.
          </p>
          <Link className="btn" href="/contato">
            Planejar minha encomenda
          </Link>
        </div>
      </section>
    </>
  );
}
