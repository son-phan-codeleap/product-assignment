import type { Product } from '../../../types/product.type'
import { Price } from '../../atoms/Price/Price'

interface Props {
  product: Product
}

export function ProductInfo({ product }: Props) {
  return (
    <div>
      <h1>{product.title}</h1>
      <p>{product.description}</p>
      <p>Category: {product.category}</p>
      <div>
        <Price value={product.price} />
      </div>
    </div>
  )
}

export default ProductInfo
