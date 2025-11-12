import axios from 'axios'
import { env } from '~/env/env'

export const api = axios.create({
  baseURL: 'http://192.168.10.133:9000',
  headers: {
    'x-publishable-api-key': env.EXPO_PUBLIC_MEDUSA_PUBLISHABLE_KEY,
  },
})
