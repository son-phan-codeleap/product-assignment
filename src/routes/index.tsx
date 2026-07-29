import { createFileRoute } from '@tanstack/react-router'
import { ProductListPage } from '../components/pages/ProductListPage/ProductListPage'
import { queryClient } from '../lib/queryClient'
import { productsQueryOptions } from '../hooks/useProducts'
import { Spinner } from '../components/atoms/Spinner/Spinner'
import { ErrorMessage } from '../components/atoms/ErrorMessage/ErrorMessage'

export const Route = createFileRoute('/')({
  component: ProductListPage,
  loader: () => {
    return queryClient.ensureQueryData(productsQueryOptions())
  },
  pendingComponent: () => <Spinner />,
  errorComponent: ({ error }) => <ErrorMessage message={error.message} />,
})