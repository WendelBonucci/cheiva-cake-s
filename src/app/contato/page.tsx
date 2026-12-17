import Image from "next/image";
import Link from "next/link";
import { whatsapp } from "@/lib/catalog";
export const metadata = { title: "Contato e orçamentos" };
export default function Page() {
  return (
    <section className="wrap section split">
      <Image
        src="/doces/ilustrativeImg2.webp"
        width={520}
        height={560}
        alt="Bolo de aniversário personalizado"
      />
      <div>
        <div className="kicker">Contato</div>
        <h1>Vamos planejar sua festa?</h1>
        <p>
          Envie a data, o número de convidados, os sabores e uma ideia da
          decoração. Para entrega, inclua o bairro e a cidade.
        </p>
        <Link className="btn" href={whatsapp()}>
          Pedir orçamento pelo WhatsApp
        </Link>
        <details>
          <summary>Com quanto tempo de antecedência?</summary>
          <p>
            Para bolos personalizados, consulte a agenda com pelo menos 24 a 48
            horas de antecedência.
          </p>
        </details>
        <details>
          <summary>Como funciona a entrega?</summary>
          <p>
            Confirmamos o prazo e a taxa pelo WhatsApp antes de fechar o pedido.
          </p>
        </details>
        <details>
          <summary>Tenho uma restrição alimentar</summary>
          <p>
            Consulte a equipe sobre ingredientes e contato com alérgenos antes
            de encomendar.
          </p>
        </details>
      </div>
    </section>
  );
}
