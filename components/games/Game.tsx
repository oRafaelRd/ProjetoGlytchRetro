// components/games/Game.tsx
import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Alert, Linking } from 'react-native';
import { IGame } from '../../interfaces/iGame';

interface GameProps extends IGame {
  onEdit: () => void;
  onDelete: () => void;
}

const Game: React.FC<GameProps> = ({ title, platform, year, location, onEdit, onDelete }) => {
  const openInMaps = () => {
    if (location) {
      const url = `https://www.google.com/maps/search/?api=1&query=${location.latitude},${location.longitude}`;
      Linking.openURL(url).catch(err => {
        Alert.alert('Erro', 'Não foi possível abrir o mapa');
        console.error(err);
      });
    }
  };

  return (
    <View style={styles.gameContainer}>
      <View style={styles.gameInfo}>
        <Text style={styles.gameTitle}>{title}</Text>
        <Text style={styles.gameDetails}>{platform} • {year}</Text>
        
        {location && (
          <TouchableOpacity onPress={openInMaps}>
            <Text style={styles.locationText}>
              📍 Localização salva (toque para ver no mapa)
            </Text>
          </TouchableOpacity>
        )}
      </View>
      
      <View style={styles.gameActions}>
        <TouchableOpacity onPress={onEdit} style={styles.actionButton}>
          <Text style={styles.editText}>Editar</Text>
        </TouchableOpacity>
        
        <TouchableOpacity onPress={onDelete} style={styles.actionButton}>
          <Text style={styles.deleteText}>Excluir</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  gameContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#fff',
    padding: 15,
    marginVertical: 8,
    marginHorizontal: 16,
    borderRadius: 8,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  gameInfo: {
    flex: 1,
  },
  gameTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 5,
  },
  gameDetails: {
    fontSize: 14,
    color: '#666',
  },
  locationText: {
    color: '#2196F3',
    fontSize: 12,
    marginTop: 5,
  },
  gameActions: {
    flexDirection: 'row',
  },
  actionButton: {
    padding: 8,
    marginLeft: 10,
  },
  editText: {
    color: '#2196F3',
    fontWeight: 'bold',
  },
  deleteText: {
    color: '#FF0000',
    fontWeight: 'bold',
  },
});

export default Game;