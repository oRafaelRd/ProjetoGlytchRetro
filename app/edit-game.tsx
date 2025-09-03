import { useState } from "react";
import { View, Text, TextInput, Button, StyleSheet } from "react-native";
import { useRouter, useLocalSearchParams } from "expo-router";
import { IGame } from "../interfaces/iGame";

export default function EditGameScreen() {
  const { id } = useLocalSearchParams();
  const router = useRouter();
  const [games, setGames] = useState<IGame[]>([]); // ou pegar do context

  const gameToEdit = games.find(g => g.id === Number(id));

  const [title, setTitle] = useState(gameToEdit?.title || "");
  const [platform, setPlatform] = useState(gameToEdit?.platform || "");
  const [year, setYear] = useState(gameToEdit?.year || "");

  const handleEdit = () => {
    const updatedGames = games.map(g => g.id === Number(id) ? { ...g, title, platform, year } : g);
    setGames(updatedGames);
    router.back();
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Editar Jogo Retro</Text>
      <TextInput style={styles.input} value={title} onChangeText={setTitle} />
      <TextInput style={styles.input} value={platform} onChangeText={setPlatform} />
      <TextInput style={styles.input} value={year} onChangeText={setYear} keyboardType="numeric" />
      <Button title="Salvar Alterações" onPress={handleEdit} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: "#fff" },
  title: { fontSize: 20, fontWeight: "bold", marginBottom: 20 },
  input: { borderWidth: 1, borderColor: "#ddd", padding: 10, marginBottom: 15, borderRadius: 5 },
});
