import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { FAQ, waLink } from "@/lib/catalog";

import { WhatsAppIcon } from "./Icons";

export function Faq() {
  return (
    <section id="duvidas" aria-labelledby="h-faq" className="sec">
      <div className="wrap grid items-start gap-10 lg:grid-cols-[4fr_7fr] lg:gap-20">
        <div className="flex min-w-0 flex-wrap items-end justify-between gap-x-8 gap-y-6 lg:block">
          <div className="min-w-0">
            <h2 id="h-faq" className="h-lg">
              Dúvidas rápidas
            </h2>
            <p className="lead mt-4 max-w-[30ch]">Não achou o que procura? Chame no WhatsApp.</p>
          </div>
          <a
            href={waLink("Olá! Tenho uma dúvida.")}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-wa lg:mt-7"
          >
            <WhatsAppIcon />
            Chamar no WhatsApp
          </a>
        </div>
        <Accordion type="single" collapsible defaultValue="item-0" className="min-w-0">
          {FAQ.map((item, i) => (
            <AccordionItem
              key={item.q}
              value={`item-${i}`}
              className="panel reveal mb-3 rounded-2xl px-5 shadow-[var(--shadow-card)] sm:px-6"
            >
              <AccordionTrigger className="gap-4 py-5 text-base font-semibold hover:no-underline sm:text-lg">
                {item.q}
              </AccordionTrigger>
              <AccordionContent className="max-w-[60ch] pb-5 text-base text-muted-foreground">
                {item.a}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}
