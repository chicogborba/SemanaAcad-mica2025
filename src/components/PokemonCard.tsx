// Importamos o tipo Pokemon que define como é um pokémon
import type { Pokemon } from '../services/pokemonApi';
// Importamos a função que nos dá a cor baseada no tipo
import { getTypeColor } from '../utils/typeColors';

// Definimos que props nosso componente vai receber
interface PokemonCardProps {
  pokemon: Pokemon; // Recebe um objeto pokémon
}

// Componente que mostra um card de pokémon
export const PokemonCard = ({ pokemon }: PokemonCardProps) => {
  // Pegamos o primeiro tipo do pokémon (ex: fire, water, grass)
  const pokemonType = pokemon.types[0].type.name;
  
  // Pegamos a cor que corresponde ao tipo
  const borderColor = getTypeColor(pokemonType);

  // Estilos do card (caixa do pokémon)
  const cardStyle = {
    border: `3px solid ${borderColor}`, // Borda colorida baseada no tipo
    borderRadius: '12px', // Cantos arredondados
    padding: '16px', // Espaço interno
    backgroundColor: 'white', // Fundo branco
    textAlign: 'center' as const, // Texto centralizado
    width: '220px', // Largura um pouco maior para a imagem
    margin: '10px', // Espaço entre os cards
    boxShadow: '0 2px 8px rgba(0,0,0,0.1)', // Sombra sutil
  };

  return (
    <div style={cardStyle}>
      <img
        src={pokemon.sprites.other['official-artwork'].front_default}
        alt={pokemon.name}
        style={{
          width: '120px',
          height: '120px',
          objectFit: 'contain', // Mantém proporção
        }}
      />
      
      {/* Nome do pokémon */}
      <h3 style={{ 
        textTransform: 'capitalize', // Primeira letra maiúscula
        color: '#333',
        margin: '10px 0',
      }}>
        {pokemon.name}
      </h3>
      
      {/* Número do pokémon */}
      <p style={{ color: '#666', fontSize: '14px' }}>
        #{pokemon.id}
      </p>
      
      {/* Tipos do pokémon */}
      <div>
        {pokemon.types.map((type) => (
          <span
            key={type.type.name}
            style={{
              backgroundColor: getTypeColor(type.type.name),
              color: 'white',
              padding: '4px 8px',
              borderRadius: '12px',
              fontSize: '12px',
              margin: '2px',
              display: 'inline-block',
              textTransform: 'capitalize' as const,
            }}
          >
            {type.type.name}
          </span>
        ))}
      </div>
    </div>
  );
};