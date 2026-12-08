import { SITE, waLink } from "@/lib/catalog";

import { WhatsAppIcon } from "./Icons";

export function Contact() {
  return (
    <section id="contato" aria-labelledby="h-ct" className="pb-14 lg:pb-24">
      <div className="wrap">
        <div className="reveal grid items-center gap-8 rounded-[28px] border border-white/10 bg-red p-6 text-white shadow-[var(--shadow-lift),inset_0_1px_0_oklch(1_0_0/0.3)] sm:p-10 lg:grid-cols-[6fr_5fr] lg:gap-16 lg:p-16">
          <div className="min-w-0">
            <h2 id="h-ct" className="h-lg">
              Fale com a gente antes de comprar.
            </h2>
            <p className="lead mt-4 max-w-[34ch]">Atendimento pelo WhatsApp, de {SITE.hours}.</p>
            <a
              href={waLink("Olá! Gostaria de falar sobre um produto.")}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-light mt-7"
            >
              <WhatsAppIcon />
              Chamar no WhatsApp
            </a>
          </div>
          <ul className="grid min-w-0 list-none gap-5 p-0">
            <li>
              <small className="sr-only">WhatsApp</small>
              <b className="text-[clamp(1.625rem,3vw,2.5rem)] font-semibold leading-tight tracking-tight">
                {SITE.phone}
              </b>
            </li>
            <li>
              <small className="sr-only">Instagram</small>
              <b className="text-xl font-semibold sm:text-2xl">{SITE.instagramHandle}</b>
            </li>
            <li>
              <small className="sr-only">Endereço</small>
              <b className="text-lg font-semibold leading-snug sm:text-xl">{SITE.address}</b>
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}
