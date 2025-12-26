import React, { useState } from "react";
import {
    View,
    Text,
    StyleSheet,
    TextInput,
    ScrollView,
    Pressable,
    Image,
    KeyboardAvoidingView,
    Platform,
    Alert,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";

export default function EditProfile() {
    const router = useRouter();

    const [formData, setFormData] = useState({
        firstName: "Sarah",
        lastName: "Johnson",
        age: "26",
        email: "sarah.j@email.com",
        phone: "+1 234 567 8900",
        bio: "Fitness enthusiast looking for a gym partner. Love cardio and strength training! Always up for trying new workout routines and challenges.",
        gym: "Gold's Gym Downtown",
        fitnessLevel: "Intermediate",
        workoutFrequency: "5 days/week",
        experience: "2 years",
        preferredTime: "Evening",
    });

    const [selectedGoals, setSelectedGoals] = useState([
        "Weight Loss",
        "Cardio",
        "Yoga",
    ]);

    const fitnessGoals = [
        "Weight Loss",
        "Muscle Gain",
        "Cardio",
        "Strength",
        "CrossFit",
        "Yoga",
        "Cycling",
        "Swimming",
        "Hiking",
        "Sports",
    ];

    const fitnessLevels = ["Beginner", "Intermediate", "Advanced"];
    const workoutFrequencies = [
        "1-2 days/week",
        "3-4 days/week",
        "5 days/week",
        "6-7 days/week",
    ];
    const preferredTimes = ["Morning", "Afternoon", "Evening", "Night"];

    const toggleGoal = (goal: any) => {
        if (selectedGoals.includes(goal)) {
            setSelectedGoals(selectedGoals.filter((g) => g !== goal));
        } else {
            setSelectedGoals([...selectedGoals, goal]);
        }
    };

    const handleSave = () => {
        // Validate and save profile
        Alert.alert("Success", "Profile updated successfully!", [
            { text: "OK", onPress: () => router.back() },
        ]);
    };

    return (
        <KeyboardAvoidingView
            style={styles.container}
            behavior={Platform.OS === "ios" ? "padding" : "height"}
        >
            {/* Header */}
            <View style={styles.header}>
                <Pressable
                    style={styles.backButton}
                    onPress={() => router.back()}
                >
                    <Ionicons name="close" size={28} color="#000" />
                </Pressable>
                <Text style={styles.headerTitle}>Edit Profile</Text>
                <Pressable style={styles.saveButton} onPress={handleSave}>
                    <Text style={styles.saveButtonText}>Save</Text>
                </Pressable>
            </View>

            <ScrollView
                showsVerticalScrollIndicator={false}
                contentContainerStyle={styles.scrollContent}
            >
                {/* Profile Photo Section */}
                <View style={styles.photoSection}>
                    <View style={styles.avatarContainer}>
                        <Image
                            source={{
                                uri: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=400",
                            }}
                            style={styles.avatar}
                        />
                        <Pressable style={styles.editPhotoButton}>
                            <Ionicons name="camera" size={20} color="#fff" />
                        </Pressable>
                    </View>
                    <Text style={styles.changePhotoText}>Change Photo</Text>
                </View>

                {/* Basic Information */}
                <View style={styles.section}>
                    <Text style={styles.sectionTitle}>Basic Information</Text>

                    <View style={styles.inputGroup}>
                        <Text style={styles.label}>First Name</Text>
                        <TextInput
                            style={styles.input}
                            value={formData.firstName}
                            onChangeText={(text) =>
                                setFormData({ ...formData, firstName: text })
                            }
                            placeholder="Enter first name"
                            placeholderTextColor="#9CA3AF"
                        />
                    </View>

                    <View style={styles.inputGroup}>
                        <Text style={styles.label}>Last Name</Text>
                        <TextInput
                            style={styles.input}
                            value={formData.lastName}
                            onChangeText={(text) =>
                                setFormData({ ...formData, lastName: text })
                            }
                            placeholder="Enter last name"
                            placeholderTextColor="#9CA3AF"
                        />
                    </View>

                    <View style={styles.inputGroup}>
                        <Text style={styles.label}>Age</Text>
                        <TextInput
                            style={styles.input}
                            value={formData.age}
                            onChangeText={(text) =>
                                setFormData({ ...formData, age: text })
                            }
                            placeholder="Enter age"
                            keyboardType="numeric"
                            placeholderTextColor="#9CA3AF"
                        />
                    </View>

                    <View style={styles.inputGroup}>
                        <Text style={styles.label}>Bio</Text>
                        <TextInput
                            style={[styles.input, styles.textArea]}
                            value={formData.bio}
                            onChangeText={(text) =>
                                setFormData({ ...formData, bio: text })
                            }
                            placeholder="Tell us about yourself..."
                            placeholderTextColor="#9CA3AF"
                            multiline
                            numberOfLines={4}
                            textAlignVertical="top"
                        />
                    </View>
                </View>

                {/* Contact Information */}
                <View style={styles.section}>
                    <Text style={styles.sectionTitle}>Contact Information</Text>

                    <View style={styles.inputGroup}>
                        <Text style={styles.label}>Email</Text>
                        <TextInput
                            style={styles.input}
                            value={formData.email}
                            onChangeText={(text) =>
                                setFormData({ ...formData, email: text })
                            }
                            placeholder="Enter email"
                            keyboardType="email-address"
                            autoCapitalize="none"
                            placeholderTextColor="#9CA3AF"
                        />
                    </View>

                    <View style={styles.inputGroup}>
                        <Text style={styles.label}>Phone Number</Text>
                        <TextInput
                            style={styles.input}
                            value={formData.phone}
                            onChangeText={(text) =>
                                setFormData({ ...formData, phone: text })
                            }
                            placeholder="Enter phone number"
                            keyboardType="phone-pad"
                            placeholderTextColor="#9CA3AF"
                        />
                    </View>
                </View>

                {/* Gym Information */}
                <View style={styles.section}>
                    <Text style={styles.sectionTitle}>Gym Information</Text>

                    <View style={styles.inputGroup}>
                        <Text style={styles.label}>Gym Name</Text>
                        <TextInput
                            style={styles.input}
                            value={formData.gym}
                            onChangeText={(text) =>
                                setFormData({ ...formData, gym: text })
                            }
                            placeholder="Enter gym name"
                            placeholderTextColor="#9CA3AF"
                        />
                    </View>
                </View>

                {/* Fitness Level */}
                <View style={styles.section}>
                    <Text style={styles.sectionTitle}>Fitness Level</Text>
                    <View style={styles.optionsContainer}>
                        {fitnessLevels.map((level) => (
                            <Pressable
                                key={level}
                                style={[
                                    styles.optionButton,
                                    formData.fitnessLevel === level &&
                                        styles.optionButtonActive,
                                ]}
                                onPress={() =>
                                    setFormData({
                                        ...formData,
                                        fitnessLevel: level,
                                    })
                                }
                            >
                                <Text
                                    style={[
                                        styles.optionText,
                                        formData.fitnessLevel === level &&
                                            styles.optionTextActive,
                                    ]}
                                >
                                    {level}
                                </Text>
                            </Pressable>
                        ))}
                    </View>
                </View>

                {/* Fitness Goals */}
                <View style={styles.section}>
                    <Text style={styles.sectionTitle}>Fitness Goals</Text>
                    <Text style={styles.sectionSubtitle}>
                        Select all that apply
                    </Text>
                    <View style={styles.goalsContainer}>
                        {fitnessGoals.map((goal) => (
                            <Pressable
                                key={goal}
                                style={[
                                    styles.goalChip,
                                    selectedGoals.includes(goal) &&
                                        styles.goalChipActive,
                                ]}
                                onPress={() => toggleGoal(goal)}
                            >
                                <Text
                                    style={[
                                        styles.goalText,
                                        selectedGoals.includes(goal) &&
                                            styles.goalTextActive,
                                    ]}
                                >
                                    {goal}
                                </Text>
                            </Pressable>
                        ))}
                    </View>
                </View>

                {/* Workout Preferences */}
                <View style={styles.section}>
                    <Text style={styles.sectionTitle}>Workout Preferences</Text>

                    <View style={styles.inputGroup}>
                        <Text style={styles.label}>Workout Frequency</Text>
                        <View style={styles.optionsContainer}>
                            {workoutFrequencies.map((frequency) => (
                                <Pressable
                                    key={frequency}
                                    style={[
                                        styles.optionButton,
                                        formData.workoutFrequency ===
                                            frequency &&
                                            styles.optionButtonActive,
                                    ]}
                                    onPress={() =>
                                        setFormData({
                                            ...formData,
                                            workoutFrequency: frequency,
                                        })
                                    }
                                >
                                    <Text
                                        style={[
                                            styles.optionText,
                                            formData.workoutFrequency ===
                                                frequency &&
                                                styles.optionTextActive,
                                        ]}
                                    >
                                        {frequency}
                                    </Text>
                                </Pressable>
                            ))}
                        </View>
                    </View>

                    <View style={styles.inputGroup}>
                        <Text style={styles.label}>Experience</Text>
                        <TextInput
                            style={styles.input}
                            value={formData.experience}
                            onChangeText={(text) =>
                                setFormData({ ...formData, experience: text })
                            }
                            placeholder="e.g., 2 years"
                            placeholderTextColor="#9CA3AF"
                        />
                    </View>

                    <View style={styles.inputGroup}>
                        <Text style={styles.label}>Preferred Time</Text>
                        <View style={styles.optionsContainer}>
                            {preferredTimes.map((time) => (
                                <Pressable
                                    key={time}
                                    style={[
                                        styles.optionButton,
                                        formData.preferredTime === time &&
                                            styles.optionButtonActive,
                                    ]}
                                    onPress={() =>
                                        setFormData({
                                            ...formData,
                                            preferredTime: time,
                                        })
                                    }
                                >
                                    <Text
                                        style={[
                                            styles.optionText,
                                            formData.preferredTime === time &&
                                                styles.optionTextActive,
                                        ]}
                                    >
                                        {time}
                                    </Text>
                                </Pressable>
                            ))}
                        </View>
                    </View>
                </View>
            </ScrollView>

            {/* Save Button Footer */}
            <View style={styles.footer}>
                <Pressable style={styles.saveButtonLarge} onPress={handleSave}>
                    <Text style={styles.saveButtonLargeText}>Save Changes</Text>
                </Pressable>
            </View>
        </KeyboardAvoidingView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#F9FAFB",
    },
    header: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        paddingHorizontal: 20,
        paddingTop: 50,
        paddingBottom: 16,
        backgroundColor: "#fff",
        borderBottomWidth: 1,
        borderBottomColor: "#F3F4F6",
    },
    backButton: {
        width: 40,
        height: 40,
        justifyContent: "center",
    },
    headerTitle: {
        fontSize: 20,
        fontWeight: "700",
        color: "#000",
    },
    saveButton: {
        paddingHorizontal: 16,
        paddingVertical: 8,
    },
    saveButtonText: {
        fontSize: 16,
        fontWeight: "700",
        color: "#FF6A13",
    },
    scrollContent: {
        paddingBottom: 100,
    },
    photoSection: {
        alignItems: "center",
        paddingVertical: 32,
        backgroundColor: "#fff",
        marginBottom: 16,
    },
    avatarContainer: {
        position: "relative",
        marginBottom: 12,
    },
    avatar: {
        width: 120,
        height: 120,
        borderRadius: 60,
        borderWidth: 4,
        borderColor: "#fff",
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.1,
        shadowRadius: 8,
        elevation: 4,
    },
    editPhotoButton: {
        position: "absolute",
        bottom: 0,
        right: 0,
        width: 40,
        height: 40,
        borderRadius: 20,
        backgroundColor: "#FF6A13",
        alignItems: "center",
        justifyContent: "center",
        borderWidth: 3,
        borderColor: "#fff",
    },
    changePhotoText: {
        fontSize: 15,
        fontWeight: "600",
        color: "#FF6A13",
    },
    section: {
        backgroundColor: "#fff",
        paddingHorizontal: 20,
        paddingVertical: 20,
        marginBottom: 16,
    },
    sectionTitle: {
        fontSize: 18,
        fontWeight: "700",
        color: "#000",
        marginBottom: 4,
    },
    sectionSubtitle: {
        fontSize: 13,
        color: "#6B7280",
        marginBottom: 16,
    },
    inputGroup: {
        marginTop: 16,
    },
    label: {
        fontSize: 14,
        fontWeight: "600",
        color: "#374151",
        marginBottom: 8,
    },
    input: {
        backgroundColor: "#F9FAFB",
        borderWidth: 1,
        borderColor: "#E5E7EB",
        borderRadius: 12,
        paddingHorizontal: 16,
        paddingVertical: 14,
        fontSize: 15,
        color: "#000",
    },
    textArea: {
        height: 100,
        paddingTop: 14,
    },
    optionsContainer: {
        flexDirection: "row",
        flexWrap: "wrap",
        gap: 10,
        marginTop: 8,
    },
    optionButton: {
        paddingHorizontal: 16,
        paddingVertical: 10,
        borderRadius: 20,
        borderWidth: 1.5,
        borderColor: "#E5E7EB",
        backgroundColor: "#fff",
    },
    optionButtonActive: {
        backgroundColor: "#FF6A13",
        borderColor: "#FF6A13",
    },
    optionText: {
        fontSize: 14,
        fontWeight: "600",
        color: "#6B7280",
    },
    optionTextActive: {
        color: "#fff",
    },
    goalsContainer: {
        flexDirection: "row",
        flexWrap: "wrap",
        gap: 10,
    },
    goalChip: {
        paddingHorizontal: 16,
        paddingVertical: 10,
        borderRadius: 20,
        borderWidth: 1.5,
        borderColor: "#E5E7EB",
        backgroundColor: "#fff",
    },
    goalChipActive: {
        backgroundColor: "#FF6A13",
        borderColor: "#FF6A13",
    },
    goalText: {
        fontSize: 14,
        fontWeight: "600",
        color: "#6B7280",
    },
    goalTextActive: {
        color: "#fff",
    },
    footer: {
        position: "absolute",
        bottom: 0,
        left: 0,
        right: 0,
        backgroundColor: "#fff",
        paddingHorizontal: 20,
        paddingVertical: 16,
        borderTopWidth: 1,
        borderTopColor: "#F3F4F6",
        shadowColor: "#000",
        shadowOffset: { width: 0, height: -2 },
        shadowOpacity: 0.05,
        shadowRadius: 8,
        elevation: 5,
    },
    saveButtonLarge: {
        backgroundColor: "#FF6A13",
        height: 56,
        borderRadius: 28,
        alignItems: "center",
        justifyContent: "center",
    },
    saveButtonLargeText: {
        fontSize: 17,
        fontWeight: "700",
        color: "#fff",
    },
});
