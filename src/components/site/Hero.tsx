import { waLink } from "@/lib/catalog";

import { ArrowIcon, CheckIcon, TruckIcon, WhatsAppIcon } from "./Icons";

const TRUST = ["Entrega no Rio e região", "Checkout seguro", "Produto novo com garantia"];

export function Hero() {
  return (
    <section aria-labelledby="h-hero" className="pb-14 pt-9 sm:pt-12 lg:pb-24 lg:pt-20">
      <div className="wrap grid items-center gap-10 lg:grid-cols-[6fr_5fr] lg:gap-16">
        <div className="min-w-0">
          <h1 id="h-hero" className="h-xl rise">
            Fogões industriais, entregues no Rio.
          </h1>
          <p className="lead rise rise-2 mt-6 max-w-[36ch]">
            Fogões e equipamentos para cozinha profissional. Compre online e tire dúvidas pelo
            WhatsApp.
          </p>
          <div className="rise rise-3 mt-9 flex flex-col gap-3 min-[480px]:flex-row min-[480px]:flex-wrap">
            <a href="#produtos" className="btn justify-between min-[480px]:justify-center">
              Ver fogões
              <span className="ic">
                <ArrowIcon />
              </span>
            </a>
            <a
              href={waLink("Olá! Quero ajuda para escolher um fogão.")}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-wa"
            >
              <WhatsAppIcon />
              Chamar no WhatsApp
            </a>
          </div>
          <ul className="mt-9 flex list-none flex-wrap gap-x-7 gap-y-3 p-0 text-[15px] font-medium">
            {TRUST.map((t) => (
              <li key={t} className="flex items-center gap-2">
                <CheckIcon className="size-5 flex-none text-red" />
                {t}
              </li>
            ))}
          </ul>
        </div>
        <div className="relative isolate">
          <span className="absolute -right-2.5 -top-5 -z-10 aspect-square w-[34%] rounded-full bg-red" />
          <span className="absolute -bottom-4 -left-3 -z-10 aspect-square w-[22%] rounded-full bg-navy" />
          <div className="shot aspect-[4/3.4] sm:aspect-[16/10] lg:aspect-[5/6]">
            <img
              src="/img/hero-cozinha.jpg"
              alt="Cozinha profissional com fogão industrial de aço inox aceso"
              width={1400}
              height={1738}
              fetchPriority="high"
              className="absolute inset-0"
            />
            <span className="absolute bottom-4 left-4 z-10 inline-flex items-center gap-2 rounded-xl border border-line bg-white px-3.5 py-2.5 text-sm font-semibold text-navy shadow-[var(--shadow-card)]">
              <TruckIcon className="size-5 text-red" />
              Pronta entrega
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
