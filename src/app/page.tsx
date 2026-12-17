import Image from "next/image";
import Link from "next/link";
import { Catalog, Hero } from "@/components/Catalog";
import { whatsapp } from "@/lib/catalog";

const ideas = [
  [
    "bolokitkat",
    "Festa de aniversário",
    "Brigadeiros, chocolate e um laço para arrematar.",
  ],
  [
    "boloredvelvet",
    "Celebração a dois",
    "Red velvet com cobertura clara e detalhes vermelhos.",
  ],
  [
    "deliciaabacaxi",
    "Almoço em família",
    "Uma sobremesa cremosa de abacaxi para servir gelada.",
  ],
];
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
            Ceará. Desde então, fazemos bolos para aniversários, casamentos e
            encontros em família. Também preparamos sobremesas para quem quer
            levar um doce para a mesa de domingo.
          </p>
          <p>
            Para criar um bolo personalizado, começamos pela sua ideia. Pode ser
            uma foto, as cores da festa ou o sabor favorito de quem vai apagar
            as velas. A partir daí, combinamos a massa, o recheio e os detalhes
            da decoração.
          </p>
          <Link className="btn" href="/contato">
            Planejar minha encomenda
          </Link>
        </div>
      </section>
      <section className="inspire">
        <div className="wrap section">
          <div className="kicker">Inspirações da confeitaria</div>
          <h2>O que vamos celebrar?</h2>
          <div className="occasions">
            {ideas.map(([img, title, desc]) => (
              <Link
                key={img}
                href={whatsapp(
                  `Olá! Gostei da sugestão para ${title.toLowerCase()}. ${desc} Podemos combinar uma encomenda?`,
                )}
              >
                <div className="photo">
                  <Image
                    src={`/doces/${img}.webp`}
                    alt={desc}
                    fill
                    sizes="(max-width:730px) 90vw, 380px"
                  />
                </div>
                <h3>{title}</h3>
                <p>{desc}</p>
                <strong>Pedir orçamento ↗</strong>
              </Link>
            ))}
          </div>
        </div>
      </section>
      <section className="wrap section split">
        <Image
          src="/doces/ilustrativeImg2.webp"
          alt="Bolo personalizado com balão e detalhes dourados"
          width={520}
          height={540}
        />
        <div>
          <div className="kicker">Encomendas</div>
          <h2>Da primeira ideia até a mesa</h2>
          <h3>Escolha os sabores</h3>
          <p>
            Monte sua sacola com o cardápio ou envie uma referência para um bolo
            personalizado.
          </p>
          <h3>Conte como será a festa</h3>
          <p>
            Informe a data, o número de convidados e, para entrega, a cidade e o
            bairro. Assim podemos orientar sobre o tamanho e consultar a agenda.
          </p>
          <h3>Confirme pelo WhatsApp</h3>
          <p>
            Revise a mensagem e envie. A equipe combina com você o valor final,
            a decoração e o horário antes de confirmar a encomenda.
          </p>
          <Link className="btn" href={whatsapp()}>
            Falar com a confeitaria
          </Link>
        </div>
      </section>
      <section className="wrap section narrow">
        <h2>Perguntas frequentes</h2>
        <details>
          <summary>Quando devo encomendar um bolo?</summary>
          <p>
            Para bolos personalizados, consulte a agenda com pelo menos 24 a 48
            horas de antecedência. Para temas elaborados, fale conosco assim que
            definir a data.
          </p>
        </details>
        <details>
          <summary>Tem sobremesa para hoje?</summary>
          <p>
            A seleção muda conforme a produção.{" "}
            <Link
              href={whatsapp("Olá! Quais sobremesas estão disponíveis hoje?")}
            >
              Consultar a pronta entrega de hoje ↗
            </Link>
          </p>
        </details>
        <details>
          <summary>Posso pedir sem criar uma conta?</summary>
          <p>
            Sim. Basta escolher os produtos, abrir a sacola e continuar pelo
            WhatsApp.
          </p>
        </details>
        <details>
          <summary>Como consultar ingredientes e alérgenos?</summary>
          <p>
            Informe sua restrição antes de encomendar e confirme com a equipe os
            ingredientes e a possibilidade de contato com alérgenos durante o
            preparo.
          </p>
        </details>
      </section>
    </>
  );
}
