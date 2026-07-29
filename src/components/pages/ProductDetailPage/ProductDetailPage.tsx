import { useParams } from '@tanstack/react-router'
import { useProductDetail } from '../../../hooks/useProductDetail'
import { ProductDetail } from '../../organisms/ProductDetail/ProductDetail'

export default function ProductDetailPage() {
  const { productId } = useParams({} as any) as { productId?: string }

  const { product } = useProductDetail(productId)

  if (!product) return null

  return <ProductDetail product={product} />
}
