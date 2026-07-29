import type { Product } from '../../../types/product.type'
import { ProductInfo } from '../../molecules/ProductInfo/ProductInfo'
import { Thumbnail } from '../../atoms/Thumbnail/Thumbnail'
import { Link } from '@tanstack/react-router'

interface Props {
  product: Product
}

export function ProductDetail({ product }: Props) {
  return (
    <article>
      <Link to="/">← Back to list</Link>
      <div>
        <Thumbnail src={product.thumbnail} alt={product.title} width={200} />
        <ProductInfo product={product} />
      </div>
    </article>
  )
}

export default ProductDetail
