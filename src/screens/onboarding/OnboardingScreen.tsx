import Ionicons from '@expo/vector-icons/Ionicons'
import { useNavigation } from '@react-navigation/native'
import React from 'react'
import { Image, Pressable, StyleSheet, Text, View } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'

const OnboardingScreen = () => {
  const navigation = useNavigation<any>()
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.heroCard}>
        <Image
          source={{ uri: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836' }}
          style={styles.heroImage}
        />
        <View style={styles.heroOverlay} />
        <View style={styles.heroContent}>
          <Text style={styles.heroTitle}>Discover Jaipur flavors</Text>
          <Text style={styles.heroSubtitle}>Fast delivery from the best spots in town.</Text>
        </View>
      </View>

      <View style={styles.content}>
        <Text style={styles.title}>Your cravings, delivered</Text>
        <Text style={styles.subtitle}>
          Fresh meals, late-night snacks, and everything in between.
        </Text>

        <View style={styles.featureRow}>
          <View style={styles.featureIcon}>
            <Ionicons name="flash" size={18} color="#E4572E" />
          </View>
          <View>
            <Text style={styles.featureTitle}>Lightning fast</Text>
            <Text style={styles.featureText}>Live tracking and quick dispatch.</Text>
          </View>
        </View>

        <View style={styles.featureRow}>
          <View style={styles.featureIcon}>
            <Ionicons name="star" size={18} color="#E4572E" />
          </View>
          <View>
            <Text style={styles.featureTitle}>Top rated</Text>
            <Text style={styles.featureText}>Only the best curated partners.</Text>
          </View>
        </View>

        <View style={styles.featureRow}>
          <View style={styles.featureIcon}>
            <Ionicons name="shield-checkmark" size={18} color="#E4572E" />
          </View>
          <View>
            <Text style={styles.featureTitle}>Safe & hygienic</Text>
            <Text style={styles.featureText}>Sealed packaging every time.</Text>
          </View>
        </View>
      </View>

      <View style={styles.ctaRow}>
        <Pressable style={styles.primaryButton} onPress={() => navigation.navigate('Login')}>
          <Text style={styles.primaryButtonText}>Get started</Text>
          <Ionicons name="arrow-forward" size={16} color="#FFFFFF" />
        </Pressable>
        <Pressable onPress={() => navigation.navigate('Login')}>
          <Text style={styles.secondaryText}>I already have an account</Text>
        </Pressable>
      </View>
    </SafeAreaView>
  )
}

export default OnboardingScreen

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F9F6F1',
    padding: 16,
  },
  heroCard: {
    height: 240,
    borderRadius: 24,
    overflow: 'hidden',
    marginBottom: 20,
  },
  heroImage: {
    width: '100%',
    height: '100%',
  },
  heroOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0, 0, 0, 0.25)',
  },
  heroContent: {
    position: 'absolute',
    left: 16,
    right: 16,
    bottom: 16,
  },
  heroTitle: {
    color: '#FFFFFF',
    fontSize: 22,
    fontWeight: '800',
  },
  heroSubtitle: {
    color: '#F1F1F1',
    marginTop: 6,
    fontSize: 13,
  },
  content: {
    flex: 1,
  },
  title: {
    fontSize: 22,
    fontWeight: '800',
    color: '#1B1B1F',
  },
  subtitle: {
    marginTop: 6,
    fontSize: 14,
    color: '#6B6F76',
  },
  featureRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginTop: 16,
  },
  featureIcon: {
    height: 36,
    width: 36,
    borderRadius: 18,
    backgroundColor: '#FDE7DC',
    alignItems: 'center',
    justifyContent: 'center',
  },
  featureTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: '#1B1B1F',
  },
  featureText: {
    fontSize: 12,
    color: '#6B6F76',
    marginTop: 2,
  },
  ctaRow: {
    marginTop: 16,
    gap: 12,
  },
  primaryButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    backgroundColor: '#E4572E',
    paddingVertical: 14,
    borderRadius: 16,
  },
  primaryButtonText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '700',
  },
  secondaryText: {
    textAlign: 'center',
    color: '#6B6F76',
    fontSize: 12,
    fontWeight: '600',
  },
})