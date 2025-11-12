import { MaterialIcons } from '@expo/vector-icons'
import { useQuery } from '@tanstack/react-query'
import { router, useLocalSearchParams } from 'expo-router'
import { useState } from 'react'
import {
  ActivityIndicator,
  FlatList,
  Image,
  Text,
  TouchableOpacity,
  View,
} from 'react-native'
import { getProduct } from '~/http/get-product'

export default function Details() {
  const [selectedURLImage, setSelectedURLImage] = useState<string | null>(null)
  const { id } = useLocalSearchParams<{ id: string }>()

  const { data, isLoading } = useQuery({
    queryKey: ['product', id],
    queryFn: () => getProduct({ productId: id }),
    staleTime: 1000 * 60 * 5,
    retry: false,
    refetchOnReconnect: false,
  })

  if (isLoading) {
    return <ActivityIndicator className="flex-1 items-center justify-center" />
  }

  return (
    <View className="flex-1">
      <View className="bg-[#f7f7fa] pt-[52px]">
        <TouchableOpacity onPress={() => router.back()} className="ml-6">
          <MaterialIcons name="arrow-back" size={32} />
        </TouchableOpacity>
        <Image
          source={{ uri: selectedURLImage || data?.thumbnail }}
          className="h-[250px] w-full"
        />

        <FlatList
          data={data?.images}
          keyExtractor={item => item.id}
          renderItem={({ item }) => (
            <TouchableOpacity onPress={() => setSelectedURLImage(item.url)}>
              <Image
                source={{ uri: item.url }}
                className="m-2 h-[100px] w-[100px]"
                resizeMode="cover"
              />
            </TouchableOpacity>
          )}
          horizontal
          contentContainerClassName="gap-3 p-4"
          showsHorizontalScrollIndicator={false}
        />
      </View>

      <View className="gap-3 p-6">
        <Text className="font-semibold text-2xl">{data?.title}</Text>
        <Text className="text-xl">
          {new Intl.NumberFormat('pt-BRL', {
            currency: 'BRL',
            style: 'currency',
          }).format(Number(data?.price ?? 0))}
        </Text>
        <Text>Opções disponíveis:</Text>
        <FlatList
          data={data?.options[0].values}
          keyExtractor={item => item.id}
          renderItem={({ item }) => (
            <TouchableOpacity className="rounded-md bg-zinc-800 p-3">
              <Text className="text-white">{item.value}</Text>
            </TouchableOpacity>
          )}
          horizontal
          contentContainerClassName="gap-3"
        />
        <Text className="mt-4 text-justify text-sm leading-5">
          {data?.description}
        </Text>
      </View>
    </View>
  )
}
