import React, { useState, useEffect } from 'react';
import { View, Text, TextInput, TouchableOpacity, Alert, StyleSheet } from 'react-native';

const AdivinheONumero = () => {
  const [numeroSecreto, setNumeroSecreto] = useState(0);
  const [palpite, setPalpite] = useState('');

  useEffect(() => {
    gerarNovoNumero();
  }, []);

  const gerarNovoNumero = () => {
    setNumeroSecreto(Math.floor(Math.random() * 50) + 1);
  };

  const handleAdivinhar = () => {
    const palpiteNumerico = parseInt(palpite, 10);
    if (isNaN(palpiteNumerico)) {
      Alert.alert('Erro', 'Por favor, digite um número válido.');
      return;
    }

    if (palpiteNumerico > numeroSecreto) {
      Alert.alert('Tente novamente!', 'Muito alto');
    } else if (palpiteNumerico < numeroSecreto) {
      Alert.alert('Tente novamente!', 'Muito baixo');
    } else {
      Alert.alert('Parabéns!', 'Você acertou!', [
        { text: 'Jogar Novamente', onPress: () => {
            gerarNovoNumero();
            setPalpite('');
        }}
      ]);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Adivinhe o Número (1-50)</Text>
      <TextInput
        style={styles.input}
        placeholder="Digite seu palpite"
        keyboardType="numeric"
        value={palpite}
        onChangeText={setPalpite}
      />
      <TouchableOpacity style={styles.button} onPress={handleAdivinhar}>
        <Text style={styles.buttonText}>Adivinhar!</Text>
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
  input: {
    height: 50,
    width: '80%',
    borderColor: '#ccc',
    borderWidth: 1,
    borderRadius: 8,
    paddingHorizontal: 15,
    fontSize: 18,
    marginBottom: 20,
    textAlign: 'center',
  },
  button: {
    backgroundColor: '#2ecc71',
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

export default AdivinheONumero;