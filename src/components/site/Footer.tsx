import { Link } from "@tanstack/react-router";

import { CATEGORIES, SITE, waLink } from "@/lib/catalog";

import { WhatsAppIcon } from "./Icons";

const half = Math.ceil(CATEGORIES.length / 2);
const columns = [
  { title: "Categorias", items: CATEGORIES.slice(0, half) },
  { title: "Mais", items: CATEGORIES.slice(half) },
];

export function Footer() {
  return (
    <>
      <footer className="bg-navy pb-10 pt-14 text-white">
        <div className="wrap">
          <div className="grid gap-9 sm:grid-cols-2 lg:grid-cols-[2fr_1fr_1fr_1fr] lg:gap-8">
            <div className="min-w-0">
              <img
                src="/img/logo.png"
                alt="Show de Máquinas"
                width={104}
                height={104}
                className="size-[88px] rounded-2xl"
              />
              <p className="mt-4 max-w-[34ch] text-[15px] leading-relaxed text-white/80">
                Fogões e equipamentos para cozinha profissional, com entrega no Rio.
              </p>
            </div>
            {columns.map((col) => (
              <div key={col.title}>
                <h3 className="mb-3.5 font-semibold">{col.title}</h3>
                <ul className="grid list-none gap-2 p-0 text-[15px] text-white/80">
                  {col.items.map((c) => (
                    <li key={c.slug}>
                      <Link to="/colecoes/$handle" params={{ handle: c.slug }} className="hover:text-white">
                        {c.title}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
            <div>
              <h3 className="mb-3.5 font-semibold">Atendimento</h3>
              <ul className="grid list-none gap-2 p-0 text-[15px] text-white/80">
                <li>
                  <a
                    href={waLink()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-white"
                  >
                    WhatsApp
                  </a>
                </li>
                <li>
                  <a
                    href={SITE.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-white"
                  >
                    Instagram
                  </a>
                </li>
                <li>Seg a sex, 9h às 18h</li>
              </ul>
            </div>
          </div>
          <p className="mt-12 border-t border-white/10 pt-6 text-sm text-white/60">
            © 2026 Todos os direitos reservados.
          </p>
        </div>
      </footer>
      <a
        href={waLink("Olá! Vim pelo site.")}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chamar no WhatsApp"
        className="fixed bottom-4 right-4 z-50 grid size-14 place-items-center rounded-full border border-white/30 bg-wa text-white shadow-[0_14px_28px_-10px_oklch(0.55_0.17_150/0.8),inset_0_1px_0_oklch(1_0_0/0.4)] transition-transform duration-300 hover:scale-105 sm:bottom-6 sm:right-6 sm:size-16"
      >
        <WhatsAppIcon className="size-8" />
      </a>
    </>
  );
}
