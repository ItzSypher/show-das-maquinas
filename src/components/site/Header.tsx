import { Link, useNavigate } from "@tanstack/react-router";
import { useState } from "react";

import { CATEGORIES, waLink } from "@/lib/catalog";

import { CartButton, CartDrawer } from "./CartDrawer";
import { SearchIcon, WhatsAppIcon } from "./Icons";

interface HeaderProps {
  /** Na home a busca filtra a lista ao digitar; nas outras páginas leva para a home. */
  query?: string;
  onQuery?: (value: string) => void;
}

export function Header({ query: external, onQuery }: HeaderProps) {
  const [local, setLocal] = useState("");
  const navigate = useNavigate();
  const query = external ?? local;
  const setQuery = onQuery ?? setLocal;

  return (
    <>
      <a
        href="#conteudo"
        className="absolute left-2 top-2 z-[100] -translate-y-20 rounded-xl bg-white px-4 py-2 font-medium focus:translate-y-0"
      >
        Ir para o conteúdo
      </a>
      <div className="bg-red px-4 py-2 text-center text-sm font-semibold text-white">
        Pronta entrega. Consulte nossas condições.
      </div>
      <header className="sticky top-0 z-40 border-b border-white/10 bg-navy text-white">
        <div className="wrap flex min-h-[68px] items-center gap-3 sm:min-h-[84px] sm:gap-5">
          <Link to="/" className="flex-none" aria-label="Show de Máquinas, página inicial">
            <img
              src="/img/logo.png"
              alt="Show de Máquinas"
              width={72}
              height={72}
              className="size-[52px] sm:size-[72px]"
            />
          </Link>
          <form
            role="search"
            className="flex min-h-[46px] min-w-0 flex-1 items-center rounded-[14px] border border-white/20 bg-white pl-4 pr-1.5 shadow-[inset_0_1px_0_oklch(1_0_0/0.6)] sm:min-h-[52px] sm:max-w-[620px] sm:pl-5 lg:flex-none lg:basis-[620px]"
            onSubmit={(e) => {
              e.preventDefault();
              if (onQuery) {
                document.getElementById("produtos")?.scrollIntoView({ behavior: "smooth" });
              } else {
                const q = query.trim();
                void navigate({ to: "/", search: q ? { q } : {}, hash: "produtos" });
              }
            }}
          >
            <label htmlFor="busca" className="sr-only">
              Buscar produtos
            </label>
            <input
              id="busca"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Buscar produtos"
              className="min-w-0 flex-1 bg-transparent text-base font-medium text-navy outline-none placeholder:text-muted-foreground"
            />
            <button
              type="submit"
              aria-label="Buscar"
              className="grid size-10 flex-none place-items-center rounded-[10px] bg-red text-white transition-colors hover:bg-red-2"
            >
              <SearchIcon className="size-5" />
            </button>
          </form>
          <a
            href={waLink("Olá! Vim pelo site e gostaria de ajuda.")}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-wa ml-auto hidden min-h-12 sm:inline-flex"
          >
            <WhatsAppIcon />
            WhatsApp
          </a>
          <CartButton />
          <CartDrawer />
        </div>
        <nav aria-label="Categorias" className="pb-3.5">
          <ul className="wrap no-bar flex list-none gap-2 overflow-x-auto p-0">
            {CATEGORIES.map((c) => (
              <li key={c.slug} className="flex-none">
                <Link
                  to="/colecoes/$handle"
                  params={{ handle: c.slug }}
                  className="inline-flex min-h-10 items-center whitespace-nowrap rounded-xl border border-white/10 bg-navy-2 px-4 text-[15px] font-medium shadow-[inset_0_1px_0_oklch(1_0_0/0.12)] transition-colors hover:bg-red"
                >
                  {c.title}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </header>
    </>
  );
}
