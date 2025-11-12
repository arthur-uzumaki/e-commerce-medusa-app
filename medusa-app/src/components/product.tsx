import {
  Image,
  Text,
  TouchableOpacity,
  type TouchableOpacityProps,
} from 'react-native'

export interface ProductProps {
  id: string
  thumbnail: string
  title: string
  price: number
}

interface Props extends TouchableOpacityProps {
  product: ProductProps
}

export function Product({ product, ...rest }: Props) {
  return (
    <TouchableOpacity
      className="w-1/2 gap-2 rounded-lg bg-[#f7f7fa] px-2"
      {...rest}
    >
      <Image className="h-[150px] w-full" source={{ uri: product.thumbnail }} />
      <Text className="font-medium text-base" numberOfLines={2}>
        {product.title}
      </Text>

      <Text className="text-sm">
        {new Intl.NumberFormat('pt-br', {
          style: 'currency',
          currency: 'BRL',
        }).format(product.price)}
      </Text>
    </TouchableOpacity>
  )
}
