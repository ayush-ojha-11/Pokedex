import { useLocalSearchParams } from "expo-router";
import React, { useEffect, useState } from "react";
import {
  ActivityIndicator,
  Image,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";

type Stat = {
  base_stat: number;
  stat: { name: string };
};

type Pokemon = {
  id: number;
  name: string;
  height: number;
  weight: number;
  types: { type: { name: string } }[];
  stats: Stat[];
  sprites: {
    other: {
      "official-artwork": {
        front_default: string;
      };
    };
  };
};

const typeColors: Record<string, string> = {
  grass: "#78C850",
  fire: "#F08030",
  water: "#6890F0",
  electric: "#F8D030",
  poison: "#A040A0",
  bug: "#A8B820",
  normal: "#A8A878",
  ground: "#E0C068",
  fairy: "#EE99AC",
  fighting: "#C03028",
  psychic: "#F85888",
  rock: "#B8A038",
  ghost: "#705898",
  ice: "#98D8D8",
  dragon: "#7038F8",
  dark: "#705848",
  steel: "#B8B8D0",
  flying: "#A890F0",
};

const details = () => {
  const { name } = useLocalSearchParams<{ name: string }>();
  const [pokemon, setPokemon] = useState<Pokemon | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!name) return;

    fetch(`https://pokeapi.co/api/v2/pokemon/${name}`)
      .then((res) => res.json())
      .then(setPokemon)
      .finally(() => setLoading(false));
  }, [name]);

  if (loading) return <ActivityIndicator size="large" />;
  if (!pokemon) return <Text>Not found</Text>;

  const mainType = pokemon.types[0].type.name;
  const bgColor = typeColors[mainType] || "#999";

  return (
    <ScrollView style={[styles.container, { backgroundColor: bgColor }]}>
      <View style={styles.header}>
        <Text style={styles.name}>{pokemon.name.toUpperCase()}</Text>
        <Text style={styles.id}>#{pokemon.id}</Text>
      </View>

      <Image
        source={{
          uri: pokemon.sprites.other["official-artwork"].front_default,
        }}
        style={styles.image}
        resizeMode="contain"
      />

      <View style={styles.card}>
        {/* Types */}
        <View style={styles.typesContainer}>
          {pokemon.types.map((t) => (
            <View
              key={t.type.name}
              style={[
                styles.typeBadge,
                { backgroundColor: typeColors[t.type.name] },
              ]}
            >
              <Text style={styles.typeText}>{t.type.name}</Text>
            </View>
          ))}
        </View>

        {/* Height & Weight */}
        <View style={styles.row}>
          <Text style={styles.infoText}>
            Height: {(pokemon.height / 10).toFixed(1)} m
          </Text>
          <Text style={styles.infoText}>
            Weight: {(pokemon.weight / 10).toFixed(1)} kg
          </Text>
        </View>

        {/* Stats */}
        <View style={{ marginTop: 20 }}>
          {pokemon.stats.map((stat) => (
            <View key={stat.stat.name} style={styles.statRow}>
              <Text style={styles.statName}>{stat.stat.name}</Text>
              <View style={styles.statBarBackground}>
                <View
                  style={[
                    styles.statBarFill,
                    {
                      width: `${(stat.base_stat / 150) * 100}%`,
                    },
                  ]}
                />
              </View>
              <Text style={styles.statValue}>{stat.base_stat}</Text>
            </View>
          ))}
        </View>
      </View>
    </ScrollView>
  );
};

export default details;

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    padding: 20,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  name: {
    fontSize: 28,
    fontWeight: "bold",
    color: "white",
  },
  id: {
    fontSize: 18,
    color: "white",
  },

  image: {
    width: "100%",
    height: 220,
  },

  card: {
    backgroundColor: "white",
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30,
    padding: 20,
    margin: 15,
  },
  typesContainer: {
    flexDirection: "row",
    justifyContent: "center",
    gap: 10,
  },
  typeBadge: {
    paddingHorizontal: 16,
    paddingVertical: 6,
    borderRadius: 20,
  },
  typeText: {
    color: "white",
    fontWeight: "bold",
    textTransform: "capitalize",
  },
  row: {
    flexDirection: "row",
    justifyContent: "space-around",
    marginTop: 20,
  },
  infoText: {
    fontSize: 16,
    fontWeight: "500",
  },
  statRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 10,
  },
  statName: {
    width: 90,
    textTransform: "capitalize",
  },
  statBarBackground: {
    flex: 1,
    height: 8,
    backgroundColor: "#eee",
    borderRadius: 10,
    marginHorizontal: 10,
  },
  statBarFill: {
    height: 8,
    backgroundColor: "#4CAF50",
    borderRadius: 10,
  },
  statValue: {
    width: 40,
    textAlign: "right",
  },
});
