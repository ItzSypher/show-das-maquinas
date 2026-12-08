import { useSuspenseQuery } from "@tanstack/react-query";
import { Link, createFileRoute, notFound, useRouter, type ErrorComponentProps } from "@tanstack/react-router";

import { Footer } from "@/components/site/Footer";
import { Header } from "@/components/site/Header";
import { ArrowIcon, WhatsAppIcon } from "@/components/site/Icons";
import { ProductGrid } from "@/components/site/ProductCard";
import { CATEGORIES, waLink } from "@/lib/catalog";
import { collectionQuery } from "@/lib/queries";

const titleOf = (handle: string): string | undefined =>
  handle === "mais-vendidos" ? "Mais vendidos" : CATEGORIES.find((c) => c.slug === handle)?.title;

export const Route = createFileRoute("/colecoes/$handle")({
  loader: async ({ context, params }) => {
    const title = titleOf(params.handle);
    if (!title) throw notFound();
    await context.queryClient.ensureQueryData(collectionQuery(params.handle));
    return { title };
  },
  head: ({ loaderData }) => {
    const title = loaderData ? `${loaderData.title} | Show de Máquinas` : "Coleção | Show de Máquinas";
    const description = loaderData
      ? `${loaderData.title} para cozinha profissional. Compre online com entrega no Rio e atendimento pelo WhatsApp.`
      : "Equipamentos para cozinha profissional.";
    return {
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
        { property: "og:type", content: "website" },
        { name: "twitter:card", content: "summary_large_image" },
        ...(loaderData ? [] : [{ name: "robots", content: "noindex" }]),
      ],
    };
  },
  component: CollectionPage,
  notFoundComponent: CollectionNotFound,
  errorComponent: CollectionError,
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

function CollectionPage() {
  const { handle } = Route.useParams();
  const { title } = Route.useLoaderData();
  const { data } = useSuspenseQuery(collectionQuery(handle));

  return (
    <Shell>
      <nav aria-label="Caminho" className="mb-4 text-[15px] text-muted-foreground">
        <Link to="/" className="hover:text-red">
          Início
        </Link>{" "}
        / <span className="text-foreground">{title}</span>
      </nav>
      <h1 className="h-lg mb-8 lg:mb-10">{title}</h1>
      {data.length > 0 ? (
        <ProductGrid products={data} />
      ) : (
        <div className="panel max-w-xl p-6 sm:p-8">
          <p className="lead">Ainda não temos produtos desta categoria no site. Chame no WhatsApp que a gente ajuda você a encontrar.</p>
          <a
            href={waLink(`Olá! Procuro opções de ${title}.`)}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-wa mt-6 inline-flex"
          >
            <WhatsAppIcon />
            Falar no WhatsApp
          </a>
        </div>
      )}
    </Shell>
  );
}

function CollectionNotFound() {
  return (
    <Shell>
      <h1 className="h-lg mb-4">Categoria não encontrada</h1>
      <Link to="/" hash="categorias" className="btn btn-sm">
        Ver categorias
        <span className="ic">
          <ArrowIcon />
        </span>
      </Link>
    </Shell>
  );
}

function CollectionError({ reset }: ErrorComponentProps) {
  const router = useRouter();
  return (
    <Shell>
      <h1 className="h-lg mb-4">Não foi possível carregar os produtos</h1>
      <button type="button" className="btn btn-sm" onClick={() => { void router.invalidate(); reset(); }}>
        Tentar de novo
      </button>
    </Shell>
  );
}
