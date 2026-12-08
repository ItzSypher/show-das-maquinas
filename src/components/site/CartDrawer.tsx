import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { formatBRL } from "@/lib/catalog";
import { useCart } from "@/stores/cart";

import { ArrowIcon, CartIcon } from "./Icons";

export function CartButton() {
  const items = useCart((s) => s.items);
  const setOpen = useCart((s) => s.setOpen);
  const count = items.reduce((n, i) => n + i.quantity, 0);
  return (
    <button
      type="button"
      onClick={() => setOpen(true)}
      aria-label={`Carrinho, ${count} ${count === 1 ? "item" : "itens"}`}
      className="relative grid size-12 flex-none place-items-center rounded-[14px] border border-white/20 bg-navy-2 text-white transition-colors hover:bg-red max-sm:ml-0 sm:ml-0"
    >
      <CartIcon className="size-6" />
      {count > 0 && (
        <span className="absolute -right-1.5 -top-1.5 grid min-w-5 place-items-center rounded-full bg-red px-1 text-xs font-semibold leading-5 text-white">
          {count}
        </span>
      )}
    </button>
  );
}

export function CartDrawer() {
  const { items, open, setOpen, isLoading, checkoutUrl, updateQuantity, removeItem } = useCart();
  const subtotal = items.reduce((n, i) => n + i.product.price * i.quantity, 0);

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetContent className="flex h-full w-full flex-col bg-background sm:max-w-md">
        <SheetHeader>
          <SheetTitle className="text-xl">Seu carrinho</SheetTitle>
          <SheetDescription>
            {items.length === 0 ? "Seu carrinho está vazio." : "Confira os itens antes de finalizar."}
          </SheetDescription>
        </SheetHeader>
        <ul className="min-h-0 flex-1 list-none space-y-4 overflow-y-auto px-4 py-2">
          {items.map((i) => {
            const img = i.product.images[0];
            return (
              <li key={i.product.variantId} className="grid grid-cols-[64px_minmax(0,1fr)] gap-3">
                <div className="size-16 overflow-hidden rounded-xl bg-secondary">
                  {img && <img src={img.url} alt="" className="size-full object-cover" />}
                </div>
                <div className="min-w-0">
                  <p className="font-semibold leading-snug">{i.product.title}</p>
                  <p className="text-sm text-muted-foreground">{formatBRL(i.product.price)} no Pix</p>
                  <div className="mt-2 flex items-center gap-2">
                    <div className="inline-flex items-center rounded-xl border border-line">
                      <button
                        type="button"
                        aria-label="Diminuir"
                        disabled={isLoading}
                        onClick={() => updateQuantity(i.product.variantId, i.quantity - 1)}
                        className="grid size-9 place-items-center text-lg"
                      >
                        −
                      </button>
                      <span className="w-7 text-center text-sm font-semibold">{i.quantity}</span>
                      <button
                        type="button"
                        aria-label="Aumentar"
                        disabled={isLoading}
                        onClick={() => updateQuantity(i.product.variantId, i.quantity + 1)}
                        className="grid size-9 place-items-center text-lg"
                      >
                        +
                      </button>
                    </div>
                    <button
                      type="button"
                      disabled={isLoading}
                      onClick={() => removeItem(i.product.variantId)}
                      className="ml-auto text-sm text-muted-foreground underline hover:text-red"
                    >
                      Remover
                    </button>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
        {items.length > 0 && (
          <div className="space-y-4 border-t border-line p-4">
            <div className="flex items-center justify-between">
              <span className="font-semibold">Subtotal</span>
              <span className="text-xl font-semibold">{formatBRL(subtotal)}</span>
            </div>
            <p className="text-sm text-muted-foreground">Frete calculado no checkout pelo CEP.</p>
            <button
              type="button"
              disabled={isLoading || !checkoutUrl}
              onClick={() => {
                if (checkoutUrl) {
                  window.open(checkoutUrl, "_blank");
                  setOpen(false);
                }
              }}
              className="btn w-full justify-between disabled:opacity-60"
            >
              Finalizar compra
              <span className="ic">
                <ArrowIcon />
              </span>
            </button>
          </div>
        )}
      </SheetContent>
    </Sheet>
  );
}
