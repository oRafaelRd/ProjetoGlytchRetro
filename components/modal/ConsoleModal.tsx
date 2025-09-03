import React from 'react';
import { Text, View, StyleSheet, Modal, TextInput, Button, Alert } from 'react-native';
import { useState } from 'react';
import { ConsoleModalProps } from '../../interfaces/iConsole';

export default function ConsoleModal({ visible, onAdd, onCancel }: ConsoleModalProps) {
  const [name, setName] = useState('');
  const [manufacturer, setManufacturer] = useState('');
  const [releaseYear, setReleaseYear] = useState('');
  const [generation, setGeneration] = useState('');

  const handleAdd = () => {
    if (!name.trim() || !manufacturer.trim() || !releaseYear.trim() || !generation.trim()) {
      Alert.alert('Erro', 'Por favor, preencha todos os campos.');
      return;
    }

    if (isNaN(Number(releaseYear)) || releaseYear.length !== 4) {
      Alert.alert('Erro', 'Por favor, insira um ano válido com 4 dígitos.');
      return;
    }

    onAdd(name, manufacturer, releaseYear, generation);
    setName('');
    setManufacturer('');
    setReleaseYear('');
    setGeneration('');
  };

  const handleCancel = () => {
    setName('');
    setManufacturer('');
    setReleaseYear('');
    setGeneration('');
    onCancel();
  };

  return (
    <Modal visible={visible} animationType="slide" transparent={true}>
      <View style={styles.modalContainer}>
        <View style={styles.modalContent}>
          <Text style={styles.modalTitle}>Adicionar Console Retro</Text>
          
          <Text style={styles.label}>Nome do Console:</Text>
          <TextInput
            style={styles.input}
            value={name}
            onChangeText={setName}
            placeholder="Ex: Nintendo Entertainment System"
          />
          
          <Text style={styles.label}>Fabricante:</Text>
          <TextInput
            style={styles.input}
            value={manufacturer}
            onChangeText={setManufacturer}
            placeholder="Ex: Nintendo"
          />
          
          <Text style={styles.label}>Ano de Lançamento:</Text>
          <TextInput
            style={styles.input}
            value={releaseYear}
            onChangeText={setReleaseYear}
            placeholder="Ex: 1983"
            keyboardType="numeric"
            maxLength={4}
          />
          
          <Text style={styles.label}>Geração:</Text>
          <TextInput
            style={styles.input}
            value={generation}
            onChangeText={setGeneration}
            placeholder="Ex: 3ª Geração"
          />
          
          <View style={styles.buttonContainer}>
            <Button title="Cancelar" onPress={handleCancel} color="#999" />
            <Button title="Adicionar" onPress={handleAdd} />
          </View>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  modalContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
  },
  modalContent: {
    backgroundColor: 'white',
    padding: 20,
    borderRadius: 10,
    width: '80%',
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 15,
    textAlign: 'center',
  },
  label: {
    fontSize: 14,
    fontWeight: 'bold',
    marginBottom: 5,
  },
  input: {
    borderWidth: 1,
    borderColor: '#ddd',
    padding: 10,
    marginBottom: 15,
    borderRadius: 5,
  },
  buttonContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 10,
  },
});