import { FlatList, Text, View } from 'react-native'
import { Product, type ProductProps } from './product'
import { Skeleton } from './skeleton'

interface ProductsProps {
  products: ProductProps[]
}

interface Props {
  data: ProductsProps
  isLoading?: boolean
  onProductPress?: (productId: string) => void
}

export function Products({ data, isLoading, onProductPress }: Props) {
  return (
    <>
      {isLoading ? (
        <View className="flex-1 p-8">
          <Text className="mb-4 font-bold text-2xl">Produtos</Text>
          <FlatList
            data={Array.from({ length: 6 })}
            keyExtractor={(_, index) => String(index)}
            renderItem={() => <SkeletonProduct />}
            numColumns={2}
            contentContainerClassName="gap-3 pt-[20px]"
            columnWrapperClassName="gap-3"
          />
        </View>
      ) : (
        <FlatList
          data={data.products}
          keyExtractor={item => item.id}
          renderItem={({ item }) => (
            <Product product={item} onPress={() => onProductPress?.(item.id)} />
          )}
          numColumns={2}
          contentContainerClassName="gap-3 pt-[52px]"
          columnWrapperClassName="gap-3"
          ListHeaderComponent={() => (
            <Text className="font-bold text-2xl">Produtos</Text>
          )}
        />
      )}
    </>
  )
}

function SkeletonProduct() {
  return (
    <View className="w-1/2 gap-2 rounded-lg bg-[#f7f7fa] px-2">
      <Skeleton className="h-[150px] w-full rounded-md" />
      <Skeleton className="h-4 w-3/4 rounded-md" />
      <Skeleton className="h-3 w-1/2 rounded-md" />
    </View>
  )
}
