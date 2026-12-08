import { DELIVERY_ZONES } from "@/lib/catalog";

const STEPS = ["Escolha o produto", "Pague no checkout seguro", "Receba em casa"];

export function Delivery() {
  return (
    <section aria-labelledby="h-ent" className="sec border-y border-line bg-white">
      <div className="wrap grid items-center gap-10 lg:grid-cols-[6fr_5fr] lg:gap-20">
        <div className="min-w-0">
          <h2 id="h-ent" className="h-lg">
            Entrega no Rio e região
          </h2>
          <p className="lead mt-5 max-w-[46ch]">
            Informe o CEP no carrinho e veja o valor do frete antes de pagar. Quanto mais perto,
            mais barato.
          </p>
          <ul className="reveal mt-8 grid list-none gap-3 p-0">
            {DELIVERY_ZONES.map((z) => (
              <li
                key={z.range}
                className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 rounded-2xl border border-line bg-background px-5 py-4 shadow-[inset_0_1px_0_#fff] sm:px-6 sm:py-5"
              >
                <b className="text-[1.625rem] font-semibold leading-none tracking-tight">
                  {z.range}
                </b>
                <span className="text-[15px] text-muted-foreground">
                  {z.note} <b className="font-semibold text-foreground">{z.price}</b>
                </span>
              </li>
            ))}
          </ul>
          <ol className="mt-7 flex list-none flex-wrap gap-x-6 gap-y-2 p-0 font-medium">
            {STEPS.map((s) => (
              <li key={s} className="flex items-center gap-2.5">
                <span className="size-2 flex-none rounded-full bg-red" />
                {s}
              </li>
            ))}
          </ol>
        </div>
        <div
          role="img"
          aria-label="Faixas de entrega: até 10 km e até 50 km a partir de Comendador Soares"
          className="reveal mx-auto w-full max-w-[480px] rounded-[28px] border border-white/10 bg-navy p-6 text-white shadow-[var(--shadow-lift),inset_0_1px_0_oklch(1_0_0/0.14)] sm:p-10"
        >
          <div className="relative mx-auto aspect-square w-full">
            <i className="absolute inset-0 rounded-full border border-white/15 bg-navy-2" />
            <i className="absolute inset-[23%] rounded-full border border-white/25 bg-red" />
            <i className="absolute inset-[44%] rounded-full bg-white" />
            <span className="absolute left-1/2 top-[8%] -translate-x-1/2 whitespace-nowrap text-sm font-semibold sm:text-lg">
              até 50 km
            </span>
            <span className="absolute left-1/2 top-[29%] -translate-x-1/2 whitespace-nowrap text-sm font-semibold sm:text-lg">
              até 10 km
            </span>
          </div>
          <p className="mt-4 text-center text-sm text-white/80">a partir de Comendador Soares</p>
        </div>
      </div>
    </section>
  );
}
