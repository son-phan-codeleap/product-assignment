import { queryOptions, useSuspenseQuery } from '@tanstack/react-query'
import { productApi } from '../api/product.api'

export const productDetailQueryOptions = (productId?: string | number) => queryOptions({
  queryKey: ['product', productId],
  queryFn: () => productApi.getById(productId as string | number),
  enabled: productId !== undefined && productId !== null && productId !== '',
})

export function useProductDetail(productId?: string | number | undefined) {
  const { data } = useSuspenseQuery(productDetailQueryOptions(productId))

  return { product: data ?? null }
}

export default useProductDetail

