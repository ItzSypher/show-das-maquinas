import { createFileRoute, Link } from "@tanstack/react-router";
import type { ReactNode } from "react";

import { SITE, waLink } from "@/lib/catalog";

import {
  ArrowIcon,
  FacebookIcon,
  InstagramIcon,
  MailIcon,
  PinIcon,
  WhatsAppIcon,
} from "@/components/site/Icons";

export const Route = createFileRoute("/links")({
  head: () => ({
    meta: [
      { title: "Show de Máquinas | Links" },
      {
        name: "description",
        content: "Fogões industriais e equipamentos para cozinha profissional. Loja online, WhatsApp e redes sociais.",
      },
      { property: "og:title", content: "Show de Máquinas | Links" },
      { property: "og:type", content: "website" },
    ],
  }),
  component: Links,
});

interface Item {
  label: string;
  hint: string;
  href: string;
  icon: ReactNode;
}

const ITEMS: Item[] = [
  {
    label: "Falar no WhatsApp",
    hint: SITE.phone,
    href: waLink("Olá, quero mais informações sobre os fogões."),
    icon: <WhatsAppIcon />,
  },
  { label: "Instagram", hint: SITE.instagramHandle, href: SITE.instagramUrl, icon: <InstagramIcon /> },
  { label: "Facebook", hint: "showdemaquinas1", href: SITE.facebookUrl, icon: <FacebookIcon /> },
  { label: "E-mail", hint: SITE.email, href: `mailto:${SITE.email}`, icon: <MailIcon /> },
  {
    label: "Como chegar",
    hint: "Comendador Soares, Nova Iguaçu",
    href: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(SITE.address)}`,
    icon: <PinIcon />,
  },
];

function Links() {
  return (
    <main
      id="conteudo"
      className="grid min-h-dvh justify-items-center bg-navy px-5 py-10 text-white"
    >
      <div className="w-full max-w-[460px]">
        <header className="grid justify-items-center text-center">
          <img src="/img/logo.png" alt="Show de Máquinas" width={150} height={150} className="size-[132px]" />
          <h1 className="mt-3 text-[1.75rem] font-semibold leading-tight tracking-tight">{SITE.name}</h1>
          <p className="mt-1 max-w-[30ch] text-[0.9375rem] text-white/70">
            Especialista em fogões industriais e equipamentos para cozinha profissional.
          </p>
        </header>

        <nav aria-label="Links" className="mt-8 grid gap-3">
          <Link to="/" className="btn mx-auto w-full justify-between">
            Comprar na loja online
            <span className="ic">
              <ArrowIcon />
            </span>
          </Link>

          <ul className="m-0 mt-2 grid list-none gap-3 p-0">
            {ITEMS.map((it) => (
              <li key={it.label}>
                <a
                  href={it.href}
                  target={it.href.startsWith("mailto:") ? undefined : "_blank"}
                  rel="noopener noreferrer"
                  className="flex min-h-[64px] items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.07] px-4 py-3 shadow-[inset_0_1px_0_oklch(1_0_0/0.14)] transition hover:-translate-y-0.5 hover:bg-white/[0.12]"
                >
                  <span className="grid size-10 flex-none place-items-center rounded-full bg-white/10 [&_svg]:size-5">
                    {it.icon}
                  </span>
                  <span className="min-w-0 flex-1">
                    <b className="block text-base font-semibold">{it.label}</b>
                    <small className="block truncate text-sm text-white/65">{it.hint}</small>
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <p className="mt-8 text-center text-sm text-white/55">Atendimento {SITE.hours}.</p>
      </div>
    </main>
  );
}
