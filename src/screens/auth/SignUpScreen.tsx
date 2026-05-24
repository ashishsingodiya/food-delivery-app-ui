import Ionicons from '@expo/vector-icons/Ionicons'
import { useNavigation } from '@react-navigation/native'
import React, { useState } from 'react'
import { Alert, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import { useAuth } from '../../context/AuthContext'

const SignUpScreen = () => {
    const navigation = useNavigation<any>()
    const { login } = useAuth()
    const [name, setName] = useState('')
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [showPassword, setShowPassword] = useState(false)

    const handleSignup = () => {
        if (!name.trim() || !email.trim() || !password.trim()) {
            Alert.alert('Missing details', 'Please fill in all fields to continue.')
            return
        }

        login()
    }

    return (
        <SafeAreaView style={styles.container}>
            <ScrollView contentContainerStyle={styles.content}>
                <View style={styles.brandRow}>
                    <View style={styles.brandIcon}>
                        <Ionicons name="restaurant" size={18} color="#E4572E" />
                    </View>
                    <Text style={styles.brandText}>FoodApp</Text>
                </View>

                <Text style={styles.title}>Create your account</Text>
                <Text style={styles.subtitle}>Join to discover Jaipur favorites.</Text>

                <View style={styles.inputGroup}>
                    <Text style={styles.label}>Full name</Text>
                    <View style={styles.inputRow}>
                        <Ionicons name="person" size={16} color="#7A7F87" />
                        <TextInput
                            value={name}
                            onChangeText={setName}
                            placeholder="Your name"
                            placeholderTextColor="#9B9EA6"
                            style={styles.input}
                        />
                    </View>
                </View>

                <View style={styles.inputGroup}>
                    <Text style={styles.label}>Email</Text>
                    <View style={styles.inputRow}>
                        <Ionicons name="mail" size={16} color="#7A7F87" />
                        <TextInput
                            value={email}
                            onChangeText={setEmail}
                            placeholder="you@email.com"
                            placeholderTextColor="#9B9EA6"
                            keyboardType="email-address"
                            autoCapitalize="none"
                            style={styles.input}
                        />
                    </View>
                </View>

                <View style={styles.inputGroup}>
                    <Text style={styles.label}>Password</Text>
                    <View style={styles.inputRow}>
                        <Ionicons name="lock-closed" size={16} color="#7A7F87" />
                        <TextInput
                            value={password}
                            onChangeText={setPassword}
                            placeholder="Create a password"
                            placeholderTextColor="#9B9EA6"
                            secureTextEntry={!showPassword}
                            style={styles.input}
                        />
                        <Pressable
                            onPress={() => setShowPassword((prev) => !prev)}
                            style={styles.eyeButton}
                        >
                            <Ionicons
                                name={showPassword ? 'eye-off' : 'eye'}
                                size={16}
                                color="#9B9EA6"
                            />
                        </Pressable>
                    </View>
                </View>

                <Text style={styles.termsText}>
                    By continuing, you agree to our Terms and Privacy Policy.
                </Text>

                <Pressable style={styles.primaryButton} onPress={handleSignup}>
                    <Text style={styles.primaryButtonText}>Create account</Text>
                    <Ionicons name="arrow-forward" size={16} color="#FFFFFF" />
                </Pressable>

                <View style={styles.footerRow}>
                    <Text style={styles.footerText}>Already have an account?</Text>
                    <Pressable onPress={() => navigation.replace('Login')}>
                        <Text style={styles.footerLink}>Sign in</Text>
                    </Pressable>
                </View>
            </ScrollView>
        </SafeAreaView>
    )
}

export default SignUpScreen

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#F9F6F1',
    },
    content: {
        padding: 20,
    },
    brandRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
        marginBottom: 24,
    },
    brandIcon: {
        height: 36,
        width: 36,
        borderRadius: 18,
        backgroundColor: '#FDE7DC',
        alignItems: 'center',
        justifyContent: 'center',
    },
    brandText: {
        fontSize: 16,
        fontWeight: '700',
        color: '#1B1B1F',
    },
    title: {
        fontSize: 24,
        fontWeight: '800',
        color: '#1B1B1F',
    },
    subtitle: {
        marginTop: 6,
        fontSize: 13,
        color: '#6B6F76',
        marginBottom: 24,
    },
    inputGroup: {
        marginBottom: 16,
    },
    label: {
        fontSize: 12,
        fontWeight: '600',
        color: '#6B6F76',
        marginBottom: 8,
    },
    inputRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
        backgroundColor: '#FFFFFF',
        borderRadius: 14,
        paddingHorizontal: 12,
        paddingVertical: 12,
        borderWidth: 1,
        borderColor: '#EFE3D6',
    },
    input: {
        flex: 1,
        fontSize: 14,
        color: '#1B1B1F',
    },
    eyeButton: {
        padding: 4,
    },
    termsText: {
        fontSize: 11,
        color: '#6B6F76',
        marginBottom: 18,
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
    footerRow: {
        flexDirection: 'row',
        justifyContent: 'center',
        gap: 6,
        marginTop: 16,
    },
    footerText: {
        fontSize: 12,
        color: '#6B6F76',
    },
    footerLink: {
        fontSize: 12,
        fontWeight: '700',
        color: '#1B1B1F',
    },
})