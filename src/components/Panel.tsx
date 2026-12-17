"use client";
import {
  addDoc,
  collection,
  doc,
  onSnapshot,
  serverTimestamp,
  updateDoc,
} from "firebase/firestore";
import { useEffect, useState } from "react";
import { money, normalize, pictures } from "@/lib/catalog";
import { db } from "@/lib/firebase";

type Row = { id: string; [key: string]: unknown };
const states = ["Confirmado", "Em preparo", "Pronto", "Entregue", "Cancelado"];
export default function Panel() {
  const [products, list] = useState<Row[]>([]),
    [orders, show] = useState<Row[]>([]),
    [edit, pick] = useState<Row>(),
    [msg, say] = useState(""),
    [busy, wait] = useState(false),
    [failed, fail] = useState(false);
  useEffect(() => {
    const subs = [
      ["produtos", list],
      ["pedidos", show],
    ] as const;
    const stops = subs.map(([name, put]) =>
      onSnapshot(
        collection(db, name),
        (snap) => put(snap.docs.map((d) => ({ ...d.data(), id: d.id }))),
        () => fail(true),
      ),
    );
    return () => {
      for (const stop of stops) stop();
    };
  }, []);
  async function save(
    name: string,
    id: string,
    data: Record<string, unknown>,
    form?: HTMLFormElement,
  ) {
    wait(true);
    say("Salvando…");
    try {
      if (id) await updateDoc(doc(db, name, id), data);
      else await addDoc(collection(db, name), data);
      say("Salvo.");
      if (form) {
        form.reset();
        if (name === "produtos") pick(undefined);
      }
    } catch {
      say("Falha ao salvar. Confira as permissões e os campos.");
    } finally {
      wait(false);
    }
  }
  const selected = edit && normalize(edit.id, { ...edit, ativo: true });
  return (
    <>
      {failed && (
        <p role="alert">
          Falha ao consultar registros. Confira as regras do Firestore.
        </p>
      )}
      <output>{msg}</output>
      <h2>Produtos</h2>
      <form
        key={edit?.id || "new"}
        onSubmit={(e) => {
          e.preventDefault();
          const f = e.currentTarget;
          const data = Object.fromEntries(new FormData(f));
          save(
            "produtos",
            edit?.id || "",
            { ...data, preco: Number(data.preco), ativo: true },
            f,
          );
        }}
      >
        <label>
          Nome
          <input
            name="nome"
            defaultValue={selected?.nome}
            required
            maxLength={100}
            pattern=".*\S.*"
          />
        </label>
        <label>
          Preço em reais
          <input
            type="number"
            min="0.01"
            max="99999"
            step="0.01"
            name="preco"
            defaultValue={selected?.preco}
            required
          />
        </label>
        <label>
          Categoria
          <select name="categoria" defaultValue={selected?.categoria}>
            <option>Bolos</option>
            <option>Sobremesas</option>
          </select>
        </label>
        <label>
          Descrição
          <textarea
            name="descricao"
            defaultValue={selected?.descricao}
            maxLength={600}
          />
        </label>
        <label>
          Imagem
          <select name="imagem" required defaultValue={selected?.imagem || ""}>
            <option value="">Selecione</option>
            {pictures.map((i) => (
              <option key={i}>{i}</option>
            ))}
          </select>
        </label>
        <button type="submit" className="btn" disabled={busy}>
          {edit ? "Salvar e publicar" : "Cadastrar produto"}
        </button>
        {edit && (
          <button type="button" onClick={() => pick(undefined)}>
            Cancelar
          </button>
        )}
      </form>
      {products.map((p) => (
        <div className="line" key={p.id}>
          {String(p.nome)}
          <button type="button" onClick={() => pick(p)}>
            Editar
          </button>
          <button
            type="button"
            disabled={busy}
            onClick={() =>
              save("produtos", p.id, {
                ativo: p.ativo === false,
                preco: Number(String(p.preco).replace(",", ".")),
              })
            }
          >
            {p.ativo === false ? "Exibir" : "Ocultar"}
          </button>
        </div>
      ))}
      <h2>Pedidos</h2>
      <p>Registre aqui as encomendas confirmadas pelo WhatsApp.</p>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          const f = e.currentTarget,
            data = Object.fromEntries(new FormData(f));
          save(
            "pedidos",
            "",
            {
              ...data,
              total: Number(data.total),
              status: states[0],
              criado: serverTimestamp(),
            },
            f,
          );
        }}
      >
        <label>
          Referência, itens e data combinada
          <textarea required name="resumo" maxLength={500} />
        </label>
        <label>
          Valor final
          <input type="number" required min="0.01" step="0.01" name="total" />
        </label>
        <button type="submit" className="btn" disabled={busy}>
          Registrar pedido
        </button>
      </form>
      {orders.map((o) => (
        <div key={o.id}>
          <p>
            {String(o.resumo)} · {money(Number(o.total))}
          </p>
          <select
            aria-label={`Status de ${o.resumo}`}
            disabled={busy}
            value={String(o.status)}
            onChange={(e) => save("pedidos", o.id, { status: e.target.value })}
          >
            {states.map((s) => (
              <option key={s}>{s}</option>
            ))}
          </select>
        </div>
      ))}
    </>
  );
}
