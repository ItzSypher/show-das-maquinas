import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";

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
  head: () => ({
    meta: [
      { title: "Show de Máquinas | Fogões e equipamentos para cozinha profissional" },
      {
        name: "description",
        content:
          "Fogões industriais, chapas, fornos, refrigeração e utensílios para cozinha profissional. Compre online, com entrega no Rio e atendimento pelo WhatsApp.",
      },
    ],
  }),
  component: Index,
});

function Index() {
  const [query, setQuery] = useState("");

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
