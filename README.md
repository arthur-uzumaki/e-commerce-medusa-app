<p align="center">
  <img src="../.github/images/home.jpeg" alt="Home Screen" width="200"/>
  <img src="../.github/images/details.jpeg" alt="Details Screen" width="200"/>
</p>

<h1 align="center">Medusa App</h1>

<p align="center">
  Um aplicativo mobile de e-commerce construído com React Native e Expo, integrando com a plataforma Medusa.
</p>

<p align="center">
  <a href="#-funcionalidades">Funcionalidades</a> •
  <a href="#-pré-requisitos">Pré-requisitos</a> •
  <a href="#-instalação">Instalação</a> •
  <a href="#-uso">Uso</a> •
  <a href="#-estrutura-do-projeto">Estrutura</a> •
  <a href="#-tecnologias">Tecnologias</a>
</p>

## 🎯 Funcionalidades

- ✅ Listagem de produtos com lazy loading
- ✅ Detalhes do produto com múltiplas imagens
- ✅ Seleção de variantes (tamanhos, cores, etc.)
- ✅ Integração com Medusa Store API
- ✅ Cache inteligente com React Query
- ✅ Interface responsiva com NativeWind
- ✅ Skeleton loaders para melhor UX

## 📋 Pré-requisitos

- Node.js 18+
- npm ou yarn
- Expo CLI: `npm install -g expo-cli`
- Medusa Store rodando em `http://localhost:9000`

## 🚀 Instalação

1. **Clone o repositório**
   ```bash
   git clone <seu-repositorio>
   cd medusa-app
   ```

2. **Instale as dependências**
   ```bash
   npm install
   ```

3. **Configure as variáveis de ambiente**
   
   Crie um arquivo `.env` na raiz do projeto:
   ```env
   EXPO_PUBLIC_MEDUSA_PUBLISHABLE_KEY=your_publishable_key
   EXPO_PUBLIC_MEDUSA_REGION_ID=your_region_id
   ```

   > Obtenha essas chaves no admin do Medusa em `Settings > Publishable API Keys`

4. **Inicie o servidor de desenvolvimento**
   ```bash
   npm start
   ```

   Escaneie o QR code com o app Expo Go para testar no seu dispositivo.

## 📱 Uso

### Na tela Home
- Visualize a lista de produtos disponíveis
- Produtos carregam com skeleton loaders durante o fetch
- Toque em um produto para ver os detalhes

### Na tela de Detalhes
- Veja múltiplas imagens do produto
- Visualize opções disponíveis (tamanho, cor, etc.)
- Consulte o preço e descrição do produto

## 📁 Estrutura do Projeto

```
medusa-app/
├── src/
│   ├── app/              # Rotas e layouts (Expo Router)
│   │   ├── _layout.tsx   # Layout raiz
│   │   ├── index.tsx     # Tela inicial
│   │   └── details/
│   │       └── [id].tsx  # Detalhes do produto
│   ├── components/       # Componentes reutilizáveis
│   │   ├── product.tsx
│   │   ├── products.tsx
│   │   └── skeleton.tsx
│   ├── http/             # Requisições HTTP
│   │   ├── get-product.ts
│   │   └── get-products.ts
│   ├── lib/              # Utilitários
│   │   ├── axios.ts      # Configuração HTTP
│   │   └── query-client.ts # React Query setup
│   ├── env/              # Variáveis de ambiente
│   │   └── env.ts
│   └── styles/
│       └── global.css    # Estilos globais
├── assets/               # Imagens e ícones
├── .env                  # Variáveis de ambiente
├── app.json              # Configuração Expo
├── metro.config.js       # Configuração Metro
├── tailwind.config.js    # Tailwind CSS
└── tsconfig.json         # TypeScript
```

## 🛠️ Tecnologias

| Tecnologia | Versão | Propósito |
|---|---|---|
| React Native | 0.76+ | Framework mobile |
| Expo | Latest | Plataforma de desenvolvimento |
| Expo Router | Latest | Navegação |
| React Query | v5 | Gerenciamento de estado assíncrono |
| TypeScript | Latest | Tipagem estática |
| Tailwind CSS / NativeWind | Latest | Estilos |
| Axios | Latest | Cliente HTTP |
| Zod | Latest | Validação de schemas |

## 🔌 API Integration

O app se integra com a **Medusa Store** através dos seguintes endpoints:

### Listar Produtos
```typescript
GET /store/products?fields=+variants.calculated_price&region_id=<REGION_ID>
```

### Detalhes do Produto
```typescript
GET /store/products/<PRODUCT_ID>?fields=+variants.calculated_price&region_id=<REGION_ID>
```

Veja [src/http/get-products.ts](src/http/get-products.ts) e [src/http/get-product.ts](src/http/get-product.ts) para mais detalhes.

## 📦 Scripts

```bash
# Desenvolvimento
npm start

# Build para iOS
eas build --platform ios

# Build para Android
eas build --platform android

# Lint
npx biome check src

# Format
npx biome format --write src
```

## 🎨 Estilização

Este projeto usa **NativeWind** (Tailwind CSS para React Native):

```tsx
<View className="flex-1 p-8 bg-white">
  <Text className="text-2xl font-bold mb-4">Hello</Text>
</View>
```

## 🔐 Segurança

- Chaves de API armazenadas em `.env` (não commitadas)
- Validação de schemas com Zod
- Requests HTTPS para Medusa Store

## 🐛 Troubleshooting

**Erro: "Cannot find Medusa Store"**
- Verifique se a Medusa Store está rodando em `http://localhost:9000`
- Ajuste a URL em [src/lib/axios.ts](src/lib/axios.ts)

**Erro: "Invalid publishable key"**
- Regenere a chave no admin do Medusa
- Atualize o arquivo `.env`

**Problemas com imagens**
- Verifique a conectividade de rede
- Limpe o cache: `expo prebuild --clean`

## 📚 Recursos

- [Documentação Medusa](https://docs.medusajs.com)
- [Documentação Expo](https://docs.expo.dev)
- [Documentação React Native](https://reactnative.dev)
- [NativeWind](https://www.nativewind.dev)
- [React Query](https://tanstack.com/query/latest)

## 📄 Licença

MIT © 2024

## 👨‍💻 Autor

Desenvolvido como parte do estudo de React Native com Medusa.

---

<p align="center">
  Feito com ❤️ usando React Native + Medusa
</p>