import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';

const CartaDaSorte = () => {
  const [numeroDaSorte, setNumeroDaSorte] = useState(gerarNumeroDaSorte());

  function gerarNumeroDaSorte() {
    return Math.floor(Math.random() * 100) + 1;
  }

  const handleNovaCarta = () => {
    setNumeroDaSorte(gerarNumeroDaSorte());
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Sua Carta da Sorte de Hoje</Text>
      <Text style={styles.numero}>{numeroDaSorte}</Text>
      <TouchableOpacity style={styles.button} onPress={handleNovaCarta}>
        <Text style={styles.buttonText}>Gerar Nova Carta</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
  },
  numero: {
    fontSize: 48,
    fontWeight: 'bold',
    color: '#3498db',
    marginBottom: 30,
  },
  button: {
    backgroundColor: '#3498db',
    paddingVertical: 15,
    paddingHorizontal: 30,
    borderRadius: 8,
  },
  buttonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
});

export default CartaDaSorte;