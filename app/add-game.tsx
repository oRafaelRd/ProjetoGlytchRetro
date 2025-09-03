import { useState } from "react";
import { View, Text, TextInput, Button, StyleSheet } from "react-native";
import { useRouter } from "expo-router";
import { IGame } from "../interfaces/iGame";

export default function AddGameScreen() {
  const router = useRouter();
  const [title, setTitle] = useState("");
  const [platform, setPlatform] = useState("");
  const [year, setYear] = useState("");
  const [games, setGames] = useState<IGame[]>([]); // ou pegar do context

  const handleAdd = () => {
    const newGame: IGame = { id: Date.now(), title, platform, year };
    setGames([...games, newGame]);
    router.back();
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Adicionar Jogo Retro</Text>
      <TextInput style={styles.input} placeholder="Título" value={title} onChangeText={setTitle} />
      <TextInput style={styles.input} placeholder="Plataforma" value={platform} onChangeText={setPlatform} />
      <TextInput style={styles.input} placeholder="Ano" value={year} onChangeText={setYear} keyboardType="numeric" />
      <Button title="Adicionar" onPress={handleAdd} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: "#fff" },
  title: { fontSize: 20, fontWeight: "bold", marginBottom: 20 },
  input: { borderWidth: 1, borderColor: "#ddd", padding: 10, marginBottom: 15, borderRadius: 5 },
});
