// components/modal/GameModal.tsx
import React, { useState, useEffect } from 'react';
import { View, Text, TextInput, Modal, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import * as Location from 'expo-location';

interface GameModalProps {
  visible: boolean;
  onAdd: (title: string, platform: string, year: string, location?: {latitude: number, longitude: number}) => void;
  onEdit: (title: string, platform: string, year: string, location?: {latitude: number, longitude: number}) => void;
  onCancel: () => void;
  isEditing: boolean;
  initialValues?: {
    title: string;
    platform: string;
    year: string;
    location?: {
      latitude: number;
      longitude: number;
    };
  };
}

const GameModal: React.FC<GameModalProps> = ({
  visible,
  onAdd,
  onEdit,
  onCancel,
  isEditing,
  initialValues,
}) => {
  const [title, setTitle] = useState(initialValues?.title || '');
  const [platform, setPlatform] = useState(initialValues?.platform || '');
  const [year, setYear] = useState(initialValues?.year || '');
  const [location, setLocation] = useState(initialValues?.location || null);
  const [isGettingLocation, setIsGettingLocation] = useState(false);

  useEffect(() => {
    if (initialValues) {
      setTitle(initialValues.title);
      setPlatform(initialValues.platform);
      setYear(initialValues.year);
      setLocation(initialValues.location || null);
    } else {
      setTitle('');
      setPlatform('');
      setYear('');
      setLocation(null);
    }
  }, [initialValues]);

  const getCurrentLocation = async () => {
    setIsGettingLocation(true);
    try {
      let { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== 'granted') {
        Alert.alert('Permissão negada', 'Não foi possível acessar a localização');
        return;
      }

      let currentLocation = await Location.getCurrentPositionAsync({});
      setLocation({
        latitude: currentLocation.coords.latitude,
        longitude: currentLocation.coords.longitude
      });
    } catch (error) {
      Alert.alert('Erro', 'Não foi possível obter a localização');
      console.error(error);
    } finally {
      setIsGettingLocation(false);
    }
  };

  const clearLocation = () => {
    setLocation(null);
  };

  const handleSave = () => {
    if (!title || !platform || !year) {
      Alert.alert('Erro', 'Preencha todos os campos obrigatórios');
      return;
    }

    if (isEditing) {
      onEdit(title, platform, year, location || undefined);
    } else {
      onAdd(title, platform, year, location || undefined);
    }
  };

  return (
    <Modal
      animationType="slide"
      transparent={true}
      visible={visible}
      onRequestClose={onCancel}
    >
      <View style={styles.centeredView}>
        <View style={styles.modalView}>
          <Text style={styles.modalTitle}>
            {isEditing ? 'Editar Jogo' : 'Adicionar Jogo'}
          </Text>

          <TextInput
            style={styles.input}
            placeholder="Título *"
            value={title}
            onChangeText={setTitle}
          />
          
          <TextInput
            style={styles.input}
            placeholder="Plataforma *"
            value={platform}
            onChangeText={setPlatform}
          />
          
          <TextInput
            style={styles.input}
            placeholder="Ano *"
            value={year}
            onChangeText={setYear}
            keyboardType="numeric"
          />

          <View style={styles.locationSection}>
            <Text style={styles.sectionTitle}>Localização (Opcional)</Text>
            
            {location ? (
              <View style={styles.locationInfo}>
                <Text style={styles.locationText}>
                  Lat: {location.latitude.toFixed(4)}, Long: {location.longitude.toFixed(4)}
                </Text>
                <TouchableOpacity onPress={clearLocation} style={styles.clearButton}>
                  <Text style={styles.clearButtonText}>Remover</Text>
                </TouchableOpacity>
              </View>
            ) : (
              <TouchableOpacity 
                onPress={getCurrentLocation} 
                style={styles.locationButton}
                disabled={isGettingLocation}
              >
                <Text style={styles.locationButtonText}>
                  {isGettingLocation ? 'Obtendo localização...' : 'Usar localização atual'}
                </Text>
              </TouchableOpacity>
            )}
          </View>

          <View style={styles.buttonContainer}>
            <TouchableOpacity onPress={onCancel} style={[styles.button, styles.cancelButton]}>
              <Text style={styles.buttonText}>Cancelar</Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={handleSave} style={[styles.button, styles.saveButton]}>
              <Text style={styles.buttonText}>{isEditing ? 'Salvar' : 'Adicionar'}</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  centeredView: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
  },
  modalView: {
    backgroundColor: 'white',
    borderRadius: 10,
    padding: 20,
    alignItems: 'center',
    width: '90%',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 5,
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 15,
  },
  input: {
    height: 40,
    borderColor: '#ddd',
    borderWidth: 1,
    borderRadius: 5,
    paddingHorizontal: 10,
    marginBottom: 15,
    width: '100%',
  },
  locationSection: {
    marginBottom: 15,
    width: '100%',
  },
  sectionTitle: {
    fontWeight: 'bold',
    marginBottom: 8,
  },
  locationButton: {
    backgroundColor: '#2196F3',
    padding: 10,
    borderRadius: 5,
    alignItems: 'center',
  },
  locationButtonText: {
    color: 'white',
    fontWeight: 'bold',
  },
  locationInfo: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#f0f0f0',
    padding: 10,
    borderRadius: 5,
  },
  locationText: {
    flex: 1,
  },
  clearButton: {
    marginLeft: 10,
    padding: 5,
  },
  clearButtonText: {
    color: '#FF0000',
  },
  buttonContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
  },
  button: {
    borderRadius: 5,
    padding: 10,
    elevation: 2,
    minWidth: 100,
    alignItems: 'center',
  },
  cancelButton: {
    backgroundColor: '#ccc',
  },
  saveButton: {
    backgroundColor: '#2196F3',
  },
  buttonText: {
    color: 'white',
    fontWeight: 'bold',
    textAlign: 'center',
  },
});

export default GameModal;