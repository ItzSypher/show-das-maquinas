import { Link } from "@tanstack/react-router";
import { useState } from "react";
import { toast } from "sonner";

import { formatBRL, installment } from "@/lib/catalog";
import type { StoreProduct } from "@/lib/shopify";
import { useCart } from "@/stores/cart";

import { ArrowIcon } from "./Icons";

export function ProductCard({ product }: { product: StoreProduct }) {
  const addItem = useCart((s) => s.addItem);
  const setOpen = useCart((s) => s.setOpen);
  const [busy, setBusy] = useState(false);
  const img = product.images[0];

  const buy = async () => {
    setBusy(true);
    const ok = await addItem(product, 1);
    setBusy(false);
    if (ok) setOpen(true);
    else toast.error("Não foi possível adicionar. Tente de novo.", { position: "top-center" });
  };

  return (
    <article className="panel group flex min-w-0 shrink-0 basis-[min(78vw,300px)] snap-start flex-col p-3 min-[480px]:basis-auto transition-shadow duration-500 hover:shadow-[var(--shadow-lift)]">
      <Link to="/produtos/$handle" params={{ handle: product.handle }} className="block">
        <div className="shot aspect-square rounded-2xl bg-secondary shadow-none">
          {img && (
            <img src={img.url} alt={img.alt} loading="lazy" width={800} height={800} className="group-hover:scale-105" />
          )}
        </div>
        <h3 className="mt-4 min-h-[2.75em] px-1 text-[1.0625rem] font-semibold leading-snug">{product.title}</h3>
      </Link>
      <p className="mt-2 px-1">
        <span className="text-2xl font-semibold tracking-tight">{formatBRL(product.price)}</span>{" "}
        <span className="text-[15px] text-muted-foreground">no Pix</span>
      </p>
      <p className="px-1 text-sm text-muted-foreground">ou 12x de {formatBRL(installment(product.price))}</p>
      <button
        type="button"
        onClick={buy}
        disabled={busy || !product.available}
        className="btn btn-sm mt-4 self-start disabled:opacity-60"
      >
        {product.available ? (busy ? "Adicionando" : "Comprar") : "Esgotado"}
        <span className="ic">
          <ArrowIcon />
        </span>
      </button>
    </article>
  );
}

export function ProductGrid({ products }: { products: StoreProduct[] }) {
  return (
    <div className="reveal no-bar -mx-[var(--m)] flex snap-x snap-mandatory gap-4 overflow-x-auto px-[var(--m)] pb-2 min-[480px]:mx-0 min-[480px]:grid min-[480px]:grid-cols-2 min-[480px]:overflow-visible min-[480px]:px-0 min-[480px]:pb-0 lg:grid-cols-4 lg:gap-5">
      {products.map((p) => (
        <ProductCard key={p.id} product={p} />
      ))}
    </div>
  );
}
