export type Product = {
  id: string;
  nome: string;
  preco: number;
  categoria: string;
  descricao: string;
  imagem: string;
};
const rows: [string, string, number, string, string][] = [
  [
    "pdNbqvN8SIeYFRzu8WV7",
    "Bolo de Morango",
    79.9,
    "bolodemorango",
    "Cobertura rosa e morangos frescos.",
  ],
  [
    "4xmSmhkRPw60BaHTBplN",
    "Bolo de Chocolate",
    79.9,
    "bolodechocolate",
    "Bolo artesanal com cobertura de chocolate.",
  ],
  [
    "vBlmegXkEEya3m7jWF0w",
    "Bolo de Pistache",
    79.9,
    "bolodepistache",
    "Cobertura cremosa e acabamento com pistache.",
  ],
  [
    "6YXAPo4a5tPP3cSkET1m",
    "Pudim",
    14,
    "pudim",
    "Fatia de pudim com calda de caramelo.",
  ],
  [
    "2Y57eQdPBCPwjQvdyfB1",
    "Bolo de KitKat",
    84.9,
    "bolokitkat",
    "Bolo de chocolate com KitKat.",
  ],
  [
    "Oi1hEe4llozPewUr7zEp",
    "Bolo de Cenoura com Chocolate",
    49.9,
    "bolodecenoura",
    "Bolo caseiro de cenoura com cobertura de chocolate.",
  ],
  [
    "HLh9oRtWMVEk6eoPmzei",
    "Bolo de Chocolate Branco",
    79.9,
    "bolodechocolatebranco",
    "Bolo artesanal de chocolate branco.",
  ],
  [
    "Vj3uoWiYqIeyyauvxqfP",
    "Bolo de Limão",
    79.9,
    "bolodelimao",
    "Bolo artesanal com raspas de limão.",
  ],
  [
    "d8OUPjj9UGG6lPvulAWO",
    "Bolo Red Velvet",
    79.9,
    "boloredvelvet",
    "Massa vermelha e cobertura clara.",
  ],
  [
    "L3RoeNpc3x1PdUpiaQew",
    "Delícia de Abacaxi",
    14.5,
    "deliciaabacaxi",
    "Sobremesa cremosa de abacaxi.",
  ],
];
export const saved: Product[] = rows.map(
  ([id, nome, preco, imagem, descricao]) => ({
    id,
    nome,
    preco,
    imagem,
    descricao,
    categoria: nome.startsWith("Bolo") ? "Bolos" : "Sobremesas",
  }),
);
export const pictures = [...saved.map((p) => p.imagem), "deliciademorango"];
export function normalize(
  id: string,
  data: Record<string, unknown>,
): Product | null {
  const preco = Number(String(data.preco).replace(",", "."));
  const nome = String(data.nome || "").trim();
  if (!nome || !Number.isFinite(preco) || preco <= 0 || data.ativo === false)
    return null;
  const imagem = pictures.includes(String(data.imagem))
    ? String(data.imagem)
    : saved.find((p) => p.id === id)?.imagem ||
      (id === "GpiFsumGRspl7wMTBqjl" ? "deliciademorango" : "");
  return {
    id,
    nome,
    preco,
    imagem,
    categoria: String(data.categoria || "Outros")
      .trim()
      .toLowerCase()
      .replace(/^./, (c) => c.toUpperCase()),
    descricao: String(data.descricao || ""),
  };
}
export const money = (n: number) =>
  n.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
export const whatsapp = (msg = "Olá! Gostaria de solicitar um orçamento.") =>
  `https://wa.me/5585997276499?text=${encodeURIComponent(msg)}`;
