import { queryOptions } from "@tanstack/react-query";

import { fetchCollectionProducts, fetchProduct, fetchProducts, searchQuery } from "./shopify";

export const bestsellersQuery = () =>
  queryOptions({ queryKey: ["collection", "mais-vendidos"], queryFn: () => fetchCollectionProducts("mais-vendidos"), staleTime: 60_000 });

export const collectionQuery = (handle: string) =>
  queryOptions({ queryKey: ["collection", handle], queryFn: () => fetchCollectionProducts(handle), staleTime: 60_000 });

export const productQuery = (handle: string) =>
  queryOptions({ queryKey: ["product", handle], queryFn: () => fetchProduct(handle), staleTime: 60_000 });

export const searchProductsQuery = (text: string) =>
  queryOptions({ queryKey: ["search", text], queryFn: () => fetchProducts(searchQuery(text)), staleTime: 60_000 });
