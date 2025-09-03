import React from 'react';
import { StyleSheet, TouchableOpacity, Text, View, FlatList } from 'react-native';
import { useState } from 'react';
import { IConsole } from '../../interfaces/iConsole';
import Console from '../../components/consoles/Console';
import ConsoleModal from '../../components/modal/ConsoleModal';

export default function ConsolesScreen() {
    const [consoles, setConsoles] = useState<IConsole[]>([]);
    const [modalVisible, setModalVisible] = useState<boolean>(false);

    const onAdd = (name: string, manufacturer: string, releaseYear: string, generation: string) => {
        const newConsole: IConsole = {
            id: Math.random() * 1000,
            name: name,
            manufacturer: manufacturer,
            releaseYear: releaseYear,
            generation: generation
        };

        const updatedConsoles = [...consoles, newConsole];
        setConsoles(updatedConsoles);
        setModalVisible(false);
    };

    const openModal = () => {
        setModalVisible(true);
    };

    const closeModal = () => {
        setModalVisible(false);
    };

    return (
        <View style={styles.container}>
            <View style={styles.header}>
                <Text style={styles.headerTitle}>🎮 Meus Consoles Retro</Text>
                <TouchableOpacity onPress={openModal} style={styles.addButton}>
                    <Text style={styles.addButtonText}>+</Text>
                </TouchableOpacity>
            </View>

            <FlatList
                data={consoles}
                keyExtractor={(item) => item.id.toString()}
                renderItem={({ item }) => (
                    <Console 
                        name={item.name} 
                        manufacturer={item.manufacturer} 
                        releaseYear={item.releaseYear} 
                        generation={item.generation}
                    />
                )}
                ListEmptyComponent={
                    <View style={styles.emptyContainer}>
                        <Text style={styles.emptyText}>Nenhum console adicionado ainda.</Text>
                        <Text style={styles.emptySubText}>
                            Toque no botão + para adicionar um console retro!
                        </Text>
                    </View>
                }
            />

            <ConsoleModal
                visible={modalVisible}
                onCancel={closeModal}
                onAdd={onAdd}
            />
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#f5f5f5',
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: 15,
        backgroundColor: '#fff',
        borderBottomWidth: 1,
        borderBottomColor: '#ddd',
    },
    headerTitle: {
        fontSize: 20,
        fontWeight: 'bold',
    },
    addButton: {
        backgroundColor: '#FF5722',
        width: 40,
        height: 40,
        borderRadius: 20,
        justifyContent: 'center',
        alignItems: 'center',
    },
    addButtonText: {
        color: 'white',
        fontSize: 20,
        fontWeight: 'bold',
    },
    emptyContainer: {
        alignItems: 'center',
        marginTop: 50,
        padding: 20,
    },
    emptyText: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#999',
        marginBottom: 10,
        textAlign: 'center',
    },
    emptySubText: {
        fontSize: 14,
        color: '#999',
        textAlign: 'center',
    },
});