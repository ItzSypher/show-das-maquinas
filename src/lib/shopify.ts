// Storefront API (token publico de leitura do catalogo, pode ficar no codigo).
const API_VERSION = "2026-10";
const DOMAIN = "show-das-maquinas-uhnjjaiy.myshopify.com";
const URL_API = `https://${DOMAIN}/api/${API_VERSION}/graphql.json`;
const TOKEN = "0e2a372a2ccd88453c8e6a23d26f6fa5";

export interface StoreProduct {
  id: string;
  handle: string;
  title: string;
  description: string;
  images: { url: string; alt: string }[];
  /** Preco no Pix, em reais. */
  price: number;
  variantId: string;
  available: boolean;
}

interface GqlResponse<T> {
  data?: T;
  errors?: { message: string }[];
}

export async function storefront<T>(query: string, variables: Record<string, unknown> = {}): Promise<T> {
  const res = await fetch(URL_API, {
    method: "POST",
    headers: { "Content-Type": "application/json", "X-Shopify-Storefront-Access-Token": TOKEN },
    body: JSON.stringify({ query, variables }),
  });
  if (!res.ok) throw new Error(`Catalogo indisponivel (${res.status})`);
  const json = (await res.json()) as GqlResponse<T>;
  if (json.errors?.length || !json.data) throw new Error(json.errors?.map((e) => e.message).join(", ") ?? "Erro");
  return json.data;
}

const PRODUCT_FIELDS = `
  id handle title description
  images(first: 8) { edges { node { url altText } } }
  variants(first: 1) { edges { node { id availableForSale price { amount } } } }
`;

interface RawProduct {
  id: string;
  handle: string;
  title: string;
  description: string;
  images: { edges: { node: { url: string; altText: string | null } }[] };
  variants: { edges: { node: { id: string; availableForSale: boolean; price: { amount: string } } }[] };
}

function toProduct(p: RawProduct): StoreProduct | null {
  const v = p.variants.edges[0]?.node;
  if (!v) return null;
  return {
    id: p.id,
    handle: p.handle,
    title: p.title,
    description: p.description,
    images: p.images.edges.map((e) => ({ url: e.node.url, alt: e.node.altText ?? p.title })),
    price: Number(v.price.amount),
    variantId: v.id,
    available: v.availableForSale,
  };
}

const isProduct = (p: StoreProduct | null): p is StoreProduct => p !== null;

export async function fetchProducts(query: string, first = 24): Promise<StoreProduct[]> {
  const data = await storefront<{ products: { edges: { node: RawProduct }[] } }>(
    `query P($first: Int!, $query: String) { products(first: $first, query: $query) { edges { node { ${PRODUCT_FIELDS} } } } }`,
    { first, query },
  );
  return data.products.edges.map((e) => toProduct(e.node)).filter(isProduct);
}

/** Produtos de uma colecao: usa a colecao da loja se existir, senao a etiqueta cat-<handle>. */
export async function fetchCollectionProducts(handle: string): Promise<StoreProduct[]> {
  const data = await storefront<{ collection: { products: { edges: { node: RawProduct }[] } } | null }>(
    `query C($handle: String!) { collection(handle: $handle) { products(first: 48) { edges { node { ${PRODUCT_FIELDS} } } } } }`,
    { handle },
  );
  const fromCollection = data.collection?.products.edges.map((e) => toProduct(e.node)).filter(isProduct) ?? [];
  if (fromCollection.length > 0) return fromCollection;
  const tag = handle === "mais-vendidos" ? "mais-vendidos" : `cat-${handle}`;
  return fetchProducts(`tag:${tag}`, 48);
}

export async function fetchProduct(handle: string): Promise<StoreProduct | null> {
  const data = await storefront<{ product: RawProduct | null }>(
    `query One($handle: String!) { product(handle: $handle) { ${PRODUCT_FIELDS} } }`,
    { handle },
  );
  return data.product ? toProduct(data.product) : null;
}

export const searchQuery = (text: string): string =>
  text
    .trim()
    .split(/\s+/)
    .filter(Boolean)
    .map((w) => `title:*${w.replace(/["\\:()]/g, "")}*`)
    .join(" AND ");

// Carrinho
interface CartLines {
  lines: { edges: { node: { id: string; merchandise: { id: string } } }[] };
}
interface UserError {
  message: string;
}

function withChannel(url: string): string {
  try {
    const u = new URL(url);
    u.searchParams.set("channel", "online_store");
    return u.toString();
  } catch {
    return url;
  }
}

const notFound = (errs: UserError[]) =>
  errs.some((e) => /cart not found|does not exist/i.test(e.message));

export async function cartCreate(variantId: string, quantity: number) {
  const d = await storefront<{ cartCreate: { cart: (CartLines & { id: string; checkoutUrl: string }) | null; userErrors: UserError[] } }>(
    `mutation($input: CartInput!) { cartCreate(input: $input) { cart { id checkoutUrl lines(first: 100) { edges { node { id merchandise { ... on ProductVariant { id } } } } } } userErrors { message } } }`,
    { input: { lines: [{ quantity, merchandiseId: variantId }] } },
  );
  const cart = d.cartCreate.cart;
  const lineId = cart?.lines.edges[0]?.node.id;
  if (!cart || !lineId) return null;
  return { cartId: cart.id, checkoutUrl: withChannel(cart.checkoutUrl), lineId };
}

export async function cartAdd(cartId: string, variantId: string, quantity: number) {
  const d = await storefront<{ cartLinesAdd: { cart: CartLines | null; userErrors: UserError[] } }>(
    `mutation($cartId: ID!, $lines: [CartLineInput!]!) { cartLinesAdd(cartId: $cartId, lines: $lines) { cart { lines(first: 100) { edges { node { id merchandise { ... on ProductVariant { id } } } } } } userErrors { message } } }`,
    { cartId, lines: [{ quantity, merchandiseId: variantId }] },
  );
  const errs = d.cartLinesAdd.userErrors;
  if (notFound(errs)) return { ok: false, gone: true } as const;
  const line = d.cartLinesAdd.cart?.lines.edges.find((l) => l.node.merchandise.id === variantId);
  return errs.length || !line ? ({ ok: false, gone: false } as const) : ({ ok: true, lineId: line.node.id } as const);
}

export async function cartUpdate(cartId: string, lineId: string, quantity: number) {
  const d = await storefront<{ cartLinesUpdate: { userErrors: UserError[] } }>(
    `mutation($cartId: ID!, $lines: [CartLineUpdateInput!]!) { cartLinesUpdate(cartId: $cartId, lines: $lines) { cart { id } userErrors { message } } }`,
    { cartId, lines: [{ id: lineId, quantity }] },
  );
  const errs = d.cartLinesUpdate.userErrors;
  return { ok: errs.length === 0, gone: notFound(errs) };
}

export async function cartRemove(cartId: string, lineId: string) {
  const d = await storefront<{ cartLinesRemove: { userErrors: UserError[] } }>(
    `mutation($cartId: ID!, $lineIds: [ID!]!) { cartLinesRemove(cartId: $cartId, lineIds: $lineIds) { cart { id } userErrors { message } } }`,
    { cartId, lineIds: [lineId] },
  );
  const errs = d.cartLinesRemove.userErrors;
  return { ok: errs.length === 0, gone: notFound(errs) };
}

export async function cartExists(cartId: string): Promise<boolean> {
  const d = await storefront<{ cart: { totalQuantity: number } | null }>(
    `query($id: ID!) { cart(id: $id) { totalQuantity } }`,
    { id: cartId },
  );
  return !!d.cart && d.cart.totalQuantity > 0;
}
