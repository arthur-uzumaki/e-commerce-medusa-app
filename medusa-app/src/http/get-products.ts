import type { ProductProps } from '~/components/product'
import { env } from '~/env/env'
import { api } from '~/lib/axios'

interface GetProductsResponse {
  products: ProductProps[]
}

export async function getProducts(): Promise<GetProductsResponse> {
  const response = await api.get<GetProductsResponse>('/store/products', {
    params: {
      fields: '+variants.calculated_price',
      region_id: env.EXPO_PUBLIC_MEDUSA_REGION_ID,
    },
  })

  const products = response.data.products.map(product => {
    const variant = product.variants?.[0]
    const price = Number(variant?.calculated_price?.calculated_amount ?? 0)

    return {
      id: product.id,
      thumbnail: product.thumbnail,
      title: product.title,
      price,
    }
  })

  return { products }
}
