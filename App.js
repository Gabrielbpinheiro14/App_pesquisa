import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, Alert, Image, StyleSheet } from 'react-native';

const App = () => {
  const [pokemonName, setPokemonName] = useState('');
  const [pokemonData, setPokemonData] = useState(null);

  const fetchPokemonData = async () => {
    try {
      const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${pokemonName.toLowerCase()}`);
      if (!response.ok) {
        throw new Error('Pokémon não encontrado!');
      }
      const data = await response.json();
      setPokemonData(data);
    } catch (error) {
      setPokemonData(null);
      Alert.alert('Erro', error.message);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Busca Pokemon</Text>
      <TextInput
        style={styles.input}
        placeholder="Nome do Pokémon"
        value={pokemonName}
        onChangeText={text => setPokemonName(text)}
      />
      <TouchableOpacity style={styles.button} onPress={fetchPokemonData}>
        <Text style={styles.buttonText}>CAPTURAR POKEMON</Text>
      </TouchableOpacity>

      {pokemonData && (
        <View style={styles.pokemonContainer}>
          <Text style={styles.name}>{pokemonData.name}</Text>
          <Text>Peso: {pokemonData.weight}</Text>
          <Text>Altura: {pokemonData.height}</Text>
          <Text>Experiência: {pokemonData.base_experience}</Text>
          <Image source={{ uri: pokemonData.sprites.other['official-artwork'].front_default }} style={styles.image} />
          <Text>Status:</Text>
          <Text>HP: {pokemonData.stats[0].base_stat}</Text>
          <Text>Ataque: {pokemonData.stats[1].base_stat}</Text>
          <Text>Defesa: {pokemonData.stats[2].base_stat}</Text>
          <Text>Ataque Especial: {pokemonData.stats[3].base_stat}</Text>
          <Text>Defesa Especial: {pokemonData.stats[4].base_stat}</Text>
          <Text>Velocidade: {pokemonData.stats[5].base_stat}</Text>
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 16,
  },
  header: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 16,
  },
  input: {
    width: '100%',
    height: 40,
    borderWidth: 1,
    borderColor: 'gray',
    marginBottom: 16,
    paddingHorizontal: 8,
  },
  button: {
    width: '100%',
    backgroundColor: 'blue',
    alignItems: 'center',
    paddingVertical: 12,
    marginBottom: 16,
  },
  buttonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
  },
  pokemonContainer: {
    alignItems: 'center',
  },
  name: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  image: {
    width: 200,
    height: 200,
    marginBottom: 8,
  },
});

export default App;