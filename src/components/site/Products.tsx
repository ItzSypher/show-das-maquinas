import { PRODUCTS, formatBRL, installment, waLink, type Product } from "@/lib/catalog";

import { ArrowIcon } from "./Icons";

function normalize(s: string): string {
  return s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();
}

function ProductCard({ product }: { product: Product }) {
  return (
    <article className="panel group flex min-w-0 shrink-0 basis-[min(78vw,300px)] snap-start flex-col p-3 min-[480px]:basis-auto transition-shadow duration-500 hover:shadow-[var(--shadow-lift)]">
      <div className="shot aspect-square rounded-2xl bg-secondary shadow-none">
        <img
          src={product.image.url}
          alt={product.image.alt}
          loading="lazy"
          width={800}
          height={800}
          className="group-hover:scale-105"
        />
      </div>
      <h3 className="mt-4 min-h-[2.75em] px-1 text-[1.0625rem] font-semibold leading-snug">
        {product.title}
      </h3>
      <p className="mt-2 px-1">
        <span className="text-2xl font-semibold tracking-tight">{formatBRL(product.price)}</span>{" "}
        <span className="text-[15px] text-muted-foreground">no Pix</span>
      </p>
      <p className="px-1 text-sm text-muted-foreground">
        ou 12x de {formatBRL(installment(product.price))}
      </p>
      <a
        href={waLink(`Olá! Quero comprar: ${product.title}`)}
        target="_blank"
        rel="noopener noreferrer"
        className="btn btn-sm mt-4 self-start"
      >
        Comprar
        <span className="ic">
          <ArrowIcon />
        </span>
      </a>
    </article>
  );
}

export function Products({ query }: { query: string }) {
  const q = normalize(query.trim());
  const list = q ? PRODUCTS.filter((p) => normalize(p.title).includes(q)) : PRODUCTS;

  return (
    <section id="produtos" aria-labelledby="h-prod" className="sec">
      <div className="wrap">
        <h2 id="h-prod" className="h-lg mb-8 lg:mb-10">
          {q ? "Resultado da busca" : "Mais vendidos"}
        </h2>
        {list.length > 0 ? (
          <div className="reveal no-bar -mx-[var(--m)] flex snap-x snap-mandatory gap-4 overflow-x-auto px-[var(--m)] pb-2 min-[480px]:mx-0 min-[480px]:grid min-[480px]:grid-cols-2 min-[480px]:overflow-visible min-[480px]:px-0 min-[480px]:pb-0 lg:grid-cols-4 lg:gap-5">
            {list.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        ) : (
          <p className="lead">
            Nada encontrado para “{query.trim()}”. Chame no WhatsApp e a gente procura para você.
          </p>
        )}
      </div>
    </section>
  );
}
