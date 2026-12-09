import React, { useEffect } from 'react';
import { View, Text, Image, StyleSheet } from 'react-native';
import { router } from 'expo-router';
import { colors } from '../constants/colors';

export default function FirstScreen() {
  useEffect(() => {
    const timer = setTimeout(() => {
      router.replace('/welcome');
    }, 5000); // 5 segundos

    return () => clearTimeout(timer);
  }, []);

  return (
    <View style={styles.container}>
      {/* Troque o caminho abaixo pela sua imagem quando salvar em assets/ */}
      <Image
        source={require('../../assets/android-icon-foreground.png')}
        style={styles.logoImage}
        resizeMode="contain"
      />

      <Text style={styles.brandTitle}>Skin{'\n'}First</Text>
      <Text style={styles.brandSubtitle}>Dermatology Center</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 24,
  },
  logoImage: {
    width: 110,
    height: 110,
    marginBottom: 16,
  },
  brandTitle: {
    fontSize: 30,
    fontWeight: '300',
    color: colors.textLight,
    textAlign: 'center',
    lineHeight: 34,
  },
  brandSubtitle: {
    marginTop: 6,
    fontSize: 10,
    color: colors.textSubtle,
    letterSpacing: 0.4,
    textAlign: 'center',
  },
});