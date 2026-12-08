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
      {/* Profundidade: foto da cozinha esmaecida, brilho vermelho espalhado e brilho azul embaixo */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[820px] overflow-hidden lg:h-full"
      >
        <img
          src="/img/hero-cozinha.jpg"
          alt=""
          className="size-full object-cover object-[50%_40%] opacity-35 mix-blend-luminosity"
        />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,oklch(0.219_0.078_267.8/0.55)_0%,oklch(0.219_0.078_267.8/0.85)_60%,var(--navy)_100%)]" />
      </div>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-[40px] -z-10 h-[920px] w-[min(1100px,150vw)] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,oklch(0.53_0.197_20.9/0.45),transparent)] blur-3xl lg:left-[28%] lg:top-[8%]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-40 left-1/2 -z-10 h-[420px] w-[min(900px,120vw)] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,oklch(0.285_0.099_268.4),transparent)] blur-2xl"
      />

      <div className="mx-auto grid w-full max-w-[520px] gap-7 px-5 pb-12 pt-10 sm:pt-14 lg:max-w-[1240px] lg:grid-cols-[5fr_6fr] lg:items-center lg:gap-x-[clamp(48px,6vw,112px)] lg:px-10 lg:py-16">
        <div className="grid gap-7 lg:gap-10">
          <header
            className="rise grid justify-items-center text-center lg:justify-items-start lg:text-left"
            style={step(0)}
          >
            <img
              src="/img/logo-alpha.png"
              alt="Show de Máquinas"
              width={672}
              height={489}
              className="h-auto w-[clamp(210px,62vw,300px)] drop-shadow-[0_10px_30px_oklch(0_0_0/0.35)] lg:-ml-3 lg:w-[clamp(280px,27vw,440px)]"
            />
            <h1 className="mt-5 text-[clamp(2rem,1.3rem+3vw,3.75rem)] font-semibold leading-[1.02] tracking-tight lg:mt-8">
              {SITE.name}
            </h1>
            <p className="mt-3 max-w-[32ch] text-[clamp(1rem,0.92rem+0.45vw,1.3125rem)] leading-snug text-white/75">
              Especialista em fogões industriais e equipamentos para cozinha profissional.
            </p>
          </header>

          <ul className="rise m-0 grid list-none grid-cols-5 gap-2 p-0 lg:flex lg:gap-6" style={step(1)}>
            {QUICK.map((q) => (
              <li key={q.label} className="lg:w-[76px]">
                <a
                  href={q.href}
                  target={q.href.startsWith("mailto:") ? undefined : "_blank"}
                  rel="noopener noreferrer"
                  className="group grid justify-items-center gap-2 text-[clamp(0.75rem,0.7rem+0.2vw,0.875rem)] font-medium text-white/80"
                >
                  <span
                    className={`grid size-14 place-items-center rounded-full transition duration-300 group-hover:-translate-y-1 group-active:scale-95 lg:size-[68px] [&_svg]:size-6 lg:[&_svg]:size-7 ${
                      q.accent ? "bg-wa text-white shadow-[0_12px_26px_-10px_var(--wa)]" : glass
                    }`}
                  >
                    {q.icon}
                  </span>
                  {q.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="grid gap-7 lg:gap-8">
          <Link
            to="/"
            className="rise lk-shine group relative flex min-h-[132px] items-center overflow-hidden rounded-[26px] border border-white/20 bg-[linear-gradient(100deg,var(--red-light)_-5%,var(--red-2)_95%)] p-5 shadow-[inset_0_1px_0_oklch(1_0_0/0.4),0_24px_48px_-20px_oklch(0.53_0.197_20.9/0.9)] transition duration-300 hover:-translate-y-0.5 active:scale-[0.99] lg:min-h-[190px] lg:p-8"
            style={step(2)}
          >
            <span className="relative z-10 grid max-w-[56%] gap-2">
              <small className="text-[0.75rem] font-semibold uppercase tracking-[0.12em] text-white/80">
                Loja online
              </small>
              <b className="text-[clamp(1.375rem,1.1rem+1vw,2rem)] font-semibold leading-tight">Comprar agora</b>
              <span className="text-[clamp(0.875rem,0.8rem+0.3vw,1.0625rem)] leading-snug text-white/85">
                Fogões, chapas, refrigeração e mais.
              </span>
            </span>
            <img
              src="/img/prod-fogao.jpg"
              alt=""
              className="absolute -right-3 top-1/2 size-[156px] -translate-y-1/2 -rotate-3 rounded-[22px] object-cover shadow-[0_18px_36px_-12px_oklch(0_0_0/0.6)] ring-1 ring-white/40 transition duration-500 group-hover:-rotate-1 group-hover:scale-105 lg:-right-2 lg:size-[clamp(150px,16vw,230px)]"
            />
            <span className="absolute bottom-4 right-4 z-10 grid size-10 place-items-center rounded-full bg-white text-navy shadow-lg transition duration-500 [rotate:-45deg] group-hover:[rotate:0deg] lg:size-12 [&_svg]:size-[19px]">
              <ArrowIcon />
            </span>
          </Link>

          <a
            href={waLink(WA_MSG)}
            target="_blank"
            rel="noopener noreferrer"
            className={`rise group flex items-center gap-4 rounded-[26px] p-4 transition duration-300 hover:-translate-y-0.5 hover:bg-white/[0.12] lg:p-5 ${glass}`}
            style={step(3)}
          >
            <span className="grid size-14 flex-none place-items-center rounded-2xl bg-wa text-white shadow-[0_12px_26px_-10px_var(--wa)] lg:size-16 [&_svg]:size-7 lg:[&_svg]:size-8">
              <WhatsAppIcon />
            </span>
            <span className="min-w-0 flex-1">
              <b className="block text-[clamp(1.125rem,1rem+0.4vw,1.375rem)] font-semibold">Falar com a gente</b>
              <small className="block text-[clamp(0.9375rem,0.88rem+0.25vw,1.0625rem)] text-white/70">{SITE.phone}</small>
              <small className="block text-[clamp(0.8125rem,0.77rem+0.2vw,0.9375rem)] text-white/55">
                Atendimento {SITE.hours}
              </small>
            </span>
            <ArrowIcon className="size-5 flex-none text-white/60 transition group-hover:translate-x-1" />
          </a>

          <section aria-labelledby="h-cat" className="rise grid gap-3" style={step(4)}>
            <h2
              id="h-cat"
              className="text-[clamp(0.8125rem,0.76rem+0.2vw,0.9375rem)] font-semibold uppercase tracking-[0.14em] text-white/70"
            >
              Escolha por categoria
            </h2>
            <ul className="no-bar -mx-5 my-0 flex list-none scroll-pl-5 snap-x snap-mandatory gap-3 overflow-x-auto px-5 pb-2 lg:mx-0 lg:scroll-pl-0 lg:px-0">
              {CATEGORIES.filter((c) => c.image).map((c) => (
                <li key={c.slug} className="w-[44%] max-w-[240px] flex-none snap-start sm:w-[34%] lg:w-[31%]">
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
                    <b className="absolute inset-x-3 bottom-3 text-[clamp(0.9375rem,0.88rem+0.25vw,1.0625rem)] font-semibold leading-tight">
                      {c.title}
                    </b>
                  </Link>
                </li>
              ))}
            </ul>
          </section>

          <p
            className={`rise flex items-center gap-3 rounded-2xl px-4 py-3 text-[clamp(0.875rem,0.82rem+0.2vw,1rem)] leading-snug text-white/80 ${glass}`}
            style={step(5)}
          >
            <TruckIcon className="size-6 flex-none text-white" />
            Entregamos em todo o Brasil, com foco no Rio de Janeiro. O frete aparece no carrinho, pelo CEP.
          </p>

          <footer
            className="rise grid justify-items-center gap-1 pt-2 text-center text-[0.8125rem] text-white/55 lg:justify-items-start lg:text-left"
            style={step(6)}
          >
            <span>{SITE.address}</span>
            <span>© {SITE.name}</span>
          </footer>
        </div>
      </div>
    </main>
  );
}
