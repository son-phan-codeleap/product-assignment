import { Link } from '@tanstack/react-router'
import type { Product } from '../../../types/product.type'
import { Price } from '../../atoms/Price/Price'
import { Thumbnail } from '../../atoms/Thumbnail/Thumbnail'

interface Props {
  product: Product
}

export function ProductListItem({ product }: Props) {
  return (
    <li>
      <Link to="/products/$productId" params={{ productId: String(product.id) }}>
        <div>
          <Thumbnail src={product.thumbnail} alt={product.title} width={80} />
          <div>
            <div>{product.title}</div>
            <div>
              <Price value={product.price} />
            </div>
          </div>
        </div>
      </Link>
    </li>
  )
}

export default ProductListItem
