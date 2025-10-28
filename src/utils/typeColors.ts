// Cores bonitas para cada tipo de Pokémon
export const coresDosTipos = {
  normal: '#A8A878',   // Cinza
  fire: '#F08030',     // Laranja/Vermelho
  water: '#6890F0',    // Azul
  electric: '#F8D030', // Amarelo
  grass: '#78C850',    // Verde
  ice: '#98D8D8',      // Azul claro
  fighting: '#C03028', // Vermelho escuro
  poison: '#A040A0',   // Roxo
  ground: '#E0C068',   // Marrom
  flying: '#A890F0',   // Azul/Roxo
  psychic: '#F85888',  // Rosa
  bug: '#A8B820',      // Verde musgo
  rock: '#B8A038',     // Marrom escuro
  ghost: '#705898',    // Roxo escuro
  dragon: '#7038F8',   // Roxo/Azul
  dark: '#705848',     // Marrom muito escuro
  steel: '#B8B8D0',    // Cinza metálico
  fairy: '#EE99AC',    // Rosa claro
};

// Função que retorna a cor de um tipo
export const getTypeColor = (tipo: string): string => {
  // Se o tipo existe, usa a cor dele, senão usa uma cor padrão
  return coresDosTipos[tipo as keyof typeof coresDosTipos] || '#68A090';
};