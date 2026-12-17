"use client";
import dynamic from "next/dynamic";
import { Catalog } from "./Catalog";

const Session = dynamic(() => import("./Session"), {
  ssr: false,
  loading: () => <p>Verificando conta…</p>,
});
export default function Account({ admin = false }: { admin?: boolean }) {
  return (
    <>
      <section className="wrap section narrow">
        <h1>{admin ? "Administração" : "Minha conta"}</h1>
        {process.env.NEXT_PUBLIC_FIREBASE_API_KEY &&
        process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID ? (
          <Session admin={admin} />
        ) : (
          <p>
            Acesso temporariamente indisponível. Você pode fazer encomendas sem
            entrar.
          </p>
        )}
      </section>
      {!admin && <Catalog likes />}
    </>
  );
}
