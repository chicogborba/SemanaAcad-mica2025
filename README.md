# 🎮 Pokédex React + TypeScript

Uma Pokédex simples e bonita criada com **Vite**, **React** e **TypeScript** para demonstrar conceitos fundamentais do React em um workshop.

## ✨ Funcionalidades

- 📱 Interface simples e focada
- 🎴 **Um pokémon por vez** - como um cartão de coleção grande
- 🎨 Design bonito com borda colorida baseada no tipo  
- 🖼️ **Imagens grandes de artwork oficial** - muito mais impactantes
- 📊 **Dados completos**: altura, peso, habilidades e stats
- ⚡ Navegação simples com botões Anterior/Próximo
- 🏷️ TypeScript com comentários explicativos

## 🛠️ Tecnologias Utilizadas

- **Vite** - Build tool moderna e rápida
- **React** - Biblioteca para interfaces de usuário
- **TypeScript** - JavaScript com tipagem estática
- **PokéAPI** - API REST gratuita para dados de Pokémon
- **CSS-in-JS** - Estilos inline para simplicidade

## 🚀 Como Executar o Projeto

### Pré-requisitos

- Node.js 16+ instalado
- npm ou yarn

### Passo a Passo Completo

#### 1. Criar o projeto com Vite

```bash
# Criar novo projeto com template React + TypeScript
npx create-vite@latest minha-pokedex --template react-ts

# Navegar para o diretório
cd minha-pokedex

# Instalar as dependências
npm install
```

#### 2. Estrutura de Pastas

Após a criação, sua estrutura ficará assim:

```
minha-pokedex/
├── src/
│   ├── components/          # Componentes React
│   │   ├── PokemonCard.tsx  # Card individual do Pokémon
│   │   └── PokemonGrid.tsx  # Grid com lista de Pokémons
│   ├── services/            # Serviços de API
│   │   └── pokemonApi.ts    # Integração com PokéAPI
│   ├── utils/               # Utilitários
│   │   └── typeColors.ts    # Cores dos tipos de Pokémon
│   ├── App.tsx              # Componente principal
│   ├── App.css              # Estilos do App
│   ├── index.css            # Estilos globais
│   └── main.tsx             # Ponto de entrada
├── package.json
├── tsconfig.json
├── vite.config.ts
└── README.md
```

#### 3. Executar o Projeto

```bash
# Iniciar servidor de desenvolvimento
npm run dev

# Abrir http://localhost:5173 no navegador
```

#### 4. Build para Produção

```bash
# Gerar build otimizado
npm run build

# Preview do build
npm run preview
```

## 📋 Conceitos Básicos do React Demonstrados

### 1. **Componentes Funcionais** (o básico!)
```tsx
// Um componente é uma função que retorna JSX
export const PokemonCard = ({ pokemon }) => {
  return <div>Conteúdo aqui</div>
}
```

### 2. **Props** (passar dados entre componentes)
```tsx
// Como receber dados no componente
interface PokemonCardProps {
  pokemon: Pokemon; // Tipo do dado que esperamos
}
```

### 3. **Hooks Essenciais**
- `useState` - Para guardar dados que podem mudar
- `useEffect` - Para fazer coisas quando o componente aparece na tela

### 4. **Estado (useState)**
```tsx
// Criar uma "caixinha" para guardar dados
const [pokemons, setPokemons] = useState([]);
// pokemons = valor atual
// setPokemons = função para mudar o valor
```

### 5. **Efeitos (useEffect)**
```tsx
// Roda código quando o componente carrega
useEffect(() => {
  buscarPokemons(); // Chama função para buscar dados
}, []); // [] = roda só uma vez
```

### 6. **Renderização Condicional**
```tsx
// Mostra coisas diferentes baseado em condições
{loading ? <p>Carregando...</p> : <div>Conteúdo</div>}
```

### 7. **Listas (.map)**
```tsx
// Para cada pokémon, cria um card
{pokemons.map((pokemon) => (
  <PokemonCard key={pokemon.id} pokemon={pokemon} />
))}
```

### 8. **Eventos de Clique**
```tsx
// Função que roda quando clica no botão
<button onClick={() => buscarPagina(2)}>
  Próxima Página
</button>
```

### 9. **Manipulação de Arrays**
```tsx
// Pegar só os primeiros 4 stats
pokemon.stats.slice(0, 4).map((stat) => ...)

// Filtrar habilidades ocultas
ability.is_hidden ? 'cor1' : 'cor2'
```

### 10. **Cálculos Simples**
```tsx
// Converter unidades da API
{(pokemon.height / 10).toFixed(1)}m  // 7 → 0.7m
{(pokemon.weight / 10).toFixed(1)}kg // 69 → 6.9kg
```

### 11. **Estilos Inline**
```tsx
// CSS dentro do JavaScript como objeto
const estilo = {
  backgroundColor: 'blue',
  padding: '10px'
};
```

## 🎨 Personalização

### Cores dos Tipos

As cores são definidas em `src/utils/typeColors.ts`:

```tsx
export const coresDosTipos = {
  fire: '#F08030',    // Laranja para fogo
  water: '#6890F0',   // Azul para água
  grass: '#78C850',   // Verde para grama
  // ... mais cores
};
```

### Navegação Entre Pokémons

Agora mostramos um pokémon por vez, como um cartão de coleção:

```tsx
// Busca pokémon por ID direto
const buscarPokemon = async (numeroPokemon) => {
  const resposta = await fetch(`https://pokeapi.co/api/v2/pokemon/${numeroPokemon}`);
  // ...
};
```

### Como Navegar

- **Botão "Anterior"** - pokémon anterior (desabilitado no #1)
- **Botão "Próximo"** - próximo pokémon
- **Indicador** - mostra "#25 - pikachu" por exemplo

### Estrutura do Projeto SUPER Simples

```
src/
├── components/
│   ├── PokemonCard.tsx    # Card individual (não usado mais)
│   └── PokemonGrid.tsx    # Visualizador de um pokémon por vez
├── services/
│   └── pokemonApi.ts      # Tipos e interfaces (opcional)
├── utils/
│   └── typeColors.ts      # Cores dos tipos
└── App.tsx               # Componente principal
```

## 📚 Próximos Passos Simples

Depois de entender o básico, você pode tentar:

- 🔍 **Campo de busca** - Input para buscar por nome
- ❤️ **Botão de favorito** - Guardar pokémons preferidos  
- 🎨 **Hover effects** - Animações quando passa o mouse
- 📱 **Responsivo** - Funcionar bem no celular
- 🔢 **Ir para página específica** - Input para digitar número da página

## 🐛 Resolução de Problemas

### Erro de CORS
Se encontrar problemas de CORS, a PokéAPI geralmente permite requisições de localhost.

### Pokémons não carregam
Verifique se está conectado à internet e se a PokéAPI está funcionando.

### Erro de TypeScript
Certifique-se de que as interfaces estão corretamente definidas em `pokemonApi.ts`.

### Carregamento Rápido
Agora é muito mais rápido:
- **Uma única request** por pokémon (super eficiente!)
- **Carregamento instantâneo** entre pokémons
- **Imagens grandes** mas que carregam rapidinho

## 🌐 Links Interessantes da Apresentação

- [**Eaglercraft**](https://eaglercraft.com/mc/1.8.8) - Minecraft rodando no navegador (incrível!)
- [**Messenger Retro**](https://messenger.abeto.co/) - Jogo em 3D

- [**PokéAPI**](https://pokeapi.co/#google_vignette) - A API que usamos neste projeto!
- [**Primeiro Site da Web**](http://info.cern.ch/hypertext/WWW/TheProject.html) - O primeiro website da história (1991)

- [**Web Design Museum**](https://www.webdesignmuseum.org/web-design-history?utm_source=chatgpt.com#google_vignette)

## 📖 Recursos de Aprendizado

- [Documentação do React](https://react.dev/)
- [Documentação do Vite](https://vitejs.dev/)
- [PokéAPI Documentation](https://pokeapi.co/)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)

---

**Feito com ❤️ para aprender React + TypeScript**

> 💡 **Dica**: Use este projeto como base para seus próprios projetos React!
