import { useSuspenseQuery } from "@tanstack/react-query";
import { Link, createFileRoute, notFound, useRouter, type ErrorComponentProps } from "@tanstack/react-router";
import { useState } from "react";
import { toast } from "sonner";

import { Footer } from "@/components/site/Footer";
import { Header } from "@/components/site/Header";
import { ArrowIcon, WhatsAppIcon } from "@/components/site/Icons";
import { formatBRL, installment, waLink } from "@/lib/catalog";
import { productQuery } from "@/lib/queries";
import { useCart } from "@/stores/cart";

export const Route = createFileRoute("/produtos/$handle")({
  loader: async ({ context, params }) => {
    const product = await context.queryClient.ensureQueryData(productQuery(params.handle));
    if (!product) throw notFound();
    const img = product.images[0];
    return { title: product.title, description: product.description, image: img?.url };
  },
  head: ({ loaderData }) => {
    const title = loaderData ? `${loaderData.title} | Show de Máquinas` : "Produto | Show de Máquinas";
    const description = loaderData?.description.slice(0, 155) || "Equipamento para cozinha profissional.";
    return {
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
        { property: "og:type", content: "product" },
        { name: "twitter:card", content: "summary_large_image" },
        ...(loaderData?.image
          ? [
              { property: "og:image", content: loaderData.image },
              { name: "twitter:image", content: loaderData.image },
            ]
          : []),
        ...(loaderData ? [] : [{ name: "robots", content: "noindex" }]),
      ],
    };
  },
  component: ProductPage,
  notFoundComponent: ProductNotFound,
  errorComponent: ProductError,
});

function Shell({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Header />
      <main id="conteudo" className="sec">
        <div className="wrap">{children}</div>
      </main>
      <Footer />
    </>
  );
}

function ProductPage() {
  const { handle } = Route.useParams();
  const { data } = useSuspenseQuery(productQuery(handle));
  const addItem = useCart((s) => s.addItem);
  const setOpen = useCart((s) => s.setOpen);
  const [active, setActive] = useState(0);
  const [qty, setQty] = useState(1);
  const [busy, setBusy] = useState(false);

  if (!data) return <ProductNotFound />;
  const product = data;
  const img = product.images[active] ?? product.images[0];

  const add = async () => {
    setBusy(true);
    const ok = await addItem(product, qty);
    setBusy(false);
    if (ok) setOpen(true);
    else toast.error("Não foi possível adicionar. Tente de novo.");
  };

  return (
    <Shell>
      <nav aria-label="Caminho" className="mb-6 text-[15px] text-muted-foreground">
        <Link to="/" className="hover:text-red">
          Início
        </Link>{" "}
        / <span className="text-foreground">{product.title}</span>
      </nav>
      <div className="grid gap-8 lg:grid-cols-2 lg:gap-12">
        <div className="min-w-0">
          <div className="shot aspect-square rounded-3xl bg-secondary">
            {img && <img src={img.url} alt={img.alt} width={1000} height={1000} />}
          </div>
          {product.images.length > 1 && (
            <div className="mt-3 flex flex-wrap gap-2">
              {product.images.map((im, i) => (
                <button
                  key={im.url}
                  type="button"
                  aria-label={`Ver imagem ${i + 1}`}
                  onClick={() => setActive(i)}
                  className={`size-16 overflow-hidden rounded-xl border-2 ${i === active ? "border-red" : "border-transparent"}`}
                >
                  <img src={im.url} alt="" className="size-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>
        <div className="min-w-0">
          <h1 className="h-lg">{product.title}</h1>
          <p className="mt-5">
            <span className="text-3xl font-semibold tracking-tight">{formatBRL(product.price)}</span>{" "}
            <span className="text-muted-foreground">no Pix</span>
          </p>
          <p className="text-muted-foreground">ou 12x de {formatBRL(installment(product.price))}</p>
          {product.description && <p className="lead mt-6">{product.description}</p>}

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <div className="inline-flex min-h-12 items-center rounded-[14px] border border-line bg-white">
              <button type="button" aria-label="Diminuir quantidade" onClick={() => setQty((q) => Math.max(1, q - 1))} className="grid size-12 place-items-center text-xl">
                −
              </button>
              <span className="w-8 text-center font-semibold" aria-live="polite">
                {qty}
              </span>
              <button type="button" aria-label="Aumentar quantidade" onClick={() => setQty((q) => Math.min(99, q + 1))} className="grid size-12 place-items-center text-xl">
                +
              </button>
            </div>
            <button type="button" onClick={add} disabled={busy || !product.available} className="btn disabled:opacity-60">
              {product.available ? (busy ? "Adicionando" : "Adicionar ao carrinho") : "Esgotado"}
              <span className="ic">
                <ArrowIcon />
              </span>
            </button>
          </div>
          <a
            href={waLink(`Olá! Tenho uma dúvida sobre o produto: ${product.title}`)}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-light mt-3 inline-flex"
          >
            <WhatsAppIcon />
            Tirar dúvida no WhatsApp
          </a>
          <p className="panel mt-8 p-4 text-[15px] font-medium">
            Entrega no Rio e região, frete calculado no carrinho pelo CEP.
          </p>
        </div>
      </div>
    </Shell>
  );
}

function ProductNotFound() {
  return (
    <Shell>
      <h1 className="h-lg mb-4">Produto não encontrado</h1>
      <Link to="/" className="btn btn-sm">
        Voltar para a loja
        <span className="ic">
          <ArrowIcon />
        </span>
      </Link>
    </Shell>
  );
}

function ProductError({ reset }: ErrorComponentProps) {
  const router = useRouter();
  return (
    <Shell>
      <h1 className="h-lg mb-4">Não foi possível carregar o produto</h1>
      <button
        type="button"
        className="btn btn-sm"
        onClick={() => {
          void router.invalidate();
          reset();
        }}
      >
        Tentar de novo
      </button>
    </Shell>
  );
}
