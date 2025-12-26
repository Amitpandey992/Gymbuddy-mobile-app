import React, { useState } from "react";
import {
    View,
    Text,
    StyleSheet,
    Pressable,
    TouchableOpacity,
    ScrollView,
    ActivityIndicator,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { showInfoToast, showSuccessToast } from "@/utils/toast";
import { useAuth } from "@/context/authContext";

export default function FitnessGoals() {
    const { user, fitnessGoal, loading } = useAuth();
    const router = useRouter();
    const [selectedGoals, setSelectedGoals] = useState<string[]>([]);

    const goals = [
        { id: 1, label: "Weight Loss", icon: "🔥" },
        { id: 2, label: "Muscle Gain", icon: "💪" },
        { id: 3, label: "Cardio", icon: "❤️" },
        { id: 4, label: "Strength", icon: "⚡" },
        { id: 5, label: "CrossFit", icon: "🏋️" },
        { id: 6, label: "Yoga", icon: "🧘" },
        { id: 7, label: "Cycling", icon: "🚴" },
        { id: 8, label: "Swimming", icon: "🏊" },
        { id: 9, label: "Hiking", icon: "🥾" },
        { id: 10, label: "Sports", icon: "⚽" },
        { id: 11, label: "Walking", icon: "🚶" },
        { id: 12, label: "Nutrition", icon: "🥗" },
    ];

    const toggleGoal = (goal: string) => {
        setSelectedGoals((prev: string[]) =>
            prev.includes(goal)
                ? prev.filter((g: string) => g !== goal)
                : [...prev, goal]
        );
    };

    const handleComplete = async () => {
        console.log("Selected goals:", selectedGoals);
        if (selectedGoals.length === 0) {
            showInfoToast("Please select at least one goal");
            return;
        }

        if (!user) {
            showInfoToast("User not found");
            return;
        }

        const response = await fitnessGoal(user._id, selectedGoals);

        if (response.success) {
            showSuccessToast("Profile updated successfully");
            router.replace("/photoUpload");
        } else {
            showInfoToast(response.message);
        }
    };

    return (
        <View style={styles.container}>
            <ScrollView
                showsVerticalScrollIndicator={false}
                contentContainerStyle={styles.scrollContent}
            >
                <View style={styles.header}>
                    <TouchableOpacity
                        style={styles.backButton}
                        onPress={() => router.back()}
                    >
                        <Ionicons name="arrow-back" size={24} color="#000" />
                    </TouchableOpacity>
                    <Text style={styles.headerTitle}>Fitness Goals</Text>
                    <Text style={styles.stepIndicator}>2/3</Text>
                </View>

                <Text style={styles.title}>What are your goals?</Text>
                <Text style={styles.subtitle}>Select all that apply</Text>

                <View style={styles.goalsContainer}>
                    {goals.map(
                        (goal: { id: number; label: string; icon: string }) => (
                            <Pressable
                                key={goal.id}
                                style={[
                                    styles.goalChip,
                                    selectedGoals.includes(goal.label) &&
                                        styles.goalChipActive,
                                ]}
                                onPress={() => toggleGoal(goal.label)}
                            >
                                <Text style={styles.goalIcon}>{goal.icon}</Text>
                                <Text
                                    style={[
                                        styles.goalText,
                                        selectedGoals.includes(goal.label) &&
                                            styles.goalTextActive,
                                    ]}
                                >
                                    {goal.label}
                                </Text>
                            </Pressable>
                        )
                    )}
                </View>
            </ScrollView>

            <View style={styles.buttonContainer}>
                <Pressable
                    style={styles.completeButton}
                    onPress={handleComplete}
                >
                    <Text style={styles.completeButtonText}>
                        {loading ? (
                            <ActivityIndicator size="small" color="#fff" />
                        ) : (
                            "Complete Profile"
                        )}
                    </Text>
                </Pressable>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#fff",
    },
    scrollContent: {
        paddingHorizontal: 20,
        paddingTop: 70,
        paddingBottom: 100,
    },
    header: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        marginBottom: 40,
    },
    backButton: {
        width: 40,
    },
    headerTitle: {
        fontSize: 18,
        fontWeight: "600",
        color: "#000",
        flex: 1,
        textAlign: "center",
    },
    stepIndicator: {
        fontSize: 14,
        color: "#FF6A13",
        fontWeight: "600",
    },
    title: {
        fontSize: 24,
        fontWeight: "700",
        color: "#000",
        marginBottom: 8,
    },
    subtitle: {
        fontSize: 14,
        color: "#6B7280",
        marginBottom: 24,
    },
    goalsContainer: {
        flexDirection: "row",
        flexWrap: "wrap",
        gap: 10,
    },
    goalChip: {
        flexDirection: "row",
        alignItems: "center",
        paddingHorizontal: 14,
        paddingVertical: 10,
        borderRadius: 20,
        borderWidth: 1,
        borderColor: "#E5E7EB",
        backgroundColor: "#fff",
        gap: 6,
    },
    goalChipActive: {
        backgroundColor: "#FF6A13",
        borderColor: "#FF6A13",
    },
    goalIcon: {
        fontSize: 16,
    },
    goalText: {
        fontSize: 14,
        fontWeight: "500",
        color: "#374151",
    },
    goalTextActive: {
        color: "#fff",
    },
    buttonContainer: {
        position: "absolute",
        bottom: 0,
        left: 0,
        right: 0,
        backgroundColor: "#fff",
        paddingHorizontal: 20,
        paddingVertical: 34,
        borderTopWidth: 1,
        borderTopColor: "#F3F4F6",
    },
    completeButton: {
        backgroundColor: "#FF6A13",
        height: 56,
        borderRadius: 28,
        alignItems: "center",
        justifyContent: "center",
    },
    completeButtonText: {
        fontSize: 17,
        color: "#fff",
        fontWeight: "700",
    },
});
