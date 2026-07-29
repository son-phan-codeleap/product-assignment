import { useProducts } from '../../../hooks/useProducts'
import { ProductList } from '../../organisms/ProductList/ProductList'

export function ProductListPage() {
  const { products } = useProducts()
  return <ProductList products={products} />
}

export default ProductListPage