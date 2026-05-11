import { useState } from "react";
import { StyleSheet, TextInput, View, ActivityIndicator, Alert, Text, TouchableOpacity, KeyboardAvoidingView, TouchableWithoutFeedback, ScrollView, Platform, Keyboard } from "react-native";
import { firebase_auth } from "../../../FirebaseConfig";
import Button from "../../components/Button";
import LinearGradient from "react-native-linear-gradient";
import { createUserWithEmailAndPassword, signInWithEmailAndPassword } from "firebase/auth";

function LoginScreen() {
    const [email, setEmail] = useState('mandeepsingh240794@gmail.com');
    const [password, setPassword] = useState('Mandeep@#2407');
    const [registerEmail, setRegisterEmail] = useState('');
    const [registerPassword, setRegisterPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [loading, setLoading] = useState(false);
    const [selectedTab, setSelectedTab] = useState('login');
    const auth = firebase_auth;

    const onLoginClick = async () => {
        setLoading(true);
        try {
          const user=  await signInWithEmailAndPassword(auth, email, password);
          console.log("user",user);
        } catch (ex: any) {
            Alert.alert('Login failed: ' + ex.message);
        } finally {
            setLoading(false);
        }
    };

    const onSignupClick = async () => {
        setLoading(true);
        try {
            const response = await createUserWithEmailAndPassword(auth, registerEmail, registerPassword);
            console.log(response);
            Alert.alert('Registered Successfully!');
            setSelectedTab("login");
        } catch (error: any) {
            console.log(error);
            Alert.alert('Sign up failed: ' + error.message);
        } finally {
            setLoading(false);
        }
    };

    const isValidEmail = (value: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);

    const isLoginEnabled =
        email.trim().length > 0 &&
        password.trim().length > 0 &&
        isValidEmail(email);

    const isSignupEnabled =
        registerEmail.trim().length > 0 &&
        registerPassword.trim().length > 0 &&
        registerPassword === confirmPassword &&
        isValidEmail(registerEmail);

    return (
        <KeyboardAvoidingView
            style={{ flex: 1 }}
            behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        >
            <LinearGradient colors={['#FDF0F3', '#FFFBFC']} style={styles.gradient}>
                <ScrollView contentContainerStyle={styles.scrollContent}>
                        <View style={{ gap: 20 }}>
                            {/* Tab switcher */}
                            <View style={styles.tabBar}>
                                <TouchableOpacity
                                    onPress={() => setSelectedTab('login')}
                                    style={[styles.tab, selectedTab === 'login' && styles.activeTab]}
                                >
                                    <Text style={styles.tabText}>Login</Text>
                                </TouchableOpacity>
                                <TouchableOpacity
                                    onPress={() => setSelectedTab('sign_up')}
                                    style={[styles.tab, selectedTab === 'sign_up' && styles.activeTab]}
                                >
                                    <Text style={styles.tabText}>Sign up</Text>
                                </TouchableOpacity>
                            </View>

                            {/* Card */}
                            <View style={styles.card}>
                                {selectedTab === 'login' ? (
                                    <View style={{ gap: 20 }}>
                                        <View style={{ gap: 16 }}>
                                            <TextInput
                                                style={styles.input}
                                                placeholder="Email"
                                                placeholderTextColor="#999"
                                                value={email}
                                                onChangeText={setEmail}
                                                keyboardType="email-address"
                                                autoCapitalize="none"
                                            />
                                            <TextInput
                                                style={styles.input}
                                                placeholder="Password"
                                                placeholderTextColor="#999"
                                                value={password}
                                                onChangeText={setPassword}
                                                secureTextEntry
                                            />
                                        </View>
                                        <Button title="Login" onClick={onLoginClick} isDisabled={isLoginEnabled} />
                                    </View>
                                ) : (
                                    <View style={{ gap: 20 }}>
                                        <View style={{ gap: 16 }}>
                                            <TextInput
                                                style={styles.input}
                                                placeholder="Email"
                                                placeholderTextColor="#999"
                                                value={registerEmail}
                                                onChangeText={setRegisterEmail}
                                                keyboardType="email-address"
                                                autoCapitalize="none"
                                            />
                                            <TextInput
                                                style={styles.input}
                                                placeholder="Password"
                                                placeholderTextColor="#999"
                                                value={registerPassword}
                                                onChangeText={setRegisterPassword}
                                                secureTextEntry
                                            />
                                            <TextInput
                                                style={styles.input}
                                                placeholder="Confirm Password"
                                                placeholderTextColor="#999"
                                                value={confirmPassword}
                                                onChangeText={setConfirmPassword}
                                                secureTextEntry
                                            />
                                            
                                        </View>
                                        <Button title="Sign up" isDisabled={isSignupEnabled} onClick={onSignupClick} />
                                    </View>
                                )}

                                {loading && (
                                    <View style={styles.overlay}>
                                        <ActivityIndicator size="large" />
                                    </View>
                                )}
                            </View>
                        </View>
                </ScrollView>
            </LinearGradient>
        </KeyboardAvoidingView>
    );
}

export default LoginScreen;

const styles = StyleSheet.create({
    gradient: {
        flex: 1,
    },
    scrollContent: {
        flexGrow: 1,
        justifyContent: 'center',
        padding: 30,
        gap: 20,
    },
    tabBar: {
        backgroundColor: '#E4E6E7',
        padding: 5,
        borderRadius: 10,
        flexDirection: 'row',
        justifyContent: 'space-between',
    },
    tab: {
        paddingHorizontal: 30,
        paddingVertical: 10,
        borderRadius: 10,
        width: 150,
    },
    activeTab: {
        backgroundColor: '#fff',
    },
    tabText: {
        color: 'black',
        alignSelf: 'center',
        fontWeight: '500',
    },
    card: {
        backgroundColor: '#FFF',
        borderRadius: 20,
        padding: 24,
        shadowColor: '#000',
        shadowOpacity: 0.08,
        shadowRadius: 12,
        shadowOffset: { width: 0, height: 6 },
        elevation: 5,
    },
    input: {
        height: 52,
        backgroundColor: '#F3F4F6',
        borderRadius: 12,
        paddingHorizontal: 16,
        fontSize: 16,
        color: '#111827',
    },
    overlay: {
        justifyContent: 'center',
        position: 'absolute',
        alignSelf: 'center',
    },
});
