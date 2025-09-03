import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { ConsoleProps } from '../../interfaces/iConsole';

export default function Console({ name, manufacturer, releaseYear, generation }: ConsoleProps) {
  return (
    <View style={styles.box}> 
      <Text style={styles.title}>{name}</Text>
      <Text style={styles.subTitle}>Fabricante: {manufacturer}</Text>
      <Text style={styles.subTitle}>Ano de Lançamento: {releaseYear}</Text>
      <Text style={styles.subTitle}>Geração: {generation}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  box: {
    backgroundColor: 'white',
    padding: 20,
    margin: 10,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#ddd',
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 5,
    color: '#FF5722'
  },
  subTitle: {
    fontSize: 14,
    color: '#666',
    marginBottom: 3,
  },
});