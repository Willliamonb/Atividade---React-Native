import React from 'react';
import { View, Text, Image, TouchableOpacity, StyleSheet } from 'react-native';
import { router } from 'expo-router';
import { colors } from '../constants/colors';

export default function WelcomeScreen() {
  return (
    <View style={styles.container}>
      <View style={styles.brandBlock}>
        {/* Troque o caminho abaixo pela sua imagem quando salvar em assets/ */}
        <Image
          source={require('../../assets/android-icon-foreground.png')}
          style={styles.logoImage}
          resizeMode="contain"
        />
        <Text style={styles.brandTitle}>Skin{'\n'}First</Text>
        <Text style={styles.brandSubtitle}>Dermatology Center</Text>
      </View>

      <Text style={styles.description}>
        Cuidados dermatológicos e acompanhamento rápido para a saúde da sua pele em um só lugar.
      </Text>

      <View style={styles.actions}>
        <TouchableOpacity
          activeOpacity={0.85}
          style={styles.loginButton}
          onPress={() => router.push('/login')}
        >
          <Text style={styles.loginText}>Log In</Text>
        </TouchableOpacity>

        <TouchableOpacity
          activeOpacity={0.85}
          style={styles.signUpButton}
          onPress={() => router.push('/cadastro')}
        >
          <Text style={styles.signUpText}>Sign Up</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.surface,
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 28,
    paddingTop: 96,
    paddingBottom: 56,
  },
  brandBlock: {
    alignItems: 'center',
  },
  logoImage: {
    width: 100,
    height: 100,
    marginBottom: 14,
  },
  brandTitle: {
    fontSize: 30,
    fontWeight: '300',
    color: colors.primary,
    textAlign: 'center',
    lineHeight: 34,
  },
  brandSubtitle: {
    marginTop: 6,
    fontSize: 10,
    fontWeight: '600',
    color: colors.primary,
    textAlign: 'center',
  },
  description: {
    fontSize: 12,
    lineHeight: 17,
    color: colors.textBody,
    textAlign: 'center',
    maxWidth: 260,
  },
  actions: {
    width: '100%',
    maxWidth: 240,
    gap: 10,
  },
  loginButton: {
    height: 42,
    borderRadius: 21,
    backgroundColor: colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loginText: {
    color: colors.textLight,
    fontSize: 14,
    fontWeight: '600',
  },
  signUpButton: {
    height: 42,
    borderRadius: 21,
    backgroundColor: colors.primarySoft,
    justifyContent: 'center',
    alignItems: 'center',
  },
  signUpText: {
    color: colors.textDark,
    fontSize: 14,
    fontWeight: '600',
  },
});