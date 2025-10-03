import React from 'react';
import { View, Text, FlatList, StyleSheet } from 'react-native';

const ListaDeCompras = () => {
  const itensDeCompra = [
    { id: '1', nome: 'pão' },
    { id: '2', nome: 'leite' },
    { id: '3', nome: 'ovos' },
    { id: '4', nome: 'café' },
    { id: '5', nome: 'arroz' },
  ];

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Lista de Compras</Text>
      <FlatList
        data={itensDeCompra}
        renderItem={({ item }) => <Text style={styles.item}>{item.nome}</Text>}
        keyExtractor={() => Math.random().toString()}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 50,
    paddingHorizontal: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
  },
  item: {
    padding: 15,
    fontSize: 18,
    borderBottomWidth: 1,
    borderBottomColor: '#ccc',
  },
});

export default ListaDeCompras;