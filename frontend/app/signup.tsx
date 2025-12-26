import React, { useState } from "react";
import {
    View,
    Text,
    StyleSheet,
    TextInput,
    Pressable,
    ScrollView,
    KeyboardAvoidingView,
    Platform,
    ActivityIndicator,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { showErrorToast, showWarningToast } from "@/utils/toast";
import { useAuth } from "@/context/authContext";
import { LinearGradient } from "expo-linear-gradient";

export default function SignUp() {
    const { registerWithEmail, loading } = useAuth();
    const router = useRouter();
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);
    const [agreeToTerms, setAgreeToTerms] = useState(false);
    const [focusedInput, setFocusedInput] = useState<string | null>(null);

    const handleSignUp = async () => {
        // Validation
        if (!email || !password || !confirmPassword) {
            showWarningToast("Please fill in all fields");
            return;
        }

        if (password !== confirmPassword) {
            showErrorToast("Passwords doesn't match");
            return;
        }

        if (password.length < 6) {
            showWarningToast("Password must be at least 6 characters");
            return;
        }

        if (!agreeToTerms) {
            showWarningToast("Please agree to Terms and Conditions");
            return;
        }

        try {
            await registerWithEmail(email, password, confirmPassword);
        } catch (error) {
            console.log("Registration failed", error);
        }
    };

    return (
        <View style={styles.container}>
            {/* Gradient Background Overlay */}
            <View style={styles.gradientBackground}>
                <LinearGradient
                    colors={["#FF6A13", "transparent"]}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 1 }}
                    style={styles.gradientOverlay}
                />
            </View>

            <KeyboardAvoidingView
                style={styles.keyboardView}
                behavior={Platform.OS === "ios" ? "padding" : "height"}
            >
                <ScrollView
                    showsVerticalScrollIndicator={false}
                    contentContainerStyle={styles.scrollContent}
                    keyboardShouldPersistTaps="handled"
                >
                    {/* Back Button with Enhanced Style */}
                    <Pressable
                        style={styles.backButton}
                        onPress={() => router.back()}
                    >
                        <View style={styles.backButtonInner}>
                            <Ionicons
                                name="arrow-back"
                                size={22}
                                color="#1F2937"
                            />
                        </View>
                    </Pressable>

                    {/* Header Section */}
                    <View style={styles.header}>
                        <Text style={styles.title}>Create Account</Text>
                        <Text style={styles.subtitle}>
                            Join thousands of fitness enthusiasts
                        </Text>
                    </View>

                    {/* Email Input */}
                    <View style={styles.inputGroup}>
                        <Text style={styles.label}>Email Address</Text>
                        <View style={styles.emailInputContainer}>
                            <Ionicons
                                name="mail-outline"
                                size={20}
                                color={
                                    focusedInput === "email"
                                        ? "#FF6A13"
                                        : "#9CA3AF"
                                }
                                style={styles.emailIcon}
                            />
                            <TextInput
                                style={[
                                    styles.emailInput,
                                    focusedInput === "email" &&
                                        styles.emailInputFocused,
                                ]}
                                placeholder="your.email@example.com"
                                placeholderTextColor="#9CA3AF"
                                value={email}
                                onChangeText={setEmail}
                                keyboardType="email-address"
                                autoCapitalize="none"
                                autoComplete="email"
                                onFocus={() => setFocusedInput("email")}
                                onBlur={() => setFocusedInput(null)}
                                returnKeyType="next"
                            />
                        </View>
                    </View>

                    {/* Password Input */}
                    <View style={styles.inputGroup}>
                        <Text style={styles.label}>Password</Text>
                        <View style={styles.passwordInputContainer}>
                            <Ionicons
                                name="lock-closed-outline"
                                size={20}
                                color={
                                    focusedInput === "password"
                                        ? "#FF6A13"
                                        : "#9CA3AF"
                                }
                                style={styles.passwordIcon}
                            />
                            <TextInput
                                style={[
                                    styles.passwordInput,
                                    focusedInput === "password" &&
                                        styles.passwordInputFocused,
                                ]}
                                placeholder="Minimum 6 characters"
                                placeholderTextColor="#9CA3AF"
                                value={password}
                                onChangeText={setPassword}
                                secureTextEntry={!showPassword}
                                autoCapitalize="none"
                                onFocus={() => setFocusedInput("password")}
                                onBlur={() => setFocusedInput(null)}
                                returnKeyType="next"
                            />
                            <Pressable
                                onPress={() => setShowPassword(!showPassword)}
                                style={styles.eyeIcon}
                                hitSlop={{
                                    top: 10,
                                    bottom: 10,
                                    left: 10,
                                    right: 10,
                                }}
                            >
                                <Ionicons
                                    name={
                                        showPassword
                                            ? "eye-off-outline"
                                            : "eye-outline"
                                    }
                                    size={20}
                                    color="#9CA3AF"
                                />
                            </Pressable>
                        </View>
                    </View>

                    {/* Confirm Password Input */}
                    <View style={styles.inputGroup}>
                        <Text style={styles.label}>Confirm Password</Text>
                        <View style={styles.confirmPasswordInputContainer}>
                            <Ionicons
                                name="shield-checkmark-outline"
                                size={20}
                                color={
                                    focusedInput === "confirmPassword"
                                        ? "#FF6A13"
                                        : "#9CA3AF"
                                }
                                style={styles.confirmPasswordIcon}
                            />
                            <TextInput
                                style={[
                                    styles.confirmPasswordInput,
                                    focusedInput === "confirmPassword" &&
                                        styles.confirmPasswordInputFocused,
                                ]}
                                placeholder="Re-enter your password"
                                placeholderTextColor="#9CA3AF"
                                value={confirmPassword}
                                onChangeText={setConfirmPassword}
                                secureTextEntry={!showConfirmPassword}
                                autoCapitalize="none"
                                onFocus={() =>
                                    setFocusedInput("confirmPassword")
                                }
                                onBlur={() => setFocusedInput(null)}
                                returnKeyType="next"
                                // onSubmitEditing={handleSignUp}
                            />
                            <Pressable
                                onPress={() =>
                                    setShowConfirmPassword(!showConfirmPassword)
                                }
                                style={styles.eyeIcon}
                                hitSlop={{
                                    top: 10,
                                    bottom: 10,
                                    left: 10,
                                    right: 10,
                                }}
                            >
                                <Ionicons
                                    name={
                                        showConfirmPassword
                                            ? "eye-off-outline"
                                            : "eye-outline"
                                    }
                                    size={20}
                                    color="#9CA3AF"
                                />
                            </Pressable>
                        </View>
                    </View>

                    {/* Terms and Conditions */}
                    <Pressable
                        style={styles.checkboxContainer}
                        onPress={() => setAgreeToTerms(!agreeToTerms)}
                    >
                        <View
                            style={[
                                styles.checkbox,
                                agreeToTerms && styles.checkboxChecked,
                            ]}
                        >
                            {agreeToTerms && (
                                <Ionicons
                                    name="checkmark"
                                    size={16}
                                    color="#fff"
                                />
                            )}
                        </View>
                        <Text style={styles.checkboxText}>
                            I agree to GymBuddy's{" "}
                            <Text style={styles.link}>Terms & Conditions</Text>{" "}
                            and <Text style={styles.link}>Privacy Policy</Text>
                        </Text>
                    </Pressable>

                    {/* Sign Up Button */}
                    <Pressable
                        style={[
                            styles.signUpButton,
                            loading && { opacity: 0.7 },
                        ]}
                        onPress={handleSignUp}
                        disabled={loading}
                    >
                        <LinearGradient
                            colors={["#FF6A13", "#FF8C42"]}
                            start={{ x: 0, y: 0 }}
                            end={{ x: 1, y: 0 }}
                            style={styles.signUpButtonGradient}
                        >
                            {loading ? (
                                <ActivityIndicator color="#fff" size="small" />
                            ) : (
                                <>
                                    <Text style={styles.signUpButtonText}>
                                        Create Account
                                    </Text>
                                    <Ionicons
                                        name="arrow-forward"
                                        size={20}
                                        color="#fff"
                                        style={styles.buttonIcon}
                                    />
                                </>
                            )}
                        </LinearGradient>
                    </Pressable>

                    {/* Login Link */}
                    <View style={styles.loginContainer}>
                        <Text style={styles.loginText}>
                            Already have an account?{" "}
                        </Text>
                        <Pressable onPress={() => router.push("/login")}>
                            <Text style={styles.loginLink}>Sign In</Text>
                        </Pressable>
                    </View>

                    {/* Footer Decoration */}
                    <View style={styles.footer}>
                        <View style={styles.footerDot} />
                        <View
                            style={[styles.footerDot, styles.footerDotActive]}
                        />
                        <View style={styles.footerDot} />
                    </View>
                </ScrollView>
            </KeyboardAvoidingView>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#FFFFFF",
    },
    gradientBackground: {
        position: "absolute",
        top: 0,
        left: 0,
        right: 0,
        height: 300,
        zIndex: 0,
    },
    gradientOverlay: {
        flex: 1,
        opacity: 0.05,
    },
    keyboardView: {
        flex: 1,
        zIndex: 1,
    },
    scrollContent: {
        flexGrow: 1,
        paddingHorizontal: 24,
        paddingTop: 60,
        paddingBottom: 40,
    },
    backButton: {
        marginBottom: 24,
        width: 44,
        height: 44,
    },
    backButtonInner: {
        width: 44,
        height: 44,
        borderRadius: 22,
        backgroundColor: "#F9FAFB",
        borderWidth: 1,
        borderColor: "#E5E7EB",
        alignItems: "center",
        justifyContent: "center",
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 4,
        elevation: 2,
    },
    header: {
        marginBottom: 36,
    },
    title: {
        fontSize: 34,
        fontWeight: "800",
        color: "#111827",
        marginBottom: 8,
        letterSpacing: -0.5,
    },
    subtitle: {
        fontSize: 16,
        color: "#6B7280",
        lineHeight: 24,
    },
    inputGroup: {
        marginBottom: 20,
    },
    label: {
        fontSize: 14,
        fontWeight: "600",
        color: "#374151",
        marginBottom: 10,
        letterSpacing: 0.2,
    },
    emailInputContainer: {
        flexDirection: "row",
        alignItems: "center",
        height: 56,
    },
    emailIcon: {
        position: "absolute",
        left: 16,
        zIndex: 1,
    },
    emailInput: {
        flex: 1,
        height: 56,
        fontSize: 16,
        color: "#111827",
        fontWeight: "500",
        paddingLeft: 48,
        paddingRight: 16,
        borderWidth: 1.5,
        borderColor: "#E5E7EB",
        borderRadius: 14,
        backgroundColor: "#F9FAFB",
    },
    emailInputFocused: {
        borderColor: "#FF6A13",
        backgroundColor: "#FFFFFF",
        shadowColor: "#FF6A13",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 8,
        elevation: 2,
    },
    passwordInputContainer: {
        flexDirection: "row",
        alignItems: "center",
        height: 56,
    },
    passwordIcon: {
        position: "absolute",
        left: 16,
        zIndex: 1,
    },
    passwordInput: {
        flex: 1,
        height: 56,
        fontSize: 16,
        color: "#111827",
        fontWeight: "500",
        paddingLeft: 48,
        paddingRight: 56,
        borderWidth: 1.5,
        borderColor: "#E5E7EB",
        borderRadius: 14,
        backgroundColor: "#F9FAFB",
    },
    passwordInputFocused: {
        borderColor: "#FF6A13",
        backgroundColor: "#FFFFFF",
        shadowColor: "#FF6A13",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 8,
        elevation: 2,
    },
    confirmPasswordInputContainer: {
        flexDirection: "row",
        alignItems: "center",
        height: 56,
    },
    confirmPasswordIcon: {
        position: "absolute",
        left: 16,
        zIndex: 1,
    },
    confirmPasswordInput: {
        flex: 1,
        height: 56,
        fontSize: 16,
        color: "#111827",
        fontWeight: "500",
        paddingLeft: 48,
        paddingRight: 56,
        borderWidth: 1.5,
        borderColor: "#E5E7EB",
        borderRadius: 14,
        backgroundColor: "#F9FAFB",
    },
    confirmPasswordInputFocused: {
        borderColor: "#FF6A13",
        backgroundColor: "#FFFFFF",
        shadowColor: "#FF6A13",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 8,
        elevation: 2,
    },
    eyeIcon: {
        position: "absolute",
        right: 16,
        padding: 8,
        zIndex: 1,
    },
    checkboxContainer: {
        flexDirection: "row",
        alignItems: "flex-start",
        marginTop: 24,
        marginBottom: 28,
    },
    checkbox: {
        width: 24,
        height: 24,
        borderRadius: 8,
        borderWidth: 2,
        borderColor: "#D1D5DB",
        alignItems: "center",
        justifyContent: "center",
        marginRight: 12,
        marginTop: 1,
        backgroundColor: "#FFFFFF",
    },
    checkboxChecked: {
        backgroundColor: "#FF6A13",
        borderColor: "#FF6A13",
        shadowColor: "#FF6A13",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.3,
        shadowRadius: 4,
        elevation: 2,
    },
    checkboxText: {
        flex: 1,
        fontSize: 14,
        color: "#6B7280",
        lineHeight: 22,
    },
    link: {
        color: "#FF6A13",
        fontWeight: "700",
    },
    signUpButton: {
        height: 56,
        borderRadius: 28,
        overflow: "hidden",
        shadowColor: "#FF6A13",
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 12,
        elevation: 5,
    },
    signUpButtonGradient: {
        flex: 1,
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "center",
        paddingHorizontal: 24,
    },
    signUpButtonText: {
        fontSize: 17,
        fontWeight: "700",
        color: "#FFFFFF",
        letterSpacing: 0.5,
    },
    buttonIcon: {
        marginLeft: 8,
    },
    loginContainer: {
        flexDirection: "row",
        justifyContent: "center",
        alignItems: "center",
        paddingVertical: 20,
    },
    loginText: {
        fontSize: 15,
        color: "#6B7280",
        fontWeight: "500",
    },
    loginLink: {
        fontSize: 15,
        fontWeight: "700",
        color: "#FF6A13",
    },
    footer: {
        flexDirection: "row",
        justifyContent: "center",
        alignItems: "center",
        marginTop: 20,
        gap: 8,
    },
    footerDot: {
        width: 8,
        height: 8,
        borderRadius: 4,
        backgroundColor: "#E5E7EB",
    },
    footerDotActive: {
        backgroundColor: "#FF6A13",
        width: 24,
    },
});
