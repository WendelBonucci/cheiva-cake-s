import "./globals.css";
import { Store } from "@/components/Store";
import { catalog } from "@/services/Product/Product";
export const dynamic = "force-dynamic";
export const metadata = {
  metadataBase: new URL("https://cheiva-cake-s.vercel.app"),
  title: {
    default: "Cheiva Cake’s | Confeitaria artesanal",
    template: "%s | Cheiva Cake’s",
  },
  description:
    "Bolos artesanais, sobremesas e encomendas personalizadas no Ceará. Escolha os sabores e consulte a disponibilidade pelo WhatsApp.",
  icons: { icon: "/logocheivacakes.png" },
  openGraph: {
    locale: "pt_BR",
    type: "website",
    images: ["/doces/ilustrativeImg3.webp"],
  },
};
export default async function Layout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR">
      <body>
        <Store {...(await catalog())}>{children}</Store>
      </body>
    </html>
  );
}
