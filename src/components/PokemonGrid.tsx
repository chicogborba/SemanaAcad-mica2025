// Importamos os hooks que vamos usar
import { useState, useEffect } from 'react';
// Importamos o tipo Pokemon
import type { Pokemon } from '../services/pokemonApi';
// Importamos a função que nos dá a cor do tipo
import { getTypeColor } from '../utils/typeColors';

// Componente que mostra UM pokémon por vez (como um cartão grande)
export const PokemonGrid = () => {
  // Estado para guardar o pokémon atual
  const [pokemon, setPokemon] = useState<Pokemon | null>(null);
  
  // Estado para saber se está carregando
  const [loading, setLoading] = useState(true);
  
  // Estado para saber qual pokémon estamos vendo (número do ID)
  const [pokemonAtual, setPokemonAtual] = useState(1);

  // Função para buscar um pokémon específico
  const buscarPokemon = async (numeroPokemon: number) => {
    try {
      setLoading(true);
      console.log(`Buscando pokémon ${numeroPokemon}...`);
      
      // Busca o pokémon específico
      const resposta = await fetch(`https://pokeapi.co/api/v2/pokemon/${numeroPokemon}`);
      const pokemonData = await resposta.json();
      
      // Atualiza o estado
      setPokemon(pokemonData);
      setPokemonAtual(numeroPokemon);
      console.log('Pokémon carregado!');
      
    } catch (erro) {
      console.log('Erro ao carregar pokémon:', erro);
    } finally {
      setLoading(false);
    }
  };

  // useEffect roda quando o componente é criado
  useEffect(() => {
    // Carrega o primeiro pokémon (Bulbasaur)
    buscarPokemon(1);
  }, []); // Array vazio significa "roda só uma vez"

    // Se ainda está carregando, mostra mensagem
  if (loading) {
    return (
      <div style={{ 
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        height: '100vh',
        flexDirection: 'column'
      }}>
        <h1>🔍 Pokédex</h1>
        <p>Carregando pokémon...</p>
      </div>
    );
  }

  // Se não tem pokémon ainda, não mostra nada
  if (!pokemon) {
    return <div>Pokémon não encontrado</div>;
  }

  // Pega o tipo principal do pokémon para a cor
  const tipoPrincipal = pokemon.types[0].type.name;
  const corTipo = getTypeColor(tipoPrincipal);

  return (
    <div style={{ 
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      padding: '20px',
      minHeight: '100vh',
      backgroundColor: '#f5f5f5'
    }}>
      {/* Título */}
      <h1 style={{ 
        fontSize: '32px', 
        color: '#333',
        marginBottom: '20px' 
      }}>
        🔍 Pokédex
      </h1>
      
      {/* Botões de navegação */}
      <div style={{ marginBottom: '30px' }}>
        <button
          onClick={() => buscarPokemon(pokemonAtual - 1)}
          disabled={pokemonAtual === 1 || loading}
          style={{
            padding: '12px 24px',
            margin: '0 10px',
            backgroundColor: pokemonAtual === 1 ? '#ccc' : '#007bff',
            color: 'white',
            border: 'none',
            borderRadius: '8px',
            cursor: pokemonAtual === 1 ? 'not-allowed' : 'pointer',
            fontSize: '16px',
          }}
        >
          ← Anterior
        </button>
        
        <span style={{ 
          fontSize: '18px', 
          margin: '0 20px',
          color: '#333',
          fontWeight: 'bold'
        }}>
          #{pokemonAtual} - {pokemon.name}
        </span>
        
        <button
          onClick={() => buscarPokemon(pokemonAtual + 1)}
          disabled={loading}
          style={{
            padding: '12px 24px',
            margin: '0 10px',
            backgroundColor: loading ? '#ccc' : '#007bff',
            color: 'white',
            border: 'none',
            borderRadius: '8px',
            cursor: loading ? 'not-allowed' : 'pointer',
            fontSize: '16px',
          }}
        >
          Próximo →
        </button>
      </div>
      
      {/* Card GRANDE do pokémon */}
      <div style={{
        backgroundColor: 'white',
        borderRadius: '20px',
        padding: '40px',
        border: `5px solid ${corTipo}`,
        boxShadow: '0 8px 32px rgba(0,0,0,0.1)',
        textAlign: 'center',
        maxWidth: '500px',
        width: '100%',
      }}>
        {/* Número do pokémon */}
        <p style={{ 
          fontSize: '18px', 
          color: '#666', 
          margin: '0 0 10px 0',
          fontWeight: 'bold'
        }}>
          #{pokemon.id.toString().padStart(3, '0')}
        </p>
        
        {/* Imagem GRANDE */}
        <img
          src={pokemon.sprites.other['official-artwork'].front_default}
          alt={pokemon.name}
          style={{
            width: '200px',
            height: '200px',
            objectFit: 'contain',
            marginBottom: '20px',
          }}
        />
        
        {/* Nome GRANDE */}
        <h2 style={{ 
          fontSize: '36px',
          textTransform: 'capitalize',
          color: '#333',
          margin: '0 0 20px 0',
        }}>
          {pokemon.name}
        </h2>
        
        {/* Tipos */}
        <div style={{ marginBottom: '30px' }}>
          {pokemon.types.map((type) => (
            <span
              key={type.type.name}
              style={{
                backgroundColor: getTypeColor(type.type.name),
                color: 'white',
                padding: '8px 16px',
                borderRadius: '20px',
                fontSize: '16px',
                margin: '5px',
                display: 'inline-block',
                textTransform: 'capitalize',
                fontWeight: 'bold',
              }}
            >
              {type.type.name}
            </span>
          ))}
        </div>

        {/* Informações físicas */}
        <div style={{ 
          display: 'flex', 
          justifyContent: 'space-around',
          backgroundColor: '#f8f9fa',
          padding: '20px',
          borderRadius: '15px',
          marginBottom: '30px'
        }}>
          <div style={{ textAlign: 'center' }}>
            <p style={{ margin: '0', fontSize: '14px', color: '#666' }}>Altura</p>
            <p style={{ margin: '5px 0 0 0', fontSize: '18px', fontWeight: 'bold', color: '#333' }}>
              {(pokemon.height / 10).toFixed(1)}m
            </p>
          </div>
          <div style={{ textAlign: 'center' }}>
            <p style={{ margin: '0', fontSize: '14px', color: '#666' }}>Peso</p>
            <p style={{ margin: '5px 0 0 0', fontSize: '18px', fontWeight: 'bold', color: '#333' }}>
              {(pokemon.weight / 10).toFixed(1)}kg
            </p>
          </div>
        </div>

        {/* Habilidades */}
        <div style={{ marginBottom: '30px' }}>
          <h3 style={{ fontSize: '18px', color: '#333', marginBottom: '15px' }}>
            🎯 Habilidades
          </h3>
          <div>
            {pokemon.abilities.map((ability) => (
              <span
                key={ability.ability.name}
                style={{
                  backgroundColor: ability.is_hidden ? '#ff6b35' : '#28a745',
                  color: 'white',
                  padding: '6px 12px',
                  borderRadius: '15px',
                  fontSize: '14px',
                  margin: '3px',
                  display: 'inline-block',
                  textTransform: 'capitalize',
                }}
              >
                {ability.ability.name.replace('-', ' ')}
                {ability.is_hidden && ' (oculta)'}
              </span>
            ))}
          </div>
        </div>

        {/* Stats principais */}
        <div>
          <h3 style={{ fontSize: '18px', color: '#333', marginBottom: '15px' }}>
            ⚡ Stats
          </h3>
          <div style={{ textAlign: 'left' }}>
            {pokemon.stats.slice(0, 4).map((stat) => {
              // Nomes mais amigáveis para os stats
              const nomesStat: { [key: string]: string } = {
                'hp': '❤️ HP',
                'attack': '⚔️ Ataque', 
                'defense': '🛡️ Defesa',
                'speed': '💨 Velocidade'
              };
              
              return (
                <div key={stat.stat.name} style={{ 
                  display: 'flex', 
                  alignItems: 'center',
                  marginBottom: '10px',
                  justifyContent: 'space-between'
                }}>
                  <span style={{ fontSize: '16px', minWidth: '120px' }}>
                    {nomesStat[stat.stat.name] || stat.stat.name}
                  </span>
                  <div style={{ 
                    flex: 1, 
                    backgroundColor: '#e0e0e0', 
                    borderRadius: '10px', 
                    height: '10px',
                    margin: '0 10px',
                    overflow: 'hidden'
                  }}>
                    <div style={{
                      backgroundColor: corTipo,
                      height: '100%',
                      width: `${Math.min((stat.base_stat / 150) * 100, 100)}%`,
                      borderRadius: '10px',
                      transition: 'width 0.3s ease'
                    }} />
                  </div>
                  <span style={{ fontSize: '16px', fontWeight: 'bold', minWidth: '30px' }}>
                    {stat.base_stat}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};