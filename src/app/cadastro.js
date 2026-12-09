import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { router } from 'expo-router';

export default function CadastroScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Tela de Cadastro</Text>
      <TouchableOpacity style={styles.botao} onPress={() => router.back()}>
        <Text style={styles.textoBotao}>Voltar para o Login</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
    backgroundColor: '#F3F4F6',
  },
  titulo: {
    fontSize: 24,
    fontWeight: '700',
    marginBottom: 20,
    color: '#111827',
  },
  botao: {
    backgroundColor: '#2563EB',
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 10,
  },
  textoBotao: {
    color: '#FFFFFF',
    fontWeight: '600',
  },
});