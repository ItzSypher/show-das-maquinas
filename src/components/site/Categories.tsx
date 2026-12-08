import { CATEGORIES, waLink } from "@/lib/catalog";

import { ArrowIcon } from "./Icons";

const askAbout = (title: string) => waLink(`Olá! Quero ver opções de ${title}.`);

export function Categories() {
  const withPhoto = CATEGORIES.filter((c) => c.image);
  const others = CATEGORIES.filter((c) => !c.image);

  return (
    <section id="categorias" aria-labelledby="h-cat" className="pb-14 lg:pb-24">
      <div className="wrap">
        <h2 id="h-cat" className="h-lg mb-8 lg:mb-10">
          Compre por categoria
        </h2>
        <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4 lg:gap-5">
          {withPhoto.map((c) => (
            <a
              key={c.slug}
              href={askAbout(c.title)}
              target="_blank"
              rel="noopener noreferrer"
              className="shot reveal group block aspect-[4/5] text-white"
            >
              <img
                src={c.image}
                alt=""
                loading="lazy"
                className="absolute inset-0 -z-10 group-hover:scale-105"
              />
              <span className="absolute inset-0 -z-10 bg-gradient-to-t from-navy/85 via-navy/10 to-transparent" />
              <span className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-2 p-3.5 sm:p-5">
                <span className="text-[1.0625rem] font-semibold leading-tight sm:text-xl">
                  {c.title}
                </span>
                <span className="hidden size-10 flex-none place-items-center rounded-full bg-white text-black transition-transform duration-500 group-hover:rotate-[-45deg] sm:grid">
                  <ArrowIcon className="size-[19px]" />
                </span>
              </span>
            </a>
          ))}
        </div>
        <div className="reveal mt-6 flex flex-wrap items-center gap-2.5">
          <span className="mr-1 text-[15px] font-medium text-muted-foreground">Também temos</span>
          {others.map((c) => (
            <a
              key={c.slug}
              href={askAbout(c.title)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center rounded-xl border border-line bg-white px-4 text-[15px] font-medium shadow-[var(--shadow-card)] transition-colors hover:border-red hover:text-red"
            >
              {c.title}
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
