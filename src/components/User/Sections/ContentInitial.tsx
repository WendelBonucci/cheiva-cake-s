import Link from 'next/link';
import { FiUserPlus, FiPercent, FiGift, FiAward } from 'react-icons/fi';

export default function ContentInitial() {
    // Vantagens mapeadas para criar os mini-cards dinamicamente
    const advantages = [
        {
            id: 1,
            icon: <FiPercent size={20} className="text-green" />,
            title: "Descontos Exclusivos",
            description: "Cupons especiais direto no seu painel."
        },
        {
            id: 2,
            icon: <FiAward size={20} className="text-green" />,
            title: "Programa de Pontos",
            description: "Acumule pontos a cada bolo encomendado."
        },
        {
            id: 3,
            icon: <FiGift size={20} className="text-green" />,
            title: "Mimo de Aniversário",
            description: "Surpresas preparadas para o seu dia especial."
        }
    ];

    return (
        <section className="w-full bg-beige/10 py-30 md:py-60 border-y border-black/5">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">

                    <div className="lg:col-span-7 flex flex-col gap-6 text-left">
                        <div className="flex flex-col gap-2">
                            <span className="text-xs font-black tracking-[0.2em] text-green uppercase block">
                                Clube de Vantagens
                            </span>
                            <h2 className="text-3xl md:text-5xl font-black text-black tracking-tight leading-tight">
                                Faça seu cadastro e <br className="hidden sm:inline" />
                                <span className="text-green">ganhe benefícios</span> exclusivos
                            </h2>
                            <div className="h-1 w-16 bg-beige mt-2 rounded-full" />
                        </div>

                        <p className="text-sm md:text-base text-black/70 font-medium leading-relaxed max-w-2xl">
                            Crie sua conta gratuitamente e tenha acesso a descontos exclusivos. Quanto mais você compra,
                            mais benefícios acumula, garantindo condições especiais para futuras compras e encomendas de
                            bolos personalizados para aniversários, casamentos e grandes celebrações.
                        </p>

                        <div className="pt-2">
                            <Link href="/cadastro" className="inline-flex items-center justify-center gap-2 bg-black hover:bg-green text-white font-bold text-sm tracking-wide py-4 px-8 rounded-xl transition-all duration-300 hover:scale-[1.01] shadow-md hover:shadow-[0_4px_20px_rgba(31,166,90,0.2)] group">
                                <FiUserPlus size={16} className="transition-transform group-hover:rotate-12" />
                                <span>Criar Minha Conta Grátis</span>
                            </Link>
                        </div>
                    </div>

                    <div className="lg:col-span-5 flex flex-col gap-4">
                        {advantages.map((adv) => (
                            <div key={adv.id} className="flex gap-4 p-5 bg-white rounded-2xl border border-black/5 shadow-xs transition-all duration-300 hover:translate-x-1 hover:border-green/20 hover:shadow-[0_8px_25px_rgba(0,0,0,0.02)]">
                                <div className="flex items-center justify-center w-12 h-12 rounded-xl bg-green/10 shrink-0">
                                    {adv.icon}
                                </div>
                                <div className="flex flex-col gap-0.5 justify-center">
                                    <h4 className="font-bold text-sm text-black">
                                        {adv.title}
                                    </h4>
                                    <p className="text-xs text-black/60 font-medium leading-normal">
                                        {adv.description}
                                    </p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}