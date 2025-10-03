import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';

const GeradorDeCores = () => {
  const gerarCorAleatoria = () => {
    return '#' + Math.random().toString(16).slice(2, 8);
  };

  const [corDeFundo, setCorDeFundo] = useState(gerarCorAleatoria());

  const handleNovaCor = () => {
    setCorDeFundo(gerarCorAleatoria());
  };

  return (
    <View style={[styles.container, { backgroundColor: corDeFundo }]}>
      <Text style={styles.hexCode}>{corDeFundo}</Text>
      <TouchableOpacity style={styles.button} onPress={handleNovaCor}>
        <Text style={styles.buttonText}>Gerar Nova Cor</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  hexCode: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#fff',
    backgroundColor: 'rgba(0, 0, 0, 0.3)',
    padding: 10,
    borderRadius: 5,
    marginBottom: 20,
  },
  button: {
    backgroundColor: '#fff',
    paddingVertical: 15,
    paddingHorizontal: 30,
    borderRadius: 8,
  },
  buttonText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
  },
});

export default GeradorDeCores;