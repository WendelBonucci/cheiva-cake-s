import Link from "next/link";
import { whatsapp } from "@/lib/catalog";
export const metadata = { title: "Privacidade" };
export default function Page() {
  return (
    <section className="wrap section narrow">
      <h1>Privacidade</h1>
      <p>
        A sacola e os favoritos ficam neste navegador, inclusive após sair da
        conta. Você pode removê-los na loja ou limpar os dados do site.
      </p>
      <p>
        O acesso opcional usa o Google e o Firebase para identificar sua conta
        por nome, e-mail e identificador. A loja consulta o catálogo no
        Firestore. A hospedagem da Vercel pode registrar dados técnicos de
        acesso.
      </p>
      <p>
        Ao abrir o WhatsApp, os itens e observações são encaminhados ao serviço
        para preencher a mensagem. Evite inserir dados sensíveis. A equipe
        registra pedidos confirmados para acompanhar o preparo e a entrega.
      </p>
      <Link href={whatsapp("Olá! Tenho uma solicitação sobre meus dados.")}>
        Solicitar acesso, correção ou exclusão de dados ↗
      </Link>
    </section>
  );
}
