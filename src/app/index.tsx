import { Link } from "expo-router";
import { useEffect, useState } from "react";
import { Image, ScrollView, StyleSheet, Text, View } from "react-native";

interface Pokemon {
  name: string;
  url: string;
  image: string;
  back_image: string;
  types: PokemonType[];
}

interface PokemonType {
  type: {
    name: string;
    url: string;
  };
}

const colorByType = {
  grass: "#A8D5BA", // soft green
  fire: "#F8B195", // soft orange
  water: "#A0C4FF", // soft blue
  bug: "#CDE77F", // light lime
  electric: "#FFE066", // soft yellow
  psychic: "#F6A6C1", // light pink
  ice: "#BDE0FE", // icy blue
  dragon: "#B8C0FF", // soft indigo
  dark: "#B0A8B9", // muted purple-gray
  fairy: "#FADADD", // pastel pink
  normal: "#E0E0E0", // light gray
  fighting: "#F5B7B1", // soft red
  poison: "#D5B6E8", // light purple
  ground: "#E6CCB2", // sandy
  rock: "#D3C0A8", // beige
  ghost: "#CDB4DB", // lavender
  steel: "#D8E2DC", // pale gray
  flying: "#CDE7FF", // sky blue
};

export default function Index() {
  const [pokemons, setPokemons] = useState<Pokemon[]>([]);
  useEffect(() => {
    // fetch pokemons
    if (pokemons?.length === 0) fetchPokemons();
  }, []);

  async function fetchPokemons() {
    try {
      const response = await fetch(
        "https://pokeapi.co/api/v2/pokemon/?limit=20",
      );
      const data = await response.json();

      const detailedPokemons = await Promise.all(
        data.results.map(async (pokemon: any) => {
          const res = await fetch(pokemon.url);
          const details = await res.json();

          return {
            name: pokemon.name,
            url: pokemon.url,
            image: details.sprites.front_default,
            back_image: details.sprites.back_default,
            types: details.types,
          };
        }),
      );
      setPokemons(detailedPokemons);
    } catch (error) {
      console.log(error);
    }
  }

  return (
    <ScrollView
      contentContainerStyle={{
        gap: 16,
        padding: 16,
      }}
    >
      {pokemons.map((pokemon) => (
        <Link
          key={pokemon.url}
          href={{ pathname: "/details", params: { name: pokemon.name } }}
          style={{
            //@ts-ignore
            backgroundColor: colorByType[pokemon.types?.[0]?.type?.name] + 75,
            padding: 20,
            borderRadius: 20,
          }}
        >
          <View>
            <Text style={styles.name}>{pokemon.name}</Text>
            <Text style={styles.type}>
              {pokemon.types?.[0]?.type?.name ?? "Unknown"}
            </Text>
            <View
              style={{
                flexDirection: "row",
                justifyContent: "center",
                alignItems: "center",
              }}
            >
              <Image
                source={{ uri: pokemon.image }}
                style={{ width: 150, height: 150 }}
              ></Image>
              <Image
                source={{ uri: pokemon.back_image }}
                style={{ width: 150, height: 150 }}
              ></Image>
            </View>
          </View>
        </Link>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 10,
  },

  name: {
    fontSize: 24,
    fontWeight: "bold",
    textAlign: "center",
  },

  type: {
    fontSize: 20,
    color: "gray",
    textAlign: "center",
  },
});
