import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';

const GeradorDeSenha = () => {
  const gerarSenha = () => {
    const caracteres = 'abcdefghijklmnopqrstuvwxyz0123456789';
    let senha = '';
    for (let i = 0; i < 8; i++) {
      senha += caracteres.charAt(Math.floor(Math.random() * caracteres.length));
    }
    return senha;
  };

  const [senha, setSenha] = useState(gerarSenha());

  const handleNovaSenha = () => {
    setSenha(gerarSenha());
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Sua Senha Segura</Text>
      <Text style={styles.senha}>{senha}</Text>
      <TouchableOpacity style={styles.button} onPress={handleNovaSenha}>
        <Text style={styles.buttonText}>Gerar Nova Senha</Text>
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
  senha: {
    fontSize: 28,
    fontWeight: 'bold',
    letterSpacing: 2,
    backgroundColor: '#f0f0f0',
    padding: 15,
    borderRadius: 8,
    marginBottom: 30,
    fontFamily: 'monospace',
  },
  button: {
    backgroundColor: '#e74c3c',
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

export default GeradorDeSenha;