import { env } from '~/env/env'
import { api } from '~/lib/axios'

interface GetProductsRequest {
  productId: string
}

interface GetProductResponse {
  id: string
  title: string
  description: string
  thumbnail: string
  price: string
  images: { id: string; url: string }[]
  options: {
    id: string
    values: { id: string; value: string }[]
  }[]
}

export async function getProduct({
  productId,
}: GetProductsRequest): Promise<GetProductResponse> {
  const response = await api.get(`/store/products/${productId}`, {
    params: {
      fields: '+variants.calculated_price',
      region_id: env.EXPO_PUBLIC_MEDUSA_REGION_ID,
    },
  })

  const product = response.data.product as GetProductResponse

  return {
    ...product,
    price:
      response.data.product.variants[0].calculated_price?.calculated_price || 0,
  }
}
