import React, { useState } from 'react';
import { StyleSheet, TouchableOpacity, Text, View, FlatList } from 'react-native';
import { IGame } from '../../interfaces/iGame';
import Game from '../../components/games/Game';
import GameModal from '../../components/modal/GameModal';
import { useRouter } from 'expo-router';

export default function HomeScreen() {
  const [games, setGames] = useState<IGame[]>([]);
  const [modalVisible, setModalVisible] = useState<boolean>(false);
  const [editingGame, setEditingGame] = useState<IGame | null>(null);

  const router = useRouter();

  // Adicionar jogo (modal)
  const onAdd = (title: string, platform: string, year: string) => {
    const newGame: IGame = { id: Date.now(), title, platform, year };
    setGames(prevGames => [...prevGames, newGame]);
    setModalVisible(false);
  };

  // Editar jogo (modal)
  const onEdit = (title: string, platform: string, year: string) => {
    if (!editingGame) return;
    const updatedGames = games.map(game =>
      game.id === editingGame.id ? { ...game, title, platform, year } : game
    );
    setGames(updatedGames);
    setEditingGame(null);
    setModalVisible(false);
  };

  // Deletar jogo (estilo professor)
  const onDelete = (id: number) => {
    const newGames: IGame[] = [];
    for (let i = 0; i < games.length; i++) {
      const game = games[i];
      if (game.id !== id) newGames.push(game);
    }
    setGames(newGames);
  };

  const openAddModal = () => { setEditingGame(null); setModalVisible(true); };
  const openEditModal = (game: IGame) => { setEditingGame(game); setModalVisible(true); };
  const closeModal = () => { setModalVisible(false); setEditingGame(null); };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>🎮 Biblioteca de Jogos Retro</Text>
        <View style={styles.actions}>
          <TouchableOpacity onPress={openAddModal} style={styles.addButton}>
            <Text style={styles.addButtonText}>+ Modal</Text>
          </TouchableOpacity>
          <TouchableOpacity onPress={() => router.push('/add-game')} style={styles.addButton}>
            <Text style={styles.addButtonText}>+ Tela</Text>
          </TouchableOpacity>
        </View>
      </View>

      <FlatList
        data={games}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <Game
            title={item.title}
            platform={item.platform}
            year={item.year}
            onEdit={() => openEditModal(item)}
            onDelete={() => onDelete(item.id)}
          />
        )}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyText}>Nenhum jogo adicionado ainda.</Text>
            <Text style={styles.emptySubText}>
              Toque no botão para adicionar um jogo retro!
            </Text>
          </View>
        }
      />

      <GameModal
        visible={modalVisible}
        onAdd={onAdd}
        onEdit={onEdit}
        onCancel={closeModal}
        isEditing={!!editingGame}
        initialValues={editingGame ? {
          title: editingGame.title,
          platform: editingGame.platform,
          year: editingGame.year
        } : undefined}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f5f5f5' },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: 15, backgroundColor: '#fff', borderBottomWidth: 1, borderBottomColor: '#ddd' },
  headerTitle: { fontSize: 20, fontWeight: 'bold' },
  actions: { flexDirection: 'row', gap: 10 },
  addButton: { backgroundColor: '#2196F3', paddingHorizontal: 10, paddingVertical: 8, borderRadius: 8 },
  addButtonText: { color: 'white', fontSize: 14, fontWeight: 'bold' },
  emptyContainer: { alignItems: 'center', marginTop: 50, padding: 20 },
  emptyText: { fontSize: 18, fontWeight: 'bold', color: '#999', marginBottom: 10, textAlign: 'center' },
  emptySubText: { fontSize: 14, color: '#999', textAlign: 'center' },
});
