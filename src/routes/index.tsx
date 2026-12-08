import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";

import { bestsellersQuery } from "@/lib/queries";

import { Categories } from "@/components/site/Categories";
import { Contact } from "@/components/site/Contact";
import { Delivery } from "@/components/site/Delivery";
import { Faq } from "@/components/site/Faq";
import { Footer } from "@/components/site/Footer";
import { Header } from "@/components/site/Header";
import { Hero } from "@/components/site/Hero";
import { Instagram } from "@/components/site/Instagram";
import { Products } from "@/components/site/Products";

// The home route ships no og:image, so serve-time hosting can inject the
// project's social preview (explicit og:image or latest screenshot).
export const Route = createFileRoute("/")({
  validateSearch: (search: Record<string, unknown>): { q?: string } =>
    typeof search["q"] === "string" && search["q"] ? { q: search["q"] } : {},
  loader: ({ context }) => context.queryClient.ensureQueryData(bestsellersQuery()),
  head: () => ({
    meta: [
      { title: "Show de Máquinas | Fogões e equipamentos para cozinha profissional" },
      {
        name: "description",
        content:
          "Fogões industriais, chapas, fornos, refrigeração e utensílios para cozinha profissional. Compre online, com entrega no Rio e atendimento pelo WhatsApp.",
      },
      { property: "og:title", content: "Show de Máquinas | Equipamentos para cozinha profissional" },
      {
        property: "og:description",
        content: "Fogões industriais, chapas, refrigeração e utensílios, com entrega no Rio.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  const { q } = Route.useSearch();
  const [query, setQuery] = useState(q ?? "");

  return (
    <>
      <Header query={query} onQuery={setQuery} />
      <main id="conteudo">
        <Hero />
        <Categories />
        <Instagram />
        <Products query={query} />
        <Delivery />
        <Faq />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
