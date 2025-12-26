import { View, Text, StyleSheet, Pressable, Dimensions } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { router } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
// import { useEffect } from "react";
// import { showSuccessToast } from "@/utils/toast";

const { width } = Dimensions.get("window");

export default function Onboarding() {
    // useEffect(() => {
    //     showSuccessToast(
    //         "Email Verified",
    //         "Welcome to GymBuddy, Let’s continue your setup."
    //     );
    // }, []);

    return (
        <View style={styles.container}>
            <LinearGradient
                colors={["#FFE9DE", "#E6EEF5"]}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={styles.iconCircle}
            >
                <Ionicons name="people" size={60} color="#FF6A13" />
            </LinearGradient>

            <Text style={styles.title}>Find Your Partner</Text>

            <Text style={styles.subtitle}>
                Connect with gym buddies who share your fitness goals and
                workout schedule
            </Text>

            <View style={styles.pagination}>
                <View style={[styles.dot, styles.activeDot]} />
                <View style={styles.dot} />
                <View style={styles.dot} />
            </View>

            <Pressable
                style={styles.nextButton}
                onPress={() => router.push("/enableLocation")}
            >
                <Text style={styles.nextButtonText}>Next</Text>
            </Pressable>

            <Pressable onPress={() => router.replace("/welcome")}>
                <Text style={styles.skipText}>Skip</Text>
            </Pressable>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#FAFAFA",
        alignItems: "center",
        justifyContent: "center",
        paddingHorizontal: 20,
    },

    iconCircle: {
        width: 160,
        height: 160,
        borderRadius: 80,
        alignItems: "center",
        justifyContent: "center",
        marginBottom: 40,
    },

    title: {
        fontSize: 26,
        fontWeight: "700",
        color: "#000",
        marginBottom: 10,
    },
    subtitle: {
        textAlign: "center",
        fontSize: 15,
        color: "#6B7280",
        paddingHorizontal: 30,
        lineHeight: 22,
        marginBottom: 60,
    },

    pagination: {
        flexDirection: "row",
        alignItems: "center",
        gap: 6,
        marginBottom: 140,
    },
    dot: {
        width: 8,
        height: 8,
        backgroundColor: "#D1D5DB",
        borderRadius: 4,
    },
    activeDot: {
        width: 24,
        height: 8,
        backgroundColor: "#FF6A13",
        borderRadius: 4,
    },

    nextButton: {
        backgroundColor: "#FF6A13",
        width: width - 40,
        height: 56,
        borderRadius: 28,
        alignItems: "center",
        justifyContent: "center",
        marginBottom: 16,
    },
    nextButtonText: {
        fontSize: 17,
        color: "#fff",
        fontWeight: "700",
    },

    skipText: {
        fontSize: 15,
        color: "#9CA3AF",
        fontWeight: "500",
    },
});
