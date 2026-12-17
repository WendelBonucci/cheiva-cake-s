"use client";
import { onIdTokenChanged, type User } from "firebase/auth";
import dynamic from "next/dynamic";
import Link from "next/link";
import { useEffect, useState } from "react";
import { auth } from "@/lib/firebase";
import { loginWithGoogle, logout } from "@/services/Auth/Auth";

const Panel = dynamic(() => import("./Panel"));
export default function Session({ admin }: { admin: boolean }) {
  const [user, set] = useState<User | null>(),
    [allowed, allow] = useState(false),
    [busy, wait] = useState(false),
    [error, warn] = useState(false);
  useEffect(
    () =>
      onIdTokenChanged(
        auth,
        async (u) => {
          allow(false);
          set(u);
          if (u)
            try {
              const token = await u.getIdTokenResult();
              if (auth.currentUser === u) allow(token.claims.admin === true);
            } catch {
              warn(true);
            }
        },
        () => warn(true),
      ),
    [],
  );
  async function change() {
    wait(true);
    warn(false);
    try {
      if (user) await logout();
      else await loginWithGoogle();
    } catch {
      warn(true);
    } finally {
      wait(false);
    }
  }
  return (
    <>
      {error && (
        <p role="alert">
          Não foi possível acessar a conta. Verifique a conexão e tente
          novamente.
        </p>
      )}
      {user === undefined ? (
        <p>Verificando acesso…</p>
      ) : (
        <>
          {user ? (
            <p>Olá, {user.displayName || user.email}</p>
          ) : (
            <p>
              Entre com o Google para acessar sua conta.{" "}
              <Link href="/privacidade">Ver privacidade</Link>
            </p>
          )}
          <button
            type="button"
            className="btn"
            disabled={busy}
            onClick={change}
          >
            {busy ? "Aguarde…" : user ? "Sair" : "Entrar com Google"}
          </button>
          {allowed && !admin && (
            <Link className="line" href="/admin">
              Gerenciar loja →
            </Link>
          )}
          {admin &&
            user &&
            (allowed ? <Panel /> : <p>Acesso restrito à administração.</p>)}
        </>
      )}
    </>
  );
}
