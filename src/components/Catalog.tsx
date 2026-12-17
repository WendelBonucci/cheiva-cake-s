"use client";
import Fuse from "fuse.js";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import {
  FiArrowRight,
  FiChevronLeft,
  FiChevronRight,
  FiPlus,
  FiShoppingBag,
} from "react-icons/fi";
import { money, type Product, whatsapp } from "@/lib/catalog";
import { Favorite, Photo, Stepper, useStore } from "./Store";
export function Hero() {
  const [slide, select] = useState(0);
  const slides = [
    [
      "ilustrativeImg3",
      "Bolos que viram",
      "memórias.",
      "Bolos e sobremesas feitos à mão no Ceará, para celebrar do seu jeito.",
      "Ver cardápio",
      "/produtos",
      "Bolo rosa decorado com flores",
    ],
    [
      "ilustrativeImg2",
      "Seu bolo,",
      "do seu jeito.",
      "Conte a ocasião, a data e o número de convidados para montarmos um orçamento.",
      "Pedir orçamento",
      "/contato",
      "Bolo temático de aniversário",
    ],
    [
      "cheiva",
      "Por trás de",
      "cada fatia.",
      "Conheça a história da nossa confeitaria artesanal, que começou em 2021.",
      "Nossa história",
      "/#sobre",
      "Cheiva com uma de suas criações",
    ],
  ];
  const [img, a, b, copy, cta, url, alt] = slides[slide];
  return (
    <section className="hero">
      <div className="heroImg">
        <Image
          key={img}
          src={`/doces/${img}.webp`}
          fill
          sizes="(max-width: 730px) 100vw, 56vw"
          preload
          alt={alt}
        />
      </div>
      <div className="wrap">
        <div className="copy">
          <div className="kicker">Confeitaria artesanal</div>
          <h1>
            {a} <em>{b}</em>
          </h1>
          <p>{copy}</p>
          <Link className="btn" href={url}>
            {cta}
            <FiArrowRight />
          </Link>
          <div className="slides">
            <button
              type="button"
              aria-label="Anterior"
              onClick={() => select((slide + 2) % 3)}
            >
              <FiChevronLeft />
            </button>
            {slides.map(([name], i) => (
              <button
                type="button"
                key={name}
                aria-label={`Destaque ${i + 1}`}
                aria-pressed={i === slide}
                onClick={() => select(i)}
              />
            ))}
            <button
              type="button"
              aria-label="Próximo"
              onClick={() => select((slide + 1) % 3)}
            >
              <FiChevronRight />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
export function Catalog({
  home = false,
  focus = false,
  likes = false,
}: {
  home?: boolean;
  focus?: boolean;
  likes?: boolean;
}) {
  const { items, offline, add, favorites } = useStore();
  const [query, search] = useState("");
  const [category, choose] = useState("Todos");
  const pool = items.filter(
    (p) =>
      (!likes || favorites.includes(p.id)) &&
      (category === "Todos" || p.categoria === category),
  );
  const results = query.trim()
    ? new Fuse(pool, {
        keys: ["nome", "descricao"],
        threshold: 0.35,
        ignoreDiacritics: true,
      })
        .search(query.trim())
        .map((r) => r.item)
    : pool;
  return (
    <section className="wrap section">
      <div className="bar title">
        {home ? (
          <h2>Na nossa vitrine</h2>
        ) : likes ? (
          <h2>Favoritos neste dispositivo</h2>
        ) : (
          <h1>Cardápio</h1>
        )}
        {home && (
          <Link href="/produtos">
            Ver tudo <FiArrowRight />
          </Link>
        )}
      </div>
      {!home && !likes && (
        <input
          ref={(el) => {
            if (focus && el && !query) el.focus();
          }}
          type="search"
          aria-label="Buscar produtos"
          placeholder="Buscar um bolo ou uma sobremesa"
          value={query}
          onChange={(e) => search(e.target.value)}
        />
      )}
      {!likes && (
        <div className="filters">
          {["Todos", ...new Set(items.map((p) => p.categoria))].map((c) => (
            <button
              type="button"
              key={c}
              aria-pressed={c === category}
              onClick={() => choose(c)}
            >
              {c}
            </button>
          ))}
        </div>
      )}
      <div className="grid">
        {results.slice(0, home ? 4 : undefined).map((p) => (
          <article key={p.id}>
            <Link href={`/produtos/${encodeURIComponent(p.id)}`}>
              <div className="photo">
                <Photo p={p} />
              </div>
              <h3>{p.nome}</h3>
            </Link>
            <Favorite id={p.id} />
            <div className="bar">
              <b>{money(p.preco)}</b>
              <button
                type="button"
                aria-label={`Adicionar ${p.nome}`}
                onClick={() => add(p.id, 1)}
              >
                <FiPlus />
              </button>
            </div>
          </article>
        ))}
      </div>
      {!results.length && (
        <p>
          {likes
            ? "Toque no coração de um produto para salvá-lo aqui."
            : "Nenhum produto encontrado."}
        </p>
      )}
      {offline && (
        <p className="notice">
          Cardápio de referência. Confirme valores e disponibilidade pelo
          WhatsApp.
        </p>
      )}
    </section>
  );
}
export function Detail({ p }: { p: Product }) {
  const [n, set] = useState(1);
  const { add, offline } = useStore();
  return (
    <section className="wrap section split">
      <div className="photo">
        <Photo p={p} />
      </div>
      <div>
        <Link href="/produtos">← Cardápio</Link>
        <h1>{p.nome}</h1>
        <h3>{money(p.preco)}</h3>
        <p>{p.descricao}</p>
        {offline && <p>Preço de referência sujeito a confirmação.</p>}
        <Stepper value={n} set={set} />
        <button type="button" className="btn" onClick={() => add(p.id, n)}>
          <FiShoppingBag />
          Adicionar · {money(n * p.preco)}
        </button>
        <Link
          className="line"
          href={whatsapp(
            "Olá! Gostaria de encomendar " +
              n +
              " × " +
              p.nome +
              ". Pode confirmar o valor e a disponibilidade?",
          )}
        >
          Encomendar pelo WhatsApp ↗
        </Link>
      </div>
    </section>
  );
}
