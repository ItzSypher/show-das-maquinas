import { keepPreviousData, useQuery, useSuspenseQuery } from "@tanstack/react-query";

import { bestsellersQuery, searchProductsQuery } from "@/lib/queries";

import { ProductGrid } from "./ProductCard";

export function Products({ query }: { query: string }) {
  const q = query.trim();
  const best = useSuspenseQuery(bestsellersQuery());
  const search = useQuery({ ...searchProductsQuery(q), enabled: q.length > 0, placeholderData: keepPreviousData });
  const list = q ? (search.data ?? []) : best.data;

  return (
    <section id="produtos" aria-labelledby="h-prod" className="sec">
      <div className="wrap">
        <h2 id="h-prod" className="h-lg mb-8 lg:mb-10">
          {q ? "Resultado da busca" : "Mais vendidos"}
        </h2>
        {list.length > 0 ? (
          <ProductGrid products={list} />
        ) : q && search.isFetching ? (
          <p className="lead">Buscando…</p>
        ) : (
          <p className="lead">
            {q
              ? `Nada encontrado para “${q}”. Chame no WhatsApp e a gente procura para você.`
              : "Em breve, novos produtos por aqui."}
          </p>
        )}
      </div>
    </section>
  );
}
