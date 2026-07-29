import { createFileRoute } from '@tanstack/react-router'
import ProductDetailPage from '../components/pages/ProductDetailPage/ProductDetailPage'
import { queryClient } from '../lib/queryClient'
import { productsQueryOptions } from '../hooks/useProducts'
import { Spinner } from '../components/atoms/Spinner/Spinner'
import { ErrorMessage } from '../components/atoms/ErrorMessage/ErrorMessage'

export const Route = createFileRoute('/products/$productId')({
  component: ProductDetailPage,
  loader: () => {
      return queryClient.ensureQueryData(productsQueryOptions())
    },
  pendingComponent: () => <Spinner />,
  errorComponent: ({ error }) => <ErrorMessage message={error.message} />,
})