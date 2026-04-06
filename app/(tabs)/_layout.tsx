import React, { useState } from 'react';
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
} from 'react-native';

type Item = {
  id: string;
  title: string;
};

export default function App() {
  const [tela, setTela] = useState<'home' | 'detalhe'>('home');

  const data: Item[] = [
    { id: '1', title: 'Item 1' },
    { id: '2', title: 'Item 2' },
    { id: '3', title: 'Item 3' },
    { id: '4', title: 'Item 4' },
    { id: '5', title: 'Item 5' },
  ];

  // 🔁 Controle de telas com IF
  if (tela === 'detalhe') {
    return (
      <SafeAreaView style={styles.container}>
        <Text style={styles.header}>Tela de Detalhe</Text>

        <TouchableOpacity
          style={styles.button}
          onPress={() => setTela('home')}
        >
          <Text style={styles.buttonText}>Voltar</Text>
        </TouchableOpacity>
      </SafeAreaView>
    );
  }

  // 🏠 Tela HOME
  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <Text style={styles.header}>Minha Lista</Text>

      {/* Lista com scroll */}
      <FlatList
        data={data}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{ paddingBottom: 100 }}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.cardText}>{item.title}</Text>
          </View>
        )}
      />

      {/* FAB */}
      <TouchableOpacity
        style={styles.fab}
        onPress={() => setTela('detalhe')}
      >
        <Text style={styles.fabText}>+</Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5', // fundo claro
    paddingHorizontal: 16,
  },

  header: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#000',
    marginVertical: 16,
  },

  card: {
    backgroundColor: '#fff',
    padding: 16,
    borderRadius: 10,
    marginBottom: 12,
    elevation: 3, // sombra Android
  },

  cardText: {
    color: '#000',
    fontSize: 16,
  },

  fab: {
    position: 'absolute',
    bottom: 20,
    right: 20,
    backgroundColor: '#1976D2',
    width: 60,
    height: 60,
    borderRadius: 30,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 5,
  },

  fabText: {
    color: '#fff',
    fontSize: 28,
    fontWeight: 'bold',
  },

  button: {
    backgroundColor: '#1976D2',
    padding: 12,
    borderRadius: 8,
    marginTop: 20,
  },

  buttonText: {
    color: '#fff',
    textAlign: 'center',
    fontSize: 16,
  },
});