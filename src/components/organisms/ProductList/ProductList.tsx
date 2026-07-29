import type { Product } from '../../../types/product.type'
import { ProductListItem } from '../../molecules/ProductListItem/ProductListItem'

interface Props {
  products: Product[]
}

export function ProductList({ products }: Props) {
  return (
    <section>
      <h1>Product List</h1>
      <ul>
        {products.map((p) => (
          <ProductListItem key={p.id} product={p} />
        ))}
      </ul>
    </section>
  )
}

export default ProductList
