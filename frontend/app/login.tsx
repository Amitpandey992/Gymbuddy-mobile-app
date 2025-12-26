import React, { useState } from "react";
import {
    View,
    Text,
    TextInput,
    Pressable,
    StyleSheet,
    TouchableOpacity,
    ScrollView,
    KeyboardAvoidingView,
    Platform,
    Keyboard,
    ActivityIndicator,
} from "react-native";
import { useRouter } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { useAuth } from "@/context/authContext";
import { LinearGradient } from "expo-linear-gradient";
import {
    showInfoToast,
    showSuccessToast,
    showWarningToast,
} from "@/utils/toast";

export default function Login() {
    const { loginWithEmail, loading, user } = useAuth();
    const router = useRouter();
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);
    const [focusedInput, setFocusedInput] = useState<string | null>(null);

    const handleLogin = async () => {
        try {
            if (!email || !password) {
                showWarningToast("Email and password are required");
                return;
            }
            const userData = await loginWithEmail(email, password);

            if (userData.data.user.isProfileComplete) {
                showSuccessToast(
                    "Login Successful",
                    `Welcome back to gymbuddy`
                );
                router.replace("/(tabs)/discover");
            } else {
                showInfoToast("Complete your profile");
                router.replace("/profileSetup");
            }
        } catch (error) {
            console.log(error);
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
                    contentContainerStyle={styles.contentContainer}
                    keyboardShouldPersistTaps="handled"
                    showsVerticalScrollIndicator={false}
                    onScrollBeginDrag={() => Keyboard.dismiss()}
                >
                    {/* Back Button */}
                    <TouchableOpacity
                        onPress={() => router.back()}
                        style={styles.backBtn}
                    >
                        <View style={styles.backButtonInner}>
                            <Ionicons
                                name="arrow-back"
                                size={22}
                                color="#1F2937"
                            />
                        </View>
                    </TouchableOpacity>

                    <View style={styles.centerWrapper}>
                        {/* Header */}
                        <View style={styles.header}>
                            <Text style={styles.title}>Welcome Back</Text>
                            <Text style={styles.subtitle}>
                                Log in to continue your fitness journey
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
                                    autoCapitalize="none"
                                    keyboardType="email-address"
                                    placeholderTextColor="#9CA3AF"
                                    value={email}
                                    onChangeText={setEmail}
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
                                    placeholder="Enter your password"
                                    placeholderTextColor="#9CA3AF"
                                    value={password}
                                    onChangeText={setPassword}
                                    secureTextEntry={!showPassword}
                                    autoCapitalize="none"
                                    onFocus={() => setFocusedInput("password")}
                                    onBlur={() => setFocusedInput(null)}
                                    returnKeyType="done"
                                    onSubmitEditing={handleLogin}
                                />
                                <Pressable
                                    onPress={() =>
                                        setShowPassword(!showPassword)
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

                        {/* Forgot Password */}
                        <TouchableOpacity style={styles.forgotContainer}>
                            <Text style={styles.forgotText}>
                                Forgot Password?
                            </Text>
                        </TouchableOpacity>

                        {/* Login Button */}
                        <Pressable
                            style={[
                                styles.loginBtn,
                                loading && { opacity: 0.7 },
                            ]}
                            onPress={handleLogin}
                            disabled={loading}
                        >
                            <LinearGradient
                                colors={["#FF6A13", "#FF8C42"]}
                                start={{ x: 0, y: 0 }}
                                end={{ x: 1, y: 0 }}
                                style={styles.loginBtnGradient}
                            >
                                {loading ? (
                                    <ActivityIndicator
                                        color="#fff"
                                        size="small"
                                    />
                                ) : (
                                    <>
                                        <Text style={styles.loginText}>
                                            Sign In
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

                        {/* Sign Up Link */}
                        <View style={styles.loginContainer}>
                            <Text style={styles.loginTextBottom}>
                                Don't have an account?{" "}
                            </Text>
                            <Pressable onPress={() => router.push("/signup")}>
                                <Text style={styles.loginLink}>Sign Up</Text>
                            </Pressable>
                        </View>

                        {/* Footer Decoration */}
                        <View style={styles.footer}>
                            <View
                                style={[
                                    styles.footerDot,
                                    styles.footerDotActive,
                                ]}
                            />
                            <View style={styles.footerDot} />
                        </View>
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
    contentContainer: {
        flexGrow: 1,
        justifyContent: "center",
        paddingHorizontal: 24,
        paddingVertical: 40,
    },
    backBtn: {
        position: "absolute",
        top: 60,
        left: 24,
        zIndex: 10,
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
    centerWrapper: {
        justifyContent: "center",
        alignItems: "stretch",
        width: "100%",
        marginTop: 40,
    },
    header: {
        marginBottom: 36,
        alignItems: "center",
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
    eyeIcon: {
        position: "absolute",
        right: 16,
        padding: 8,
        zIndex: 1,
    },
    forgotContainer: {
        alignSelf: "flex-end",
        marginBottom: 28,
        marginTop: 4,
    },
    forgotText: {
        color: "#FF6A13",
        fontSize: 14,
        fontWeight: "600",
    },
    loginBtn: {
        height: 56,
        borderRadius: 28,
        overflow: "hidden",
        shadowColor: "#FF6A13",
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 12,
        elevation: 5,
        marginBottom: 24,
    },
    loginBtnGradient: {
        flex: 1,
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "center",
        paddingHorizontal: 24,
    },
    loginText: {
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
    loginTextBottom: {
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
