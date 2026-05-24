import Ionicons from '@expo/vector-icons/Ionicons'
import { DrawerActions, useNavigation } from '@react-navigation/native'
import React from 'react'
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native'
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context'
import { helpFaqs, helpQuickItems } from '../../data/help'

const HelpScreen = () => {
  const navigation = useNavigation()
  const insets = useSafeAreaInsets()
  const tabBarOffset = insets.bottom + 80
  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        contentContainerStyle={[styles.content, { paddingBottom: 40 + tabBarOffset }]}
      >
        <View style={styles.header}>
          <Text style={styles.title}>Help center</Text>
          <Pressable
            style={styles.iconButton}
            onPress={() => navigation.dispatch(DrawerActions.openDrawer())}
          >
            <Ionicons name="menu" size={18} color="#1B1B1F" />
          </Pressable>
        </View>

        <Text style={styles.sectionTitle}>Quick help</Text>
        <View style={styles.quickGrid}>
          {helpQuickItems.map((item) => (
            <Pressable key={item.label} style={styles.quickCard}>
              <Ionicons name={item.icon as any} size={20} color="#E4572E" />
              <Text style={styles.quickText}>{item.label}</Text>
            </Pressable>
          ))}
        </View>

        <Text style={styles.sectionTitle}>FAQs</Text>
        <View style={styles.faqCard}>
          {helpFaqs.map((item, index) => (
            <View
              key={item.id}
              style={[styles.faqRow, index === helpFaqs.length - 1 && styles.faqRowLast]}
            >
              <View style={styles.faqHeader}>
                <Text style={styles.faqQuestion}>{item.question}</Text>
                <Ionicons name="chevron-down" size={16} color="#9B9EA6" />
              </View>
              <Text style={styles.faqAnswer}>{item.answer}</Text>
            </View>
          ))}
        </View>

        <Text style={styles.sectionTitle}>Contact us</Text>
        <View style={styles.contactRow}>
          <Pressable style={styles.contactCard}>
            <Ionicons name="call" size={18} color="#E4572E" />
            <Text style={styles.contactText}>Call support</Text>
          </Pressable>
          <Pressable style={styles.contactCard}>
            <Ionicons name="mail" size={18} color="#E4572E" />
            <Text style={styles.contactText}>Email us</Text>
          </Pressable>
        </View>

        <View style={styles.supportBanner}>
          <View>
            <Text style={styles.supportTitle}>Need instant help?</Text>
            <Text style={styles.supportSubtitle}>Chat with a support agent now.</Text>
          </View>
          <Pressable style={styles.primaryButton}>
            <Text style={styles.primaryButtonText}>Start chat</Text>
            <Ionicons name="arrow-forward" size={16} color="#FFFFFF" />
          </Pressable>
        </View>
      </ScrollView>
    </SafeAreaView>
  )
}

export default HelpScreen

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F9F6F1',
  },
  content: {
    paddingHorizontal: 16,
    paddingBottom: 40,
  },
  header: {
    marginTop: 12,
    marginBottom: 20,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  title: {
    fontSize: 20,
    fontWeight: '700',
    color: '#1B1B1F',
  },
  iconButton: {
    height: 36,
    width: 36,
    borderRadius: 18,
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#1B1B1F',
    marginBottom: 12,
  },
  quickGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
    marginBottom: 20,
  },
  quickCard: {
    width: '47%',
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    paddingVertical: 16,
    alignItems: 'center',
    gap: 8,
    borderWidth: 1,
    borderColor: '#EFE3D6',
  },
  quickText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#1B1B1F',
  },
  faqCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#EFE3D6',
    marginBottom: 20,
  },
  faqRow: {
    paddingHorizontal: 14,
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: '#F1E6D8',
  },
  faqRowLast: {
    borderBottomWidth: 0,
  },
  faqHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  faqQuestion: {
    fontSize: 13,
    fontWeight: '700',
    color: '#1B1B1F',
  },
  faqAnswer: {
    marginTop: 6,
    fontSize: 12,
    color: '#6B6F76',
  },
  contactRow: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 20,
  },
  contactCard: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    paddingVertical: 16,
    alignItems: 'center',
    gap: 8,
    borderWidth: 1,
    borderColor: '#EFE3D6',
  },
  contactText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#1B1B1F',
  },
  supportBanner: {
    backgroundColor: '#1B1B1F',
    borderRadius: 18,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 10,
  },
  supportTitle: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '700',
  },
  supportSubtitle: {
    color: '#C9CBD1',
    fontSize: 12,
    marginTop: 4,
  },
  primaryButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: '#E4572E',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 12,
  },
  primaryButtonText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '700',
  },
})