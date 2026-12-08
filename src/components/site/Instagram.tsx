import { useEffect, useRef, useState } from "react";

import { SITE } from "@/lib/catalog";

import { ArrowIcon, NextIcon, PrevIcon } from "./Icons";

const POSTS = [
  { src: "/img/post-6-bocas.jpg", alt: "Post: fogão industrial 6 bocas com forno" },
  { src: "/img/post-4-bocas.jpg", alt: "Post: fogão industrial 4 bocas com forno" },
];

const edge = "max(var(--m), calc((100% - var(--maxw)) / 2 + var(--m)))";

export function Instagram() {
  const track = useRef<HTMLDivElement>(null);
  const [overflow, setOverflow] = useState(false);

  useEffect(() => {
    const el = track.current;
    if (!el) return;
    const check = () => setOverflow(el.scrollWidth > el.clientWidth + 4);
    check();
    const ro = new ResizeObserver(check);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const scroll = (dir: 1 | -1) => {
    const el = track.current;
    const card = el?.querySelector<HTMLElement>("[data-card]");
    if (!el || !card) return;
    el.scrollBy({ left: dir * (card.offsetWidth + 16), behavior: "smooth" });
  };

  return (
    <section aria-labelledby="h-ig" className="sec bg-navy text-white">
      <div className="wrap mb-8 flex items-end justify-between gap-5 lg:mb-10">
        <div className="min-w-0">
          <h2 id="h-ig" className="h-lg">
            Direto do Instagram
          </h2>
          <p className="mt-3 max-w-[44ch] text-white/80">
            Lançamentos e novidades de {SITE.instagramHandle}.
          </p>
        </div>
        {overflow && (
          <div className="hidden flex-none gap-2.5 sm:flex">
            <button
              type="button"
              className="btn-round"
              aria-label="Posts anteriores"
              onClick={() => scroll(-1)}
            >
              <PrevIcon />
            </button>
            <button
              type="button"
              className="btn-round"
              aria-label="Próximos posts"
              onClick={() => scroll(1)}
            >
              <NextIcon />
            </button>
          </div>
        )}
      </div>
      <div
        ref={track}
        tabIndex={0}
        aria-label="Posts do Instagram"
        className="reveal no-bar flex snap-x snap-mandatory gap-4 overflow-x-auto"
        style={{ paddingInline: edge, scrollPaddingInline: edge }}
      >
        {POSTS.map((p) => (
          <a
            key={p.src}
            data-card
            href={SITE.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="shot group aspect-[4/5] shrink-0 basis-[min(72vw,320px)] snap-start border-white/15"
          >
            <img
              src={p.src}
              alt={p.alt}
              loading="lazy"
              width={708}
              height={874}
              className="group-hover:scale-[1.04]"
            />
          </a>
        ))}
        <a
          data-card
          href={SITE.instagramUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="shot flex aspect-[4/5] shrink-0 basis-[min(72vw,320px)] snap-start flex-col items-start justify-between gap-4 border-white/20 bg-navy p-5 sm:p-6"
        >
          <img
            src="/img/logo.png"
            alt=""
            width={64}
            height={64}
            className="size-16 rounded-2xl object-contain"
          />
          <span className="block">
            <span className="block text-xl font-semibold leading-tight sm:text-2xl">
              Veja mais no Instagram
            </span>
            <span className="mt-1 block text-white/80">{SITE.instagramHandle}</span>
          </span>
          <span className="btn btn-sm">
            Seguir
            <span className="ic">
              <ArrowIcon />
            </span>
          </span>
        </a>
      </div>
    </section>
  );
}
