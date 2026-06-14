"use client";
import { useState } from "react";
import Image from "next/image";
import { FcGoogle } from "react-icons/fc";
import { loginWithGoogle } from "@/services/Auth/Auth";

export default function GoogleLoginButton() {
    const [isAuthenticating, setIsAuthenticating] = useState(false);

    async function handleLogin() {
        if (isAuthenticating) return;

        try {
            setIsAuthenticating(true);
            const user = await loginWithGoogle();
            console.log(user);
            console.log(`Bem-vindo ${user?.displayName || "Cliente"}`);
        } catch (error) {
            console.error("Erro na autenticação:", error);
        } finally {
            setIsAuthenticating(false);
        }
    }

    return (
        <section className="w-full  max-w-5xl mx-auto bg-white rounded-3xl border border-black/5 shadow-[0_15px_50px_rgba(0,0,0,0.04)] overflow-hidden min-h-screen grid grid-cols-1 md:grid-cols-12 m-30">

            <div className="md:col-span-5 relative w-full h-64 md:h-full bg-beige/20 overflow-hidden" id="register">
                <Image
                    fill
                    alt="Image-ilustrative"
                    src="/cheivacuser.png"
                    className="object-cover transition-transform duration-700 hover:scale-102"
                    priority
                    sizes="(max-width: 768px) 100vw, 400px"
                />
                <div className="absolute inset-0 bg-linear-to-t from-black/20 to-transparent" />
            </div>

            <div className="md:col-span-7 flex flex-col justify-center items-center px-6 py-10 md:px-16 md:py-12 bg-white">
                <div className="w-full max-w-sm flex flex-col gap-8">

                    <div className="flex flex-col items-center gap-2 text-center">
                        <span className="text-[10px] font-black uppercase tracking-[0.3em] text-green">
                            Clube Cheiva Cake's
                        </span>
                        <h2 className="text-2xl md:text-3xl font-black text-black tracking-tight">
                            Cadastro Rápido e Simples
                        </h2>
                        <div className="h-1 w-12 bg-beige mt-1 rounded-full" />
                        <p className="text-xs md:text-sm text-black/60 font-medium leading-relaxed mt-2">
                            Acesse com sua conta Google e já fique cadastrado em nosso sistema de vantagens para acumular benefícios!
                        </p>
                    </div>

                    <div className="w-full">
                        <button
                            type="button"
                            onClick={handleLogin}
                            disabled={isAuthenticating}
                            className="flex items-center justify-center gap-3 w-full px-5 py-4 bg-white border border-black/10 text-sm font-bold text-black rounded-xl shadow-xs transition-all duration-200 hover:bg-neutral-50 hover:border-black/20 hover:shadow-sm active:scale-[0.99] disabled:opacity-60 disabled:cursor-not-allowed group/btn"
                        >
                            {isAuthenticating ? (
                                <div className="w-5 h-5 border-2 border-black/10 border-t-green rounded-full animate-spin" />
                            ) : (
                                <div className="transition-transform duration-200 group-hover/btn:scale-110">
                                    <FcGoogle size={22} />
                                </div>
                            )}
                            <span>{isAuthenticating ? "Conectando à sua conta..." : "Entrar com o Google"}</span>
                        </button>
                    </div>

                    <p className="text-[10px] text-center text-black/40 font-medium">
                        Ao continuar, você aceita de forma segura os nossos termos de uso do clube de benefícios.
                    </p>
                </div>
            </div>
        </section>
    );
}