// Tipo que define como é um pokémon
export interface Pokemon {
  id: number; // Número do pokémon (ex: 1, 25, 150)
  name: string; // Nome do pokémon (ex: "pikachu")
  height: number; // Altura em decímetros (ex: 7 = 0.7m)
  weight: number; // Peso em hectogramas (ex: 69 = 6.9kg)
  sprites: {
    front_default: string; // Imagem pixelizada (pequena)
    other: {
      'official-artwork': {
        front_default: string; // Imagem de artwork oficial (bonita!)
      };
      dream_world: {
        front_default: string; // Imagem estilo desenho
      };
    };
  };
  types: Array<{
    type: {
      name: string; // Tipo do pokémon (ex: "fire", "water")
    };
  }>;
  abilities: Array<{
    ability: {
      name: string; // Nome da habilidade (ex: "overgrow")
    };
    is_hidden: boolean; // Se é habilidade oculta
  }>;
  stats: Array<{
    base_stat: number; // Valor do stat (ex: 45, 60, 80)
    stat: {
      name: string; // Nome do stat (ex: "hp", "attack")
    };
  }>;
}

// Tipo para a lista de pokémons básica
export interface PokemonListItem {
  name: string;
  url: string;
}

// Tipo para a resposta da API com a lista
export interface PokemonListResponse {
  results: PokemonListItem[];
}

// URL base da API dos pokémons
const API_URL = 'https://pokeapi.co/api/v2';

// Funções para buscar dados da API
export const pokemonApi = {
  // Busca pokémons de uma página específica (10 por vez)
  async getPokemonsPagina(pagina: number = 1): Promise<Pokemon[]> {
    // Calcula quais pokémons buscar (página 1 = pokémons 1-10, página 2 = 11-20, etc)
    const inicio = (pagina - 1) * 10 + 1;
    const pokemons: Pokemon[] = [];
    
    // Busca 10 pokémons sequenciais
    for (let i = inicio; i < inicio + 10; i++) {
      try {
        const resposta = await fetch(`${API_URL}/pokemon/${i}`);
        const pokemon = await resposta.json();
        pokemons.push(pokemon);
      } catch (erro) {
        console.log(`Erro ao buscar pokémon ${i}`);
      }
    }
    
    return pokemons;
  }
};