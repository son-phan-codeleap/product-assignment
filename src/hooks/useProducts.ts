import { queryOptions, useSuspenseQuery } from '@tanstack/react-query'
import { productApi } from '../api/product.api'
import type { ProductListResponse, Product } from '../types/product.type'

export const productsQueryOptions = () =>
  queryOptions<ProductListResponse, Error>({
    queryKey: ['products'],
    queryFn: productApi.getAll,
  })

export function useProducts() {
  const { data } = useSuspenseQuery(productsQueryOptions())
  const products: Product[] = data?.products ?? []

  return { products }
}

export default useProducts