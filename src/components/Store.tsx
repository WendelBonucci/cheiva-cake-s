"use client";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { createContext, useContext, useEffect, useRef, useState } from "react";
import { FaWhatsapp } from "react-icons/fa";
import {
  FiArrowRight,
  FiHeart,
  FiMenu,
  FiMinus,
  FiPlus,
  FiSearch,
  FiShoppingBag,
  FiTrash2,
  FiUser,
  FiX,
} from "react-icons/fi";
import { money, type Product, whatsapp } from "@/lib/catalog";

type Counts = Record<string, number>;
const Context = createContext({
  items: [] as Product[],
  offline: false,
  add: (_id: string, _qty: number) => {},
  favorites: [] as string[],
  toggle: (_id: string) => {},
});
export const useStore = () => useContext(Context);
const nav = [
  ["/", "Início"],
  ["/produtos", "Cardápio"],
  ["/#sobre", "Nossa história"],
  ["/contato", "Contato"],
];
function Brand() {
  return (
    <Link className="brand" href="/">
      Cheiva <i>Cake’s</i>
    </Link>
  );
}
export function Photo({ p }: { p: Product }) {
  return p.imagem ? (
    <Image
      src={`/doces/${p.imagem}.webp`}
      alt={p.nome}
      fill
      sizes="(max-width:700px) 48vw, 360px"
    />
  ) : (
    <span>Foto em breve</span>
  );
}
export function Favorite({ id }: { id: string }) {
  const { favorites, toggle } = useStore();
  return (
    <button
      type="button"
      aria-label="Favoritar"
      aria-pressed={favorites.includes(id)}
      onClick={() => toggle(id)}
    >
      <FiHeart fill={favorites.includes(id) ? "currentColor" : "none"} />
    </button>
  );
}
export function Stepper({
  value,
  set,
}: {
  value: number;
  set: (n: number) => void;
}) {
  return (
    <div className="step">
      <button
        type="button"
        aria-label="Diminuir"
        disabled={value <= 1}
        onClick={() => set(value - 1)}
      >
        <FiMinus />
      </button>
      {value}
      <button
        type="button"
        aria-label="Aumentar"
        disabled={value >= 99}
        onClick={() => set(value + 1)}
      >
        <FiPlus />
      </button>
    </div>
  );
}
export function Store({
  children,
  items,
  offline,
}: {
  children: React.ReactNode;
  items: Product[];
  offline: boolean;
}) {
  const [counts, update] = useState<Counts>({});
  const [favorites, fav] = useState<string[]>([]);
  const [ready, init] = useState(false);
  const [panel, open] = useState("");
  const [note, write] = useState("");
  const path = usePathname();
  const dialog = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    try {
      const { bag, likes } = JSON.parse(
        localStorage.getItem("cheiva2") || "{}",
      );
      if (bag)
        update(
          Object.fromEntries(
            Object.entries(bag).filter(
              ([_, q]) =>
                Number.isInteger(q) && Number(q) > 0 && Number(q) <= 99,
            ),
          ) as Counts,
        );
      if (Array.isArray(likes)) fav(likes);
    } catch {}
    init(true);
  }, []);
  useEffect(() => {
    if (ready)
      try {
        localStorage.setItem(
          "cheiva2",
          JSON.stringify({ bag: counts, likes: favorites }),
        );
      } catch {}
  }, [counts, favorites, ready]);
  useEffect(() => {
    if (panel) {
      dialog.current?.showModal();
      document.body.style.overflow = "hidden";
    } else dialog.current?.close();
    return () => {
      document.body.style.overflow = "";
    };
  }, [panel]);
  const rows = items.filter((p) => counts[p.id] > 0);
  const total =
    rows.reduce((a, p) => a + Math.round(p.preco * 100) * counts[p.id], 0) /
    100;
  const message = [
    "Olá! Gostaria de confirmar esta encomenda:",
    ...rows.map(
      (p) => `${counts[p.id]} × ${p.nome} — ${money(p.preco * counts[p.id])}`,
    ),
    `Subtotal estimado: ${money(total)}`,
    note,
    "Pode confirmar valores, disponibilidade e entrega?",
  ]
    .filter(Boolean)
    .join("\n");
  function set(id: string, n: number) {
    update((prev) => ({ ...prev, [id]: n }));
  }
  function add(id: string, n: number) {
    update((prev) => ({ ...prev, [id]: Math.min(99, (prev[id] || 0) + n) }));
    open("Sua sacola");
  }
  const links = nav.map(([url, label]) => (
    <Link
      key={url}
      aria-current={path === url ? "page" : undefined}
      href={url}
      onClick={() => open("")}
    >
      {label}
    </Link>
  ));
  return (
    <Context.Provider
      value={{
        items,
        offline,
        add,
        favorites,
        toggle: (id) =>
          fav((prev) =>
            prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id],
          ),
      }}
    >
      <header>
        <div className="wrap bar">
          <Brand />
          <nav>{links}</nav>
          <div className="actions">
            <Link aria-label="Buscar" href="/produtos?buscar=1">
              <FiSearch />
            </Link>
            <Link aria-label="Minha conta" href="/user">
              <FiUser />
            </Link>
            <button
              type="button"
              className="bag"
              aria-label="Abrir sacola"
              onClick={() => open("Sua sacola")}
            >
              <FiShoppingBag />
              <small>{rows.reduce((a, p) => a + counts[p.id], 0)}</small>
            </button>
            <button
              type="button"
              className="mobile"
              aria-label="Abrir menu"
              onClick={() => open("Menu")}
            >
              <FiMenu />
            </button>
          </div>
        </div>
      </header>
      <main>{children}</main>
      <footer>
        <div className="wrap bar">
          <Brand />
          <nav>
            {links}
            <Link href="/privacidade">Privacidade</Link>
          </nav>
          <Link href={whatsapp()}>WhatsApp ↗</Link>
        </div>
      </footer>
      <button
        type="button"
        className="chat"
        aria-label="Atendimento"
        onClick={() => open("Atendimento")}
      >
        <FaWhatsapp />
      </button>
      <dialog ref={dialog} aria-label={panel} onCancel={() => open("")}>
        <div className="bar">
          <h2>{panel}</h2>
          <button type="button" aria-label="Fechar" onClick={() => open("")}>
            <FiX />
          </button>
        </div>
        {panel === "Menu" ? (
          <nav>
            {links}
            <Link href="/user" onClick={() => open("")}>
              Minha conta
            </Link>
          </nav>
        ) : panel === "Atendimento" ? (
          <>
            <p>Como podemos ajudar?</p>
            {[
              "Quero um bolo personalizado",
              "Quero consultar a pronta entrega",
              "Qual é o prazo e a taxa de entrega?",
            ].map((t) => (
              <Link key={t} className="line" href={whatsapp(`Olá! ${t}`)}>
                {t}
                <FiArrowRight />
              </Link>
            ))}
          </>
        ) : (
          <>
            {rows.map((p) => (
              <div className="line" key={p.id}>
                <div className="thumb">
                  <Photo p={p} />
                </div>
                <div>
                  <b>{p.nome}</b>
                  <p>{money(p.preco * counts[p.id])}</p>
                  <Stepper value={counts[p.id]} set={(n) => set(p.id, n)} />
                </div>
                <button
                  type="button"
                  aria-label="Remover"
                  onClick={() => set(p.id, 0)}
                >
                  <FiTrash2 />
                </button>
              </div>
            ))}
            {Object.keys(counts)
              .filter((id) => counts[id] && !items.some((p) => p.id === id))
              .map((id) => (
                <button type="button" key={id} onClick={() => set(id, 0)}>
                  Item indisponível · remover
                </button>
              ))}
            {rows.length ? (
              <>
                <label>
                  Data desejada e observações
                  <textarea
                    maxLength={300}
                    value={note}
                    onChange={(e) => write(e.target.value)}
                  />
                </label>
                <div className="bar">
                  <b>Subtotal estimado</b>
                  <b>{money(total)}</b>
                </div>
                <p>
                  Confirme preço, prazo e entrega com a confeitaria. O pedido só
                  será enviado quando você enviar a mensagem.
                </p>
                <Link
                  className="btn"
                  target="_blank"
                  rel="noopener noreferrer"
                  href={whatsapp(message)}
                >
                  <FaWhatsapp />
                  Continuar no WhatsApp
                </Link>
              </>
            ) : (
              <p>Sua sacola está vazia.</p>
            )}
            <Link className="line" href="/produtos" onClick={() => open("")}>
              Ver cardápio <FiArrowRight />
            </Link>
          </>
        )}
      </dialog>
    </Context.Provider>
  );
}
