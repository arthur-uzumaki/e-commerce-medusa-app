import { useQuery } from '@tanstack/react-query'
import { router } from 'expo-router'
import { View } from 'react-native'
import { Products } from '~/components/products'
import { getProducts } from '~/http/get-products'

export default function Index() {
  const { data, isLoading } = useQuery({
    queryKey: ['products'],
    queryFn: getProducts,
    staleTime: 1000 * 60 * 5,
    retry: false,
    refetchOnReconnect: false,
  })

  function handleDetailsProduct(productId: string) {
    router.navigate(`/details/${productId}`)
    return
  }

  return (
    <View className="flex-1 p-8">
      {data?.products && (
        <Products
          data={data}
          isLoading={isLoading}
          onProductPress={handleDetailsProduct}
        />
      )}
    </View>
  )
}
