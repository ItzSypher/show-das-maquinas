// Dados da loja. Os produtos vêm do catálogo online (src/lib/shopify.ts).

export const SITE = {
  name: "Show de Máquinas",
  whatsappNumber: "5521990559885",
  phone: "(21) 99055-9885",
  email: "showdasmaquinas@hotmail.com",
  instagramHandle: "@showdemaquinas",
  instagramUrl: "https://www.instagram.com/showdemaquinas/",
  facebookUrl: "https://www.facebook.com/showdemaquinas1",
  hours: "segunda a sexta, das 9h às 18h",
  address: "R. Manoel Teixeira, 147, Comendador Soares, Nova Iguaçu - RJ",
} as const;

export function waLink(message?: string): string {
  const base = `https://wa.me/${SITE.whatsappNumber}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}

export interface Category {
  slug: string;
  title: string;
  /** Categorias com foto viram cartão grande; as demais viram atalho. */
  image?: string;
}

export const CATEGORIES: Category[] = [
  { slug: "fogoes", title: "Fogões e Cocção", image: "/img/cat-fogoes.jpg" },
  { slug: "dark-kitchen", title: "Dark Kitchen", image: "/img/cat-darkkitchen.jpg" },
  { slug: "refrigeracao", title: "Refrigeração", image: "/img/cat-refrigeracao.jpg" },
  { slug: "utensilios", title: "Utensílios de Cozinha", image: "/img/cat-utensilios.jpg" },
  { slug: "chapas", title: "Chapas e Fritadeiras" },
  { slug: "fornos", title: "Fornos" },
  { slug: "conservar", title: "Conservar e Expor" },
  { slug: "preparo", title: "Preparo" },
];

const brl = new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" });
export const formatBRL = (value: number): string => brl.format(value);

/** Parcela em 12x: o preço no Pix tem 7% de desconto sobre o valor parcelado. */
export const installment = (pixPrice: number): number => pixPrice / 0.93 / 12;

// Valores fictícios de exemplo. O frete real vem da Shopify, pelo CEP.
export const DELIVERY_ZONES = [
  { range: "Até 10 km", note: "Frete a partir de", price: "R$ 29,90" },
  { range: "Até 50 km", note: "Frete a partir de", price: "R$ 59,90" },
] as const;

export const FAQ = [
  {
    q: "Como funciona a entrega?",
    a: "Entregamos em todo o Brasil, com foco no Rio de Janeiro. O valor do frete aparece no carrinho, conforme o seu CEP.",
  },
  {
    q: "Posso falar com alguém antes de comprar?",
    a: "Pode. Chame no WhatsApp e tire suas dúvidas sobre medidas, gás e instalação.",
  },
  {
    q: "Os produtos são novos e têm garantia?",
    a: "Sim, são produtos novos com garantia. O prazo aparece na página de cada produto.",
  },
  {
    q: "Como faço o pagamento?",
    a: "Você paga no checkout seguro da loja. As formas de pagamento aparecem antes de finalizar.",
  },
  {
    q: "Em quanto tempo recebo?",
    a: "Trabalhamos com pronta entrega. Consulte as condições na página do produto ou pelo WhatsApp.",
  },
  {
    q: "Vocês têm loja física?",
    a: "Hoje o atendimento é online e pelo WhatsApp.",
  },
];
