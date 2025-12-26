import React from "react";
import { View, Text, StyleSheet, Image, Pressable } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { useRouter } from "expo-router";
import { Ionicons, FontAwesome } from "@expo/vector-icons";
import { useAuth } from "@/context/authContext";
import { showErrorToast, showSuccessToast } from "@/utils/toast";
import { useGoogleAuth } from "@/hooks/useGoogleAuth";

export default function Welcome() {
    const { loginWithGoogle } = useAuth();
    const { handleGoogleAuth } = useGoogleAuth();
    const router = useRouter();
    const [loading, setLoading] = React.useState(false);

    const handleGoogleLogin = async () => {
        setLoading(true);
        try {
            const result = await handleGoogleAuth();

            if (result?.user) {
                const idToken = await result.user.getIdToken();
                const response = await loginWithGoogle(idToken);
                showSuccessToast(
                    "Google login successful",
                    "Welcome to GymBuddy"
                );

                if (response.data.user.isProfileComplete) {
                    router.replace("/(tabs)/discover");
                } else {
                    router.replace("/onboarding");
                }
            }
        } catch (error: any) {
            console.error("Google login error:", error);
            showErrorToast("Google login failed", "Please try again");
        } finally {
            setLoading(false);
        }
    };

    const handleEmailLogin = () => {
        router.push("/login");
    };

    const handlePhoneLogin = () => {
        router.push("/phoneAuth");
    };

    return (
        <LinearGradient
            colors={["#ff764a", "#004b79"]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.container}
        >
            <View style={styles.content}>
                <Image
                    source={require("../assets/images/dumbbell.png")}
                    style={styles.logo}
                />

                <Text style={styles.title}>GymBuddy</Text>
                <Text style={styles.subtitle}>
                    Find your perfect workout partner
                </Text>
            </View>

            <View style={styles.buttonContainer}>
                <Pressable
                    style={styles.socialButton}
                    onPress={handleGoogleLogin}
                >
                    <FontAwesome name="google" size={20} color="#fff" />
                    <Text style={styles.socialText}>Continue with Google</Text>
                </Pressable>

                <Pressable
                    style={styles.socialButton}
                    onPress={handlePhoneLogin}
                >
                    <Ionicons name="call-outline" size={20} color="#fff" />
                    <Text style={styles.socialText}>Continue with Phone</Text>
                </Pressable>

                <Pressable
                    style={styles.socialButtonOutline}
                    onPress={handleEmailLogin}
                >
                    <Ionicons name="mail-outline" size={20} color="#fff" />
                    <Text style={styles.socialText}>Continue with Email</Text>
                </Pressable>
            </View>
        </LinearGradient>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
    },
    content: {
        alignItems: "center",
        marginBottom: 120,
    },
    logo: {
        width: 60,
        height: 60,
        marginBottom: 20,
    },
    title: {
        fontSize: 26,
        fontWeight: "bold",
        color: "#fff",
        marginBottom: 6,
    },
    subtitle: {
        color: "#e0e0e0",
        fontSize: 14,
    },
    buttonContainer: {
        width: "100%",
        paddingHorizontal: 20,
        gap: 15,
    },
    socialButton: {
        backgroundColor: "rgba(255,255,255,0.15)",
        paddingVertical: 14,
        borderRadius: 30,
        alignItems: "center",
        flexDirection: "row",
        justifyContent: "center",
        gap: 10,
        cursor: "pointer"
    },
    socialButtonOutline: {
        borderColor: "#fff",
        borderWidth: 1,
        paddingVertical: 14,
        borderRadius: 30,
        alignItems: "center",
        flexDirection: "row",
        justifyContent: "center",
        gap: 10,
    },
    socialText: {
        fontSize: 16,
        fontWeight: "600",
        color: "#fff",
    },
});
