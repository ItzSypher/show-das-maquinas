import { createFileRoute, Link } from "@tanstack/react-router";
import type { CSSProperties, ReactNode } from "react";

import { CATEGORIES, SITE, waLink } from "@/lib/catalog";

import {
  ArrowIcon,
  FacebookIcon,
  InstagramIcon,
  MailIcon,
  PinIcon,
  TruckIcon,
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

const MAPS = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(SITE.address)}`;
const WA_MSG = "Olá, quero mais informações sobre os fogões.";

interface Quick {
  label: string;
  href: string;
  icon: ReactNode;
  accent?: boolean;
}

const QUICK: Quick[] = [
  { label: "WhatsApp", href: waLink(WA_MSG), icon: <WhatsAppIcon />, accent: true },
  { label: "Instagram", href: SITE.instagramUrl, icon: <InstagramIcon /> },
  { label: "Facebook", href: SITE.facebookUrl, icon: <FacebookIcon /> },
  { label: "E-mail", href: `mailto:${SITE.email}`, icon: <MailIcon /> },
  { label: "Mapa", href: MAPS, icon: <PinIcon /> },
];

/** Entrada escalonada: cada bloco sobe um pouco depois do anterior. */
const step = (n: number): CSSProperties => ({ animationDelay: `${n * 90}ms` });

const glass =
  "border border-white/12 bg-white/[0.07] shadow-[inset_0_1px_0_oklch(1_0_0/0.16),0_18px_40px_-24px_oklch(0_0_0/0.8)] backdrop-blur-md";

function Links() {
  return (
    <main id="conteudo" className="relative isolate min-h-dvh overflow-clip bg-navy text-white">
      {/* Profundidade: foto da cozinha esmaecida no topo, halo vermelho e brilho azul embaixo */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[760px] overflow-hidden">
        <img
          src="/img/hero-cozinha.jpg"
          alt=""
          className="size-full object-cover object-[50%_40%] opacity-40 mix-blend-luminosity"
        />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,oklch(0.219_0.078_267.8/0.55)_0%,oklch(0.219_0.078_267.8/0.82)_55%,var(--navy)_100%)]" />
        <div className="absolute left-1/2 top-[70px] h-[340px] w-[520px] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,oklch(0.53_0.197_20.9/0.75),transparent)] blur-2xl" />
      </div>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-40 left-1/2 -z-10 h-[420px] w-[620px] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,oklch(0.285_0.099_268.4),transparent)] blur-2xl"
      />

      <div className="mx-auto grid w-full max-w-[520px] gap-7 px-5 pb-12 pt-10 sm:pt-14">
        <header className="rise grid justify-items-center text-center" style={step(0)}>
          <div className="relative">
            <span aria-hidden="true" className="lk-halo absolute -inset-5 -z-10 rounded-[44px] bg-red/55 blur-2xl" />
            <img
              src="/img/logo.png"
              alt="Show de Máquinas"
              width={150}
              height={150}
              className="size-[168px] rounded-[38px] shadow-[0_24px_50px_-18px_oklch(0.53_0.197_20.9/0.9)] ring-1 ring-white/25 sm:size-[184px]"
            />
          </div>
          <h1 className="mt-5 text-[2rem] font-semibold leading-none tracking-tight sm:text-[2.25rem]">{SITE.name}</h1>
          <p className="mt-3 max-w-[32ch] text-base leading-snug text-white/75">
            Especialista em fogões industriais e equipamentos para cozinha profissional.
          </p>
        </header>

        <ul className="rise m-0 grid list-none grid-cols-5 gap-2 p-0" style={step(1)}>
          {QUICK.map((q) => (
            <li key={q.label}>
              <a
                href={q.href}
                target={q.href.startsWith("mailto:") ? undefined : "_blank"}
                rel="noopener noreferrer"
                className="group grid justify-items-center gap-2 text-[0.75rem] font-medium text-white/80"
              >
                <span
                  className={`grid size-14 place-items-center rounded-full transition duration-300 group-hover:-translate-y-1 group-active:scale-95 sm:size-[60px] [&_svg]:size-6 ${
                    q.accent ? "bg-wa text-navy shadow-[0_12px_26px_-10px_var(--wa)]" : glass
                  }`}
                >
                  {q.icon}
                </span>
                {q.label}
              </a>
            </li>
          ))}
        </ul>

        <Link
          to="/"
          className="rise lk-shine group relative flex min-h-[132px] items-center overflow-hidden rounded-[26px] border border-white/20 bg-[linear-gradient(100deg,var(--red-light)_-5%,var(--red-2)_95%)] p-5 shadow-[inset_0_1px_0_oklch(1_0_0/0.4),0_24px_48px_-20px_oklch(0.53_0.197_20.9/0.9)] transition duration-300 hover:-translate-y-0.5 active:scale-[0.99]"
          style={step(2)}
        >
          <span className="relative z-10 grid max-w-[58%] gap-2">
            <small className="text-[0.75rem] font-semibold uppercase tracking-[0.12em] text-white/80">Loja online</small>
            <b className="text-[1.375rem] font-semibold leading-tight">Comprar agora</b>
            <span className="text-sm leading-snug text-white/85">Fogões, chapas, refrigeração e mais.</span>
          </span>
          <img
            src="/img/prod-fogao.jpg"
            alt=""
            className="absolute -right-3 top-1/2 size-[156px] -translate-y-1/2 -rotate-3 rounded-[22px] object-cover shadow-[0_18px_36px_-12px_oklch(0_0_0/0.6)] ring-1 ring-white/40 transition duration-500 group-hover:-rotate-1 group-hover:scale-105"
          />
          <span className="absolute bottom-4 right-4 z-10 grid size-10 place-items-center rounded-full bg-white text-navy shadow-lg transition duration-500 [rotate:-45deg] group-hover:[rotate:0deg] [&_svg]:size-[19px]">
            <ArrowIcon />
          </span>
        </Link>

        <a
          href={waLink(WA_MSG)}
          target="_blank"
          rel="noopener noreferrer"
          className={`rise group flex items-center gap-4 rounded-[26px] p-4 transition duration-300 hover:-translate-y-0.5 hover:bg-white/[0.12] ${glass}`}
          style={step(3)}
        >
          <span className="grid size-14 flex-none place-items-center rounded-2xl bg-wa text-navy shadow-[0_12px_26px_-10px_var(--wa)] [&_svg]:size-7">
            <WhatsAppIcon />
          </span>
          <span className="min-w-0 flex-1">
            <b className="block text-lg font-semibold">Falar com a gente</b>
            <small className="block text-[0.9375rem] text-white/70">{SITE.phone}</small>
            <small className="block text-[0.8125rem] text-white/55">Atendimento {SITE.hours}</small>
          </span>
          <ArrowIcon className="size-5 flex-none text-white/60 transition group-hover:translate-x-1" />
        </a>

        <section aria-labelledby="h-cat" className="rise grid gap-3" style={step(4)}>
          <h2 id="h-cat" className="text-[0.8125rem] font-semibold uppercase tracking-[0.14em] text-white/70">
            Escolha por categoria
          </h2>
          <ul className="no-bar -mx-5 my-0 flex list-none scroll-pl-5 snap-x snap-mandatory gap-3 overflow-x-auto px-5 pb-2">
            {CATEGORIES.filter((c) => c.image).map((c) => (
              <li key={c.slug} className="w-[44%] max-w-[210px] flex-none snap-start">
                <Link
                  to="/colecoes/$handle"
                  params={{ handle: c.slug }}
                  className="group relative block aspect-[4/5] overflow-hidden rounded-[22px] border border-white/15 shadow-[0_18px_36px_-20px_oklch(0_0_0/0.9)]"
                >
                  <img
                    src={c.image}
                    alt=""
                    loading="lazy"
                    className="size-full object-cover transition duration-700 group-hover:scale-105"
                  />
                  <span className="absolute inset-0 bg-[linear-gradient(180deg,transparent_45%,oklch(0.219_0.078_267.8/0.92)_100%)]" />
                  <b className="absolute inset-x-3 bottom-3 text-[0.9375rem] font-semibold leading-tight">{c.title}</b>
                </Link>
              </li>
            ))}
          </ul>
        </section>

        <p
          className={`rise flex items-center gap-3 rounded-2xl px-4 py-3 text-sm leading-snug text-white/80 ${glass}`}
          style={step(5)}
        >
          <TruckIcon className="size-6 flex-none text-white" />
          Entregamos em todo o Brasil, com foco no Rio de Janeiro. O frete aparece no carrinho, pelo CEP.
        </p>

        <footer className="rise grid justify-items-center gap-1 pt-2 text-center text-[0.8125rem] text-white/55" style={step(6)}>
          <span>{SITE.address}</span>
          <span>© {SITE.name}</span>
        </footer>
      </div>
    </main>
  );
}
